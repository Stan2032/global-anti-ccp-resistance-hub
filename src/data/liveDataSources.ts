/**
 * Live data source configuration and feed management.
 *
 * Imports feed config from `live_data_feeds.json` and provides typed
 * interfaces for feed items, regional feeds, and real-time data aggregation.
 *
 * @module liveDataSources
 */

import liveDataFeeds from './live_data_feeds.json';
import { logger } from '../utils/logger';

export { liveDataFeeds };

export interface FeedItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  source: string;
  link: string;
  severity: string;
  verification: string;
}

export interface FeedItemWithRegion extends FeedItem {
  region: string;
}

export interface FeedData {
  news: FeedItemWithRegion[];
  threats: FeedItemWithRegion[];
  campaigns: FeedItemWithRegion[];
  lastUpdated: string;
  status: string;
  error?: string;
  feedsLoaded: {
    news: number;
    threats: number;
    total: number;
  };
}

export interface CategorizedData {
  critical: FeedItemWithRegion[];
  high: FeedItemWithRegion[];
  medium: FeedItemWithRegion[];
  low: FeedItemWithRegion[];
}

export interface FeedStats {
  activeMonitoring: number;
  documentsProcessed: number;
  threatsDetected: number;
  organizationsTracked: number;
  lastUpdate: string;
  dataSource: string;
  feedStatus?: string;
}

// NO SIMULATED DATA - All data comes from real RSS feeds
// If RSS feeds fail, we show empty state with clear error message

/** Whether a feed item's link is on the topic its feed entry asks for. */
export const matchesLinkPattern = (link: string, linkPattern?: string): boolean =>
  !linkPattern || new RegExp(linkPattern, 'i').test(link);

/**
 * Fetch one RSS feed through this site's own Worker.
 *
 * This used to call api.rss2json.com directly from the reader's browser,
 * which told a third party the reader's IP and which anti-CCP feed they
 * were pulling. The Worker fetches it now and returns the outlet's own XML;
 * see the comment on FEED_SOURCES in api/worker.js.
 *
 * Takes a source key, not a URL — the Worker will only fetch URLs it has
 * written down, so a key is all the browser needs to send.
 *
 * Some outlets no longer publish a feed per topic, so an entry can carry a
 * `linkPattern`: only items whose link matches it are kept.
 */
const fetchFeedBySource = async (sourceKey: string, linkPattern?: string): Promise<FeedItem[]> => {
  try {
    const response = await fetch(`/api/v1/feed?source=${encodeURIComponent(sourceKey)}`, {
      headers: { Accept: 'application/xml, text/xml' },
    });

    if (!response.ok) {
      logger.warn('feed', `Failed to fetch feed: ${sourceKey} (HTTP ${response.status})`);
      return [];
    }

    // `vite dev` has no Worker, so /api/* returns the SPA's HTML with a 200.
    const contentType = response.headers.get('content-type') || '';
    if (!/xml/i.test(contentType)) {
      logger.warn('feed', `Feed ${sourceKey} returned ${contentType || 'no content-type'}, not XML`);
      return [];
    }

    const doc = new DOMParser().parseFromString(await response.text(), 'text/xml');
    // RSS uses <item>, Atom uses <entry>.
    const entries = doc.querySelectorAll('item').length
      ? doc.querySelectorAll('item')
      : doc.querySelectorAll('entry');

    const text = (entry: Element, ...names: string[]): string => {
      for (const name of names) {
        const el = entry.querySelector(name);
        const value = el?.textContent || el?.getAttribute('href');
        if (value) return value;
      }
      return '';
    };

    const wanted = [...entries].filter(entry => matchesLinkPattern(text(entry, 'link'), linkPattern));

    return wanted.slice(0, 5).map((entry, index) => ({
      id: `rss_${sourceKey}_${Date.now()}_${index}`,
      title: text(entry, 'title'),
      description:
        text(entry, 'description', 'summary', 'content')
          .replace(/<[^>]*>/g, '')
          .substring(0, 200) + '...',
      timestamp: text(entry, 'pubDate', 'published', 'updated') || new Date().toISOString(),
      source: sourceKey,
      link: text(entry, 'link'),
      severity: 'medium',
      verification: 'verified',
    }));
  } catch (error) {
    logger.error('feed', `Error fetching RSS feed ${sourceKey}:`, error);
    return [];
  }
};

// Feed results are cached in memory for five minutes: long enough to cover
// moving between pages, and gone when the tab closes. They are deliberately
// not written to localStorage. Headlines about repression left in storage
// outlast the visit on the reader's device, which matters more to this site's
// readers than a refetch does; the Worker's edge cache makes refetches cheap.
const RSS_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
let feedCache: { data: FeedData; timestamp: number } | null = null;

const getCachedFeeds = (): FeedData | null => {
  if (!feedCache) return null;
  const age = Date.now() - feedCache.timestamp;
  if (age < RSS_CACHE_DURATION) {
    logger.debug('cache', `Using cached RSS data (${Math.round(age / 1000)}s old)`);
    return feedCache.data;
  }
  feedCache = null;
  return null;
};

