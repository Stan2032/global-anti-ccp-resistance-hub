/**
 * Centralised Statistics & Facts
 *
 * Single source of truth for frequently cited statistics across the site.
 * Components should import from here instead of hardcoding numbers.
 *
 * Each statistic includes:
 *   - value: the displayable number/range
 *   - context: brief explanatory text
 *   - sources: array of credible sources
 *   - lastVerified: date the statistic was last fact-checked
 *
 * When updating a statistic, change it HERE and it updates everywhere.
 */

export interface StatisticEntry {
  value: string;
  context: string;
  sources: string[];
  lastVerified: string;
}

export const STATISTICS: Record<string, StatisticEntry> = {
  // The camp system at its height. Adrian Zenz's 2019 estimate runs from a
  // minimum of 900,000 to a "speculative upper limit" of 1.8 million; CHRD
  // estimated 1.1 million and the UN CERD cited about a million in 2018. No
  // precise count exists. For today, a 2025 USHMM report (Rian Thum) puts the
  // number in prisons and extrajudicial internment at more than half a million.
  uyghurDetention: {
    value: 'more than a million',
    context: 'Uyghurs and other Turkic Muslims detained in internment camps since 2017 (estimates run up to 1.8 million)',
    sources: ['Adrian Zenz, Journal of Political Risk (2019)', 'Chinese Human Rights Defenders', 'UN CERD (2018)', 'US Holocaust Memorial Museum (2025)'],
    lastVerified: '2026-10-22',
  },

  overseasPoliceStations: {
    value: '1,247',
    context: 'liaison points for Chinese police identified in at least 91 countries',
    sources: ['Safeguard Defenders (November 2026)', 'CTV News'],
    lastVerified: '2026-12-25',
  },

  uflpaEntityList: {
    value: '190',
    context: 'companies on the UFLPA Entity List banned from supplying goods to the US',
    sources: ['US Department of Homeland Security (October 2026)', 'ICPA Forced Labor Enforcement Tracker'],
    lastVerified: '2026-12-25',
  },
};

// Formats a statistic for display, e.g. "more than a million Uyghurs … detained".
export function formatStat(key: string): string {
  const stat = STATISTICS[key];
  if (!stat) return '';
  return `${stat.value} ${stat.context}`;
}

// Returns the source list for a given statistic, or an empty array if not recognised.
export function getStatSources(key: string): string[] {
  const stat = STATISTICS[key];
  return stat ? stat.sources : [];
}

export default STATISTICS;
