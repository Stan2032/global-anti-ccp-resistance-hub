import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import LiveStatistics from '../components/LiveStatistics';

// Mock IntersectionObserver for AnimatedCounter
beforeEach(() => {
  window.IntersectionObserver = class {
    constructor() {}
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
});

describe('LiveStatistics', () => {
  // --- Header Rendering ---

  it('renders the header with title', () => {
    render(<LiveStatistics />);
    expect(screen.getByText('The Human Cost')).toBeTruthy();
    expect(screen.getByText(/Periodically verified statistics on CCP repression/)).toBeTruthy();
  });

  it('renders the emotional context paragraph', () => {
    render(<LiveStatistics />);
    expect(screen.getByText(/These numbers represent real people/)).toBeTruthy();
  });

  it('shows data compilation notice', () => {
    render(<LiveStatistics />);
    expect(screen.getByText(/Data compiled from verified sources/)).toBeTruthy();
  });

  it('reports the data\'s real verification date, not the render date', async () => {
    const statistics = (await import('../data/live_statistics.json')).default as
      { lastVerified?: string }[];
    const oldestVerified = statistics
      .map(s => s.lastVerified)
      .filter(Boolean)
      .sort()[0] as string;

    render(<LiveStatistics />);

    // The component must surface the date the data was actually verified.
    // It previously rendered `new Date()`, which told every visitor the
    // human-rights figures had been checked today no matter how old they were.
    expect(screen.getByText(new RegExp(oldestVerified))).toBeTruthy();
    expect(screen.getByText(/Verified/)).toBeTruthy();

    const today = new Date().toISOString().slice(0, 10);
    if (oldestVerified !== today) {
      expect(screen.queryByText(new RegExp(`\\(${today}\\)`))).toBeNull();
    }
  });

  // --- All 8 Statistics Rendered ---

  it('renders Political Prisoners statistic', () => {
    render(<LiveStatistics />);
    expect(screen.getByText('Political Prisoners')).toBeTruthy();
    expect(screen.getByText(/prisoner records in the US CECC database/)).toBeTruthy();
    expect(screen.getByText(/CECC 2025 Annual Report/)).toBeTruthy();
  });

  it('renders Uyghurs Detained statistic', () => {
    render(<LiveStatistics />);
    expect(screen.getByText('Uyghurs Detained')).toBeTruthy();
    expect(screen.getByText(/Uyghurs and other Muslims held in camps since 2017/)).toBeTruthy();
    expect(screen.getByText(/Adrian Zenz, CHRD, UN CERD/)).toBeTruthy();
  });

  it('renders Overseas Police Stations statistic', () => {
    render(<LiveStatistics />);
    expect(screen.getByText('Overseas Police Network')).toBeTruthy();
    expect(screen.getByText('Liaison points for Chinese police in at least 91 countries')).toBeTruthy();
    expect(screen.getAllByText(/Safeguard Defenders/).length).toBeGreaterThanOrEqual(1);
  });

  it('renders Confucius Institutes statistic', () => {
    render(<LiveStatistics />);
    expect(screen.getByText('Confucius Institutes')).toBeTruthy();
    expect(screen.getByText(/fewer than five were left by 2023/)).toBeTruthy();
  });

  it('renders HK Political Prisoners statistic', () => {
    render(<LiveStatistics />);
    expect(screen.getByText('HK Political Prisoners')).toBeTruthy();
    expect(screen.getByText(/People jailed for political reasons since June 2019/)).toBeTruthy();
    expect(screen.getAllByText(/Brian Kern/).length).toBeGreaterThanOrEqual(1);
  });

  it('renders Forced Returns statistic', () => {
    render(<LiveStatistics />);
    expect(screen.getByText('Forced Returns')).toBeTruthy();
    expect(screen.getByText(/People China says it "persuaded" to return/)).toBeTruthy();
  });

  it('renders Journalists Imprisoned statistic', () => {
    render(<LiveStatistics />);
    expect(screen.getByText('Journalists Imprisoned')).toBeTruthy();
    expect(screen.getByText(/World's worst jailer of journalists/)).toBeTruthy();
    expect(screen.getAllByText(/CPJ/).length).toBeGreaterThanOrEqual(1);
  });

  it('renders Organ Harvesting Victims statistic', () => {
    render(<LiveStatistics />);
    expect(screen.getByText('Organ Transplants')).toBeTruthy();
    expect(screen.getByText(/Low estimate of transplants a year in China/)).toBeTruthy();
    expect(screen.getAllByText(/China Tribunal/).length).toBeGreaterThanOrEqual(1);
  });

  // --- Trend Indicators ---

  it('shows trend indicators for all statistics', () => {
    render(<LiveStatistics />);
    expect(screen.getByText('2,755 believed still held')).toBeTruthy();
    expect(screen.getByText('Since 2017')).toBeTruthy();
    expect(screen.getByText('Nov 2026 report')).toBeTruthy();
    expect(screen.getByText('Nearly all closed in US')).toBeTruthy();
    expect(screen.getByText('Dec 2026 census')).toBeTruthy();
    expect(screen.getByText('2019 finding')).toBeTruthy();
  });

  // --- Context Sections ---

  it('renders "Why These Numbers Matter" section', () => {
    render(<LiveStatistics />);
    expect(screen.getByText('Why These Numbers Matter')).toBeTruthy();
    expect(screen.getByText(/Statistics help document the scale/)).toBeTruthy();
  });

  it('renders "Data Verification" section', () => {
    render(<LiveStatistics />);
    expect(screen.getByText('Data Verification')).toBeTruthy();
    expect(screen.getByText(/compiled from reputable sources/)).toBeTruthy();
  });

  it('renders "Underreported Reality" section', () => {
    render(<LiveStatistics />);
    expect(screen.getByText('Underreported Reality')).toBeTruthy();
    expect(screen.getByText(/likely underestimates/)).toBeTruthy();
  });

  // --- Data Sources ---

  it('renders all 6 data source links', () => {
    render(<LiveStatistics />);
    expect(screen.getByText('Data Sources')).toBeTruthy();
    expect(screen.getByText('Congressional-Executive Commission on China (CECC)')).toBeTruthy();
    expect(screen.getByText('Safeguard Defenders')).toBeTruthy();
    expect(screen.getByText('Australian Strategic Policy Institute (ASPI)')).toBeTruthy();
    expect(screen.getByText('Hong Kong Watch')).toBeTruthy();
    expect(screen.getByText('Committee to Protect Journalists (CPJ)')).toBeTruthy();
    expect(screen.getByText('China Tribunal')).toBeTruthy();
  });

  it('source links open in new tab with noopener', () => {
    render(<LiveStatistics />);
    const ceccLink = screen.getByText('Congressional-Executive Commission on China (CECC)');
    expect(ceccLink.getAttribute('target')).toBe('_blank');
    expect(ceccLink.getAttribute('rel')).toContain('noopener');
    expect(ceccLink.getAttribute('href')).toBe('https://www.cecc.gov');
  });

  it('all source links use HTTPS', () => {
    render(<LiveStatistics />);
    const sources = [
      'Congressional-Executive Commission on China (CECC)',
      'Safeguard Defenders',
      'Australian Strategic Policy Institute (ASPI)',
      'Hong Kong Watch',
      'Committee to Protect Journalists (CPJ)',
      'China Tribunal',
    ];
    sources.forEach(name => {
      const link = screen.getByText(name);
      expect(link.getAttribute('href')).toMatch(/^https:\/\//);
    });
  });

  // --- No CCP State Media ---

  it('does not reference CCP state media sources', () => {
    render(<LiveStatistics />);
    const html = document.body.innerHTML;
    const ccpMedia = ['xinhua', 'cgtn', 'global times', 'people\'s daily', 'china daily'];
    ccpMedia.forEach(source => {
      expect(html.toLowerCase()).not.toContain(source);
    });
  });
});
