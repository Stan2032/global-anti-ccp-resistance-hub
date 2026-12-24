import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import React from 'react';

// Mock lazy-loaded components
vi.mock('../components/NewsAggregator', () => ({ default: () => <div>NewsAggregator</div> }));
vi.mock('../components/UrgentCaseTimer', () => ({ default: () => <div>UrgentCaseTimer</div> }));
vi.mock('../components/LiveStatistics', () => ({ default: () => <div>LiveStatistics</div> }));
vi.mock('../components/EmergencyAlerts', () => ({ default: () => <div>EmergencyAlerts</div> }));
vi.mock('../components/NewsDigest', () => ({ default: () => <div>NewsDigest</div> }));
vi.mock('../components/RecentUpdates', () => ({ default: () => <div>RecentUpdates</div> }));
vi.mock('../components/NotificationCenter', () => ({ default: () => <div>NotificationCenter</div> }));

// Mock FEED_SOURCES from liveDataService
vi.mock('../services/liveDataService', () => ({
  FEED_SOURCES: {
    icij: { name: 'ICIJ', fullName: 'International Consortium of Investigative Journalists' },
    rfa: { name: 'Radio Free Asia', fullName: 'Radio Free Asia' },
    hkfp: { name: 'HKFP', fullName: 'Hong Kong Free Press' },
    aspi: { name: 'ASPI', fullName: 'Australian Strategic Policy Institute' },
    hrw: { name: 'HRW', fullName: 'Human Rights Watch' },
    amnesty: { name: 'Amnesty', fullName: 'Amnesty International' },
    cpj: { name: 'CPJ', fullName: 'Committee to Protect Journalists' },
    guardian: { name: 'Guardian', fullName: 'The Guardian' },
    bbc: { name: 'BBC', fullName: 'BBC News' },
  },
}));

// Mock useStatistics hook
let mockStatsReturn: {
  stats: { verifiedOrganizations: number; detentionFacilities: number; politicalPrisoners: number } | null;
  loading: boolean;
  error: string | null;
} = {
  stats: null,
  loading: true,
  error: null,
};

vi.mock('../hooks/useLiveData', () => ({
  useStatistics: () => mockStatsReturn,
}));

import Dashboard from '../pages/Dashboard';
import orgsData from '../data/human_rights_orgs_research.json';
import prisonersData from '../data/political_prisoners_research.json';

const renderDashboard = () =>
  render(
    <MemoryRouter>
      <Dashboard />
    </MemoryRouter>
  );