const setCachedFeeds = (data: FeedData): void => {
  feedCache = { data, timestamp: Date.now() };
};

// Data aggregation and processing functions
export const dataProcessor = {
  // Aggregate data from multiple sources with caching and parallel fetching
  aggregateFeeds: async (): Promise<FeedData> => {
    try {
      // Check cache first
      const cached = getCachedFeeds();
      if (cached) {
        return cached;
      }
      
      logger.debug('feed', 'Fetching fresh RSS data...');
      
      // Fetch ALL feeds in parallel (not sequential)
      const allFeedPromises: Promise<FeedItemWithRegion[]>[] = [
        ...liveDataFeeds.newsFeeds.map(feed => 
          fetchFeedBySource(feed.id, 'linkPattern' in feed ? feed.linkPattern : undefined)
            .then(items => items.map(item => ({
              ...item,
              region: feed.region,
              source: feed.name
            })))
            .catch((err: unknown) => {
              logger.warn('feed', `Failed to fetch ${feed.name}:`, err);
              return [] as FeedItemWithRegion[];
            })
        ),
        ...liveDataFeeds.humanRightsFeeds.map(feed => 
          fetchFeedBySource(feed.id, 'linkPattern' in feed ? feed.linkPattern : undefined)
            .then(items => items.map(item => ({
              ...item,
              region: feed.region,
              source: feed.name,
              severity: 'high'
            })))
            .catch((err: unknown) => {
              logger.warn('feed', `Failed to fetch ${feed.name}:`, err);
              return [] as FeedItemWithRegion[];
            })
        )
      ];
      
      // Wait for all feeds with 10 second timeout (reduced from 15)
      const timeout = new Promise<FeedItemWithRegion[][]>((resolve) => 
        setTimeout(() => {
          logger.warn('feed', 'RSS fetch timeout after 10s');
          resolve([]);
        }, 10000)
      );
      
      const results = await Promise.race([
        Promise.all(allFeedPromises),
        timeout
      ]);
      
      // Flatten and separate news vs human rights feeds
      const allItems: FeedItemWithRegion[] = Array.isArray(results) ? results.flat() : [];
      const newsData = allItems.filter(item => item.severity !== 'high');
      const threatData = allItems.filter(item => item.severity === 'high');
      
      logger.debug('feed', `Loaded ${allItems.length} total items (${newsData.length} news, ${threatData.length} threats)`);
      
      const feedData: FeedData = {
        news: newsData,
        threats: threatData,
        campaigns: [],
        lastUpdated: new Date().toISOString(),
        status: (newsData.length === 0 && threatData.length === 0) ? 'feeds_unavailable' : 'operational',
        feedsLoaded: {
          news: newsData.length,
          threats: threatData.length,
          total: allItems.length
        }
      };
      
      // Cache the results
      setCachedFeeds(feedData);
      
      return feedData;
    } catch (error) {
      logger.error('feed', 'Error aggregating feeds:', error);
      // NO FALLBACK TO FAKE DATA - Return empty with error status
      return {
        news: [],
        threats: [],
        campaigns: [],
        lastUpdated: new Date().toISOString(),
        status: 'error',
        error: (error as Error).message || 'Failed to load RSS feeds',
        feedsLoaded: {
          news: 0,
          threats: 0,
          total: 0
        }
      };
    }
  },

  // Process and categorize incoming data
  categorizeData: (data: FeedItemWithRegion[]): CategorizedData => {
    const categories: CategorizedData = {
      critical: [],
      high: [],
      medium: [],
      low: []
    }

    data.forEach(item => {
      const key = item.severity as keyof CategorizedData;
      if (categories[key]) {
        categories[key].push(item)
      }
    })

    return categories
  },

  // Generate statistics from actual feed data
  generateStats: (feedData: FeedData | null): FeedStats => {
    if (!feedData) {
      return {
        activeMonitoring: 0,
        documentsProcessed: 0,
        threatsDetected: 0,
        organizationsTracked: 0,
        lastUpdate: new Date().toISOString(),
        dataSource: 'No data available'
      };
    }

    // Calculate actual statistics from real RSS feed data
    const allItems: FeedItemWithRegion[] = [
      ...(feedData.news || []),
      ...(feedData.threats || []),
      ...(feedData.campaigns || [])
    ];

    const threats = (feedData.threats || []).filter(
      t => t.severity === 'high' || t.severity === 'critical'
    );

    const sources = new Set(
      allItems.map(item => item.source).filter(Boolean)
    );

    return {
      activeMonitoring: allItems.length,
      documentsProcessed: (feedData.news || []).length,
      threatsDetected: threats.length,
      organizationsTracked: sources.size,
      lastUpdate: feedData.lastUpdated || new Date().toISOString(),
      dataSource: 'Real RSS Feeds',
      feedStatus: feedData.status || 'unknown'
    };
  }
}

export default {
  liveDataFeeds,
  dataProcessor
}
