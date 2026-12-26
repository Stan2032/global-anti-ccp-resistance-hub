import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { STATISTICS } from '../data/statistics';

const DATA_DIR = resolve(__dirname, '../data');

/**
 * Data Freshness Validation Tests
 *
 * Ensures all data files with verification dates are kept reasonably current.
 * These tests act as automated reminders for maintainers to review and update data.
 *
 * Thresholds:
 * - Statistics: lastVerified should be within 180 days
 * - Sanctions metadata: last_verified should be within 180 days
 * - Political prisoners: every entry should have a last_verified date
 * - All JSON data files with metadata.last_verified: within 180 days
 */

const MAX_STALENESS_DAYS = 180;

interface SanctionsMetadata {
  last_verified: string;
  sources: string[];
  [key: string]: unknown;
}

interface SanctionEntry {
  id: number;
  country: string;
  type: string;
  target: string;
  source_url: string;
  [key: string]: unknown;
}

interface SanctionsData {
  metadata: SanctionsMetadata;
  sanctions: SanctionEntry[];
  [key: string]: unknown;
}

interface PrisonerOutput {
  prisoner_name: string;
  status: string;
  last_verified?: string;
  [key: string]: unknown;
}

interface PrisonerEntry {
  input: string;
  output: PrisonerOutput;
  error: string;
}

interface PrisonerData {
  results: PrisonerEntry[];
}

interface TimelineEvent {
  date: string;
  title: string;
  [key: string]: unknown;
}

interface OfficialEntry {
  output: { name: string; [key: string]: unknown };
  [key: string]: unknown;
}

interface FacilityEntry {
  output: { facility_name: string; latitude?: number | string; longitude?: number | string; [key: string]: unknown };
  [key: string]: unknown;
}

interface CompanyEntry {
  output: { company: string; industry: string; [key: string]: unknown };
  [key: string]: unknown;
}

function daysSince(dateStr: string): number {
  const date = new Date(dateStr);
  const now = new Date();
  return Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
}