describe('Dashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockStatsReturn = {
      stats: null,
      loading: true,
      error: null,
    };
  });

  // --- Header ---

  it('renders the dashboard header', () => {
    renderDashboard();
    expect(screen.getByText('resistance_dashboard')).toBeTruthy();
    expect(screen.getByText(/coordinating worldwide resistance/)).toBeTruthy();
  });

  it('shows systems online indicator', () => {
    renderDashboard();
    expect(screen.getByText('systems: online')).toBeTruthy();
  });

  // --- Stats Grid ---

  it('renders three figures, and none that says "Coming soon"', () => {
    renderDashboard();
    expect(screen.getByText('Verified Organizations')).toBeTruthy();
    expect(screen.getByText('Detention Facilities')).toBeTruthy();
    expect(screen.queryByText('Active Campaigns')).toBeNull();
    expect(screen.queryByText('Coming soon')).toBeNull();
    expect(screen.getByText('Political Prisoners')).toBeTruthy();
  });

  it('shows the real counts before the data loads, as a reader without JavaScript sees them', () => {
    renderDashboard();
    expect(screen.queryByText('...')).toBeNull();
    const orgs = orgsData.results.length;
    const cases = prisonersData.results.filter((r) => !r.error && r.output).length;
    expect(screen.getByText(String(orgs))).toBeTruthy();
    expect(screen.getByText(String(cases))).toBeTruthy();
    expect(screen.getByText('380+')).toBeTruthy();
  });

  it('shows stat values when loaded', () => {
    mockStatsReturn = {
      stats: {
        verifiedOrganizations: 49,
        detentionFacilities: 380,
        politicalPrisoners: 65,
      },
      loading: false,
      error: null,
    };
    renderDashboard();
    expect(screen.getByText('49')).toBeTruthy();
    expect(screen.getByText('380+')).toBeTruthy();
    expect(screen.getByText('65')).toBeTruthy();
  });

  it('shows stat labels', () => {
    renderDashboard();
    expect(screen.getByText('In database')).toBeTruthy();
    expect(screen.getByText('ASPI estimate')).toBeTruthy();
    expect(screen.getByText('Documented cases')).toBeTruthy();
  });

  // --- Intelligence Overview ---

  it('lists verified intelligence sources from FEED_SOURCES', () => {
    renderDashboard();
    expect(screen.getByText('ICIJ')).toBeTruthy();
    expect(screen.getByText('Radio Free Asia')).toBeTruthy();
    expect(screen.getByText('HKFP')).toBeTruthy();
    expect(screen.getByText('ASPI')).toBeTruthy();
    expect(screen.getByText('HRW')).toBeTruthy();
    expect(screen.getByText('Amnesty')).toBeTruthy();
    expect(screen.getByText('CPJ')).toBeTruthy();
    expect(screen.getByText('Guardian')).toBeTruthy();
    expect(screen.getByText('BBC')).toBeTruthy();
  });

  it('shows correct source count from FEED_SOURCES', () => {
    renderDashboard();
    expect(screen.getByText('9')).toBeTruthy();
  });

  it('has link to live feeds', () => {
    renderDashboard();
    expect(screen.getByText('$ access --live-feeds')).toBeTruthy();
  });

  // --- Call to action ---

  it('has one call to action, outside every folded section', () => {
    renderDashboard();
    const cta = screen.getByRole('link', { name: /Take Action/ });
    expect(cta.getAttribute('href')).toBe('/take-action');
    expect(cta.closest('details')).toBeNull();
  });

  // --- Essential Tools ---

  it('renders essential security tools', () => {
    renderDashboard();
    expect(screen.getByText('Security tools')).toBeTruthy();
    expect(screen.getByText('Tor Browser')).toBeTruthy();
    expect(screen.getByText('Signal')).toBeTruthy();
    expect(screen.getByText('ProtonMail')).toBeTruthy();
    expect(screen.getByText('Tails OS')).toBeTruthy();
  });

  it('links to external tool URLs', () => {
    renderDashboard();
    const torLink = screen.getByText('Tor Browser').closest('a');
    expect(torLink!.getAttribute('href')).toBe('https://www.torproject.org/download/');
    expect(torLink!.getAttribute('rel')).toContain('noopener');
  });

  // --- Footer ---

  it('renders dashboard footer', () => {
    renderDashboard();
    expect(screen.getByText(/resistance_hub v2\.11/)).toBeTruthy();
    expect(screen.getByText('// together we resist authoritarianism')).toBeTruthy();
  });

  // --- Lazy-loaded Sections ---

  it('renders every lazy-loaded section', async () => {
    renderDashboard();
    for (const name of ['EmergencyAlerts', 'UrgentCaseTimer', 'RecentUpdates', 'NewsAggregator', 'LiveStatistics', 'NewsDigest', 'NotificationCenter']) {
      expect(await screen.findByText(name), name).toBeTruthy();
    }
  });

  // --- Folded sections ---

  it('folds everything else into native <details> that keep their anchors', () => {
    renderDashboard();
    const ids = ['recent-updates', 'live-news', 'news-sources', 'security-tools', 'statistics', 'news-digest', 'notifications'];
    for (const id of ids) {
      const el = document.getElementById(id);
      expect(el?.tagName, id).toBe('DETAILS');
      expect((el as HTMLDetailsElement).open, id).toBe(false);
    }
    expect(document.querySelectorAll('details')).toHaveLength(ids.length);
  });

  it('leads with alerts, figures and urgent cases, in view', async () => {
    renderDashboard();
    for (const text of ['EmergencyAlerts', 'UrgentCaseTimer', 'Political Prisoners']) {
      expect((await screen.findByText(text)).closest('details'), text).toBeNull();
    }
  });
});
