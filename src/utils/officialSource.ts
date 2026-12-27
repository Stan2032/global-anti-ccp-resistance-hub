/**
 * Names the publisher behind an official's source link, so a news report or
 * an NGO page is never labelled as a government sanctions list.
 */
export interface SourceLabel {
  name: string;
  type: 'Government' | 'NGO Report' | 'News Report';
}

const PUBLISHERS: Record<string, SourceLabel> = {
  'treasury.gov': { name: 'US Treasury', type: 'Government' },
  'state.gov': { name: 'US State Department', type: 'Government' },
  'govinfo.gov': { name: 'US Federal Register', type: 'Government' },
  'gov.uk': { name: 'UK Government', type: 'Government' },
  'canada.ca': { name: 'Government of Canada', type: 'Government' },
  'europa.eu': { name: 'European Union', type: 'Government' },
  'hrw.org': { name: 'Human Rights Watch', type: 'NGO Report' },
  'ipac.global': { name: 'Inter-Parliamentary Alliance on China', type: 'NGO Report' },
  'savetibet.org': { name: 'International Campaign for Tibet', type: 'NGO Report' },
  'aljazeera.com': { name: 'Al Jazeera', type: 'News Report' },
  'bbc.com': { name: 'BBC', type: 'News Report' },
  'bitterwinter.org': { name: 'Bitter Winter', type: 'News Report' },
  'thechinaproject.com': { name: 'The China Project', type: 'News Report' },
  'rfa.org': { name: 'Radio Free Asia', type: 'News Report' },
};

/** Label for a source link, or null when the publisher is not listed above. */
export function labelOfficialSource(url: string): SourceLabel | null {
  const { hostname } = new URL(url);
  const domain = Object.keys(PUBLISHERS).find((d) => hostname === d || hostname.endsWith(`.${d}`));
  return domain ? PUBLISHERS[domain] : null;
}