describe('Data Freshness Validation', () => {
  describe('Centralized statistics freshness', () => {
    it('all statistics have lastVerified dates', () => {
      for (const [key, stat] of Object.entries(STATISTICS)) {
        expect(stat.lastVerified, `${key} missing lastVerified`).toBeDefined();
        expect(stat.lastVerified, `${key} lastVerified not in YYYY-MM-DD format`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    });

    it('no statistic is stale (> 180 days since last verification)', () => {
      for (const [key, stat] of Object.entries(STATISTICS)) {
        const days = daysSince(stat.lastVerified);
        expect(
          days,
          `${key} was last verified ${days} days ago (${stat.lastVerified}) — needs review`
        ).toBeLessThanOrEqual(MAX_STALENESS_DAYS);
      }
    });
  });

  describe('Dashboard statistics freshness', () => {
    it('no dashboard card is stale (> 180 days since last verification)', () => {
      const cards: { id: string; trend: string; lastVerified: string }[] = JSON.parse(
        readFileSync(resolve(DATA_DIR, 'live_statistics.json'), 'utf-8'),
      );
      for (const card of cards) {
        const days = (Date.now() - new Date(card.lastVerified).getTime()) / 86_400_000;
        expect(days, `${card.id} was last verified ${card.lastVerified}`).toBeLessThanOrEqual(180);
        // Fixed text cannot stay true as "this month".
        expect(card.trend, card.id).not.toMatch(/this (week|month|year)/i);
      }
    });
  });

  describe('Sanctions tracker freshness', () => {
    let sanctionsData: SanctionsData;

    it('loads sanctions data', () => {
      sanctionsData = JSON.parse(readFileSync(resolve(DATA_DIR, 'sanctions_tracker.json'), 'utf-8'));
      expect(sanctionsData).toBeDefined();
    });

    it('sanctions metadata has a last_verified date', () => {
      expect(sanctionsData.metadata.last_verified).toBeDefined();
      expect(sanctionsData.metadata.last_verified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });

    it('sanctions metadata is not stale (> 180 days)', () => {
      const days = daysSince(sanctionsData.metadata.last_verified);
      expect(
        days,
        `Sanctions tracker was last verified ${days} days ago — needs review`
      ).toBeLessThanOrEqual(MAX_STALENESS_DAYS);
    });
  });

  describe('Political prisoners freshness', () => {
    let prisoners: PrisonerData;

    it('loads political prisoners data', () => {
      prisoners = JSON.parse(readFileSync(resolve(DATA_DIR, 'political_prisoners_research.json'), 'utf-8'));
      expect(prisoners.results).toBeDefined();
    });

    it('every prisoner has a last_verified date', () => {
      for (const r of prisoners.results) {
        expect(
          r.output.last_verified,
          `${r.output.prisoner_name} missing last_verified`
        ).toBeDefined();
      }
    });

    it('at least 90% of prisoners verified within 180 days', () => {
      const total = prisoners.results.length;
      const fresh = prisoners.results.filter((r) => {
        if (!r.output.last_verified) return false;
        return daysSince(r.output.last_verified) <= MAX_STALENESS_DAYS;
      }).length;
      const freshPercent = (fresh / total) * 100;
      expect(
        freshPercent,
        `Only ${fresh}/${total} (${freshPercent.toFixed(0)}%) prisoners verified within ${MAX_STALENESS_DAYS} days`
      ).toBeGreaterThanOrEqual(90);
    });
  });

  describe('Timeline events completeness', () => {
    let events: TimelineEvent[];

    it('loads timeline data', () => {
      events = JSON.parse(readFileSync(resolve(DATA_DIR, 'timeline_events.json'), 'utf-8'));
      expect(events).toBeDefined();
    });

    it('has at least 30 historical events', () => {
      expect(events.length).toBeGreaterThanOrEqual(30);
    });

    it('covers events from 1989 to present', () => {
      const years = events.map((e) => new Date(e.date).getFullYear());
      expect(Math.min(...years)).toBeLessThanOrEqual(1989);
      expect(Math.max(...years)).toBeGreaterThanOrEqual(2024);
    });

    it('includes events from the current decade (2020s)', () => {
      const recent = events.filter((e) => new Date(e.date).getFullYear() >= 2020);
      expect(recent.length, 'Should have substantial 2020s coverage').toBeGreaterThanOrEqual(5);
    });
  });

  describe('Cross-file data references', () => {
    it('all sanctioned individuals in sanctions_tracker appear in sanctioned_officials_research', () => {
      const sanctions: SanctionsData = JSON.parse(readFileSync(resolve(DATA_DIR, 'sanctions_tracker.json'), 'utf-8'));
      const officials: { results: OfficialEntry[] } = JSON.parse(readFileSync(resolve(DATA_DIR, 'sanctioned_officials_research.json'), 'utf-8'));

      const officialNames = new Set(
        officials.results.map((r) => r.output.name.toLowerCase())
      );

      const individualSanctions = sanctions.sanctions.filter((s) => s.type === 'individual');
      const missing = individualSanctions.filter(
        (s) => !officialNames.has(s.target.toLowerCase())
      );

      expect(
        missing.length,
        `Sanctioned individuals not in officials research: ${missing.map((s) => s.target).join(', ')}`
      ).toBe(0);
    });

    it('detention facilities have valid coordinates', () => {
      const facilities: { results: FacilityEntry[] } = JSON.parse(readFileSync(resolve(DATA_DIR, 'detention_facilities_research.json'), 'utf-8'));

      for (const r of facilities.results) {
        const { latitude, longitude, facility_name } = r.output;
        if (latitude !== undefined && longitude !== undefined) {
          expect(
            typeof latitude === 'number' || !isNaN(parseFloat(String(latitude))),
            `${facility_name} has invalid latitude: ${latitude}`
          ).toBe(true);
          expect(
            typeof longitude === 'number' || !isNaN(parseFloat(String(longitude))),
            `${facility_name} has invalid longitude: ${longitude}`
          ).toBe(true);
        }
      }
    });

    it('forced labor companies have valid industry classifications', () => {
      const companies: { results: CompanyEntry[] } = JSON.parse(readFileSync(resolve(DATA_DIR, 'forced_labor_companies_research.json'), 'utf-8'));

      for (const r of companies.results) {
        expect(r.output.company, 'Company entry missing name').toBeTruthy();
        expect(r.output.industry, `${r.output.company} missing industry`).toBeTruthy();
      }
    });
  });

  // --- Relocated from behaviour suites (Session 281) -------------------------
  // These are content-freshness signals, not code-correctness checks, so they
  // live here with the rest of the freshness guards and run via
  // `npm run test:content` rather than gating every commit.

  describe('Emergency alerts freshness', () => {
    it('active critical alerts have lastVerified within 60 days', () => {
      interface AlertEntry {
        id: string;
        active: boolean;
        type: string;
        lastVerified?: string;
      }
      const alerts: AlertEntry[] = JSON.parse(
        readFileSync(resolve(DATA_DIR, 'emergency_alerts.json'), 'utf-8')
      );
      const now = new Date();

      for (const alert of alerts.filter(a => a.active && a.type === 'critical')) {
        if (alert.lastVerified) {
          const verifiedDate = new Date(alert.lastVerified);
          const daysSince = (now.getTime() - verifiedDate.getTime()) / (24 * 60 * 60 * 1000);
          expect(
            daysSince,
            `Alert "${alert.id}" lastVerified is ${Math.round(daysSince)} days old (max 60)`
          ).toBeLessThanOrEqual(60);
        }
      }
    });
  });

  describe('Sitemap freshness', () => {
    it('lastmod dates are not older than 30 days', () => {
      const sitemapContent = readFileSync(
        resolve(__dirname, '../../public/sitemap.xml'),
        'utf-8'
      );
      const lastmods = [...sitemapContent.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(m => m[1]);
      const now = new Date();
      for (const dateStr of lastmods) {
        const date = new Date(dateStr);
        const daysDiff = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
        expect(daysDiff, `Stale lastmod: ${dateStr} (${daysDiff} days old)`).toBeLessThanOrEqual(30);
      }
    });
  });
});
