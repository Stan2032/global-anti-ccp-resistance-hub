
/**
 * DataChangelog — Chronological log of all data changes, additions,
 * and corrections across platform datasets. Provides transparency
 * on data provenance and update frequency.
 *
 * @module DataChangelog
 */
import React from 'react';
import {
  History,
  CheckCircle,
  AlertTriangle,
  Clock,
  Database,
  ChevronDown,
  Calendar,
  Shield,
  RefreshCw,
} from 'lucide-react';
import { dataApi, type RecentUpdate } from '../services/dataApi';
import sanctionsTracker from '../data/sanctions_tracker.json';
import { useClock } from '../utils/ssr';

/**
 * DataChangelog — Research data provenance and verification tracker.
 *
 * Displays dataset health (verification freshness), recent changes,
 * and data provenance information. Helps researchers assess data
 * currency and cite appropriately.
 */

// ── Local type definitions ────────────────────────────────

type FreshnessStatus = 'fresh' | 'current' | 'aging' | 'stale';

interface FreshnessResult {
  status: FreshnessStatus;
  label: string;
  daysAgo: number | null;
}

/** Fields used when rendering recent changelog entries. */
interface ChangelogUpdate extends RecentUpdate {
  id: string;
  title: string;
  description: string;
  date: string;
}

// ── Verification metadata per dataset ─────────────────────
// Check dates are read from the records themselves, so they cannot drift from
// the data. A dataset whose records carry no dates says so.
type CheckDates = (string | undefined)[];

const checkDates = (records: unknown[]): CheckDates =>
  records.map((r) => {
    const record = r as { last_verified?: string; lastVerified?: string };
    return record.last_verified || record.lastVerified || undefined;
  });

interface Dataset {
  id: string;
  name: string;
  files: string[];
  note: string;
  records: (now: Date) => unknown[];
  /** Set when one date covers the whole file instead of one per record. */
  checkedOn?: string;
}

const DATASETS: Dataset[] = [
  {
    id: 'political_prisoners',
    name: 'Political Prisoners',
    files: ['political_prisoners_research.json', 'political_prisoners_2_research.json'],
    note: 'Each record is checked against its sources and carries the date of its last check.',
    records: () => dataApi.getPoliticalPrisoners(),
  },
  {
    id: 'sanctions',
    name: 'Sanctions Tracker',
    files: ['sanctions_tracker.json'],
    note: "Every entry was checked against the sanctioning governments' own published lists.",
    records: () => dataApi.getSanctions(),
    checkedOn: sanctionsTracker.metadata.last_verified,
  },
  {
    id: 'sanctioned_officials',
    name: 'Sanctioned Officials',
    files: ['sanctioned_officials_research.json'],
    note: 'Some records were re-checked in December 2026. The rest are waiting for a new check.',
    records: () => dataApi.getSanctionedOfficials(),
  },
  {
    id: 'timeline_events',
    name: 'Timeline Events',
    files: ['timeline_events.json'],
    note: 'Every event was checked against its sources in December 2026. Unsupported claims were removed, and the Chinese sanctions on two Canadian groups were moved to their real date, December 2024.',
    records: () => dataApi.getTimelineEvents(),
  },
  {
    id: 'forced_labor',
    name: 'Forced Labor Companies',
    files: ['forced_labor_companies_research.json'],
    note: 'Most records were re-checked in December 2026. The rest are waiting for a new check.',
    records: () => dataApi.getForcedLaborCompanies(),
  },
  {
    id: 'detention_facilities',
    name: 'Detention Facilities',
    files: ['detention_facilities_research.json'],
    note: 'Every record was re-checked against its sources in December 2026.',
    records: () => dataApi.getDetentionFacilities(),
  },
  {
    id: 'emergency_alerts',
    name: 'Emergency Alerts',
    files: ['emergency_alerts.json'],
    note: 'Counts current alerts only. Each carries the date of its last check.',
    records: (now) => dataApi.getActiveAlerts(now),
  },
  {
    id: 'live_statistics',
    name: 'Live Statistics',
    files: ['live_statistics.json'],
    note: 'Each figure is checked against its source and carries the date of its last check.',
    records: () => dataApi.getStatistics(),
  },
];

/** Freshness of a dataset, judged by its oldest check. No date counts as stale. */
function getFreshness(dateStr: string | null, now: Date): FreshnessResult {
  if (!dateStr) return { status: 'stale', label: 'Check dates missing', daysAgo: null };
  const daysAgo = Math.max(0, Math.floor((now.getTime() - new Date(dateStr).getTime()) / (1000 * 60 * 60 * 24)));

  if (daysAgo <= 30) return { status: 'fresh', label: 'Checked within 30 days', daysAgo };
  if (daysAgo <= 90) return { status: 'current', label: 'Checked within 90 days', daysAgo };
  if (daysAgo <= 180) return { status: 'aging', label: 'Checked within 180 days', daysAgo };
  return { status: 'stale', label: 'Needs a new check', daysAgo };
}

/** Records, dates and freshness for one dataset. */
function describe(dataset: Dataset, now: Date) {
  const records = dataset.records(now);
  const dates = dataset.checkedOn ? records.map(() => dataset.checkedOn) : checkDates(records);
  const known = dates.filter((d): d is string => Boolean(d)).sort();
  const oldest = known.length > 0 && known.length === dates.length ? known[0] : null;
  return {
    ...dataset,
    count: records.length,
    dated: known.length,
    oldest,
    newest: known.at(-1) ?? null,
    freshness: getFreshness(oldest, now),
  };
}

const STATUS_COLORS: Record<FreshnessStatus, { bg: string; border: string; text: string; icon: typeof CheckCircle }> = {
  fresh: { bg: 'bg-green-400/10', border: 'border-green-400/30', text: 'text-green-400', icon: CheckCircle },
  current: { bg: 'bg-[#22d3ee]/10', border: 'border-[#22d3ee]/30', text: 'text-[#22d3ee]', icon: CheckCircle },
  aging: { bg: 'bg-yellow-400/10', border: 'border-yellow-400/30', text: 'text-yellow-400', icon: Clock },
  stale: { bg: 'bg-red-400/10', border: 'border-red-400/30', text: 'text-red-400', icon: AlertTriangle },
};

/** One entry in the recent data changes list. */
function ChangeItem({ update }: { update: ChangelogUpdate }) {
  return (
    <div className="bg-[#111820] border border-[#1c2a35] p-3 flex items-start gap-3">
      <div className="flex-shrink-0 mt-0.5">
        {update.category === 'verification' ? (
          <CheckCircle className="w-4 h-4 text-green-400" />
        ) : update.category === 'case_update' ? (
          <AlertTriangle className="w-4 h-4 text-yellow-400" />
        ) : (
          <Database className="w-4 h-4 text-[#22d3ee]" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-white text-sm font-medium">{update.title}</span>
          <span className="text-xs text-slate-400 bg-[#0a0e14] px-1.5 py-0.5 rounded">{update.category}</span>
        </div>
        <p className="text-slate-400 text-xs mt-1">{update.description}</p>
        <div className="text-xs text-slate-400 mt-1">{update.date}</div>
      </div>
    </div>
  );
}

const DataChangelog = () => {
  const { now, live } = useClock();

  // Nothing here changes after the first render, so nothing needs memoising.
  const datasets = DATASETS.map((d) => describe(d, now));

  // Recent data-related updates: the newest five, then the rest folded away.
  const recentChanges = (dataApi.getRecentUpdates() as ChangelogUpdate[]).filter(
    (u) => u.category === 'data' || u.category === 'verification' || u.category === 'case_update'
  );
  const firstFive = recentChanges.slice(0, 5);
  const earlierChanges = recentChanges.slice(5);
  const totalDataUpdates = recentChanges.length;

  // Summary stats
  const summary = {
    fresh: datasets.filter((d) => d.freshness.status === 'fresh').length,
    current: datasets.filter((d) => d.freshness.status === 'current').length,
    aging: datasets.filter((d) => d.freshness.status === 'aging').length,
    stale: datasets.filter((d) => d.freshness.status === 'stale').length,
    totalRecords: datasets.reduce((sum, d) => sum + d.count, 0),
  };


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-2">
        <History className="w-8 h-8 text-[#22d3ee]" />
        <div>
          <h2 className="text-2xl font-bold text-white">Data Changelog</h2>
          <p className="text-slate-400 text-sm">Verification status and change history for all research datasets</p>
        </div>
      </div>

      {/* Health Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="bg-green-400/10 border border-green-400/30 p-3 text-center">
          <div className="text-2xl font-bold text-green-400">{summary.fresh}</div>
          <div className="text-xs text-slate-400">Fresh</div>
        </div>
        <div className="bg-[#22d3ee]/10 border border-[#22d3ee]/30 p-3 text-center">
          <div className="text-2xl font-bold text-[#22d3ee]">{summary.current}</div>
          <div className="text-xs text-slate-400">Current</div>
        </div>
        <div className="bg-yellow-400/10 border border-yellow-400/30 p-3 text-center">
          <div className="text-2xl font-bold text-yellow-400">{summary.aging}</div>
          <div className="text-xs text-slate-400">Aging</div>
        </div>
        <div className="bg-red-400/10 border border-red-400/30 p-3 text-center">
          <div className="text-2xl font-bold text-red-400">{summary.stale}</div>
          <div className="text-xs text-slate-400">Stale</div>
        </div>
        <div className="bg-[#111820] border border-[#1c2a35] p-3 text-center">
          <div className="text-2xl font-bold text-white">{summary.totalRecords}</div>
          <div className="text-xs text-slate-400">Total Records</div>
        </div>
      </div>

      {/* Dataset Verification Status */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#4afa82]" />
          Dataset Verification Status
        </h3>
        {datasets.map((dataset) => {
          const style = STATUS_COLORS[dataset.freshness.status];
          const StatusIcon = style.icon;
          return (
            <details key={dataset.id} className={`${style.bg} border ${style.border} transition-colors`}>
              <summary className="w-full flex items-center justify-between p-3 text-left cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-3 min-w-0">
                  <StatusIcon className={`w-4 h-4 ${style.text} flex-shrink-0`} />
                  <span className="block min-w-0">
                    <span className="text-white font-medium">{dataset.name}</span>
                    <span className="text-slate-400 text-sm ml-2">({dataset.count} records)</span>
                  </span>
                </span>
                <span className="flex items-center gap-2 flex-shrink-0">
                  <span className={`text-xs ${style.text}`}>{dataset.freshness.label}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 transition-transform summary-open:rotate-180" aria-hidden="true" />
                </span>
              </summary>
              <div className="px-3 pb-3 border-t border-[#1c2a35] pt-3 space-y-2">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                  <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  {dataset.oldest ? (
                    <>
                      <span className="text-slate-400">Every record checked since:</span>
                      <span className="text-white">{dataset.oldest}</span>
                    </>
                  ) : (
                    <span className="text-slate-400">
                      {dataset.dated} of {dataset.count} records have a check date
                    </span>
                  )}
                  {/* Only true on the day it is computed: wait for the reader's clock. */}
                  {live && dataset.freshness.daysAgo !== null && <span className="text-slate-400">({dataset.freshness.daysAgo} days ago)</span>}
                </div>
                {dataset.newest && dataset.newest !== dataset.oldest && (
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <span className="text-slate-400">Newest check:</span>
                    <span className="text-white">{dataset.newest}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm">
                  <Database className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span className="text-slate-400">{dataset.files.length > 1 ? 'Files:' : 'File:'}</span>
                  <span className="flex flex-wrap gap-1 min-w-0">
                    {dataset.files.map((file) => (
                      <code key={file} className="min-w-0 text-[#22d3ee] text-xs bg-[#0a0e14] px-1.5 py-0.5 rounded break-all">{file}</code>
                    ))}
                  </span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <RefreshCw className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-300">{dataset.note}</span>
                </div>
              </div>
            </details>
          );
        })}
      </div>

      {/* Recent Data Changes */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#4afa82]" />
          Recent Data Changes
        </h3>
        <div className="space-y-2">
          {firstFive.map((update) => <ChangeItem key={update.id} update={update} />)}
        </div>
        {earlierChanges.length > 0 && (
          <details>
            <summary className="text-sm text-[#22d3ee] hover:text-white transition-colors flex items-center gap-1 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <ChevronDown className="w-4 h-4 transition-transform summary-open:rotate-180" aria-hidden="true" />
              <span className="summary-open:hidden">Show all {totalDataUpdates} data changes</span>
              <span className="hidden summary-open:inline">Show fewer</span>
            </summary>
            <div className="space-y-2 mt-2">
              {earlierChanges.map((update) => <ChangeItem key={update.id} update={update} />)}
            </div>
          </details>
        )}
      </div>

      {/* Source Policy */}
      <div className="bg-[#0a0e14] border border-[#1c2a35] p-4 text-sm">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-4 h-4 text-[#4afa82]" />
          <span className="text-white font-medium">Source Policy</span>
        </div>
        <p className="text-slate-400">
          All data is sourced exclusively from Tier 1-2 outlets (BBC, Reuters, AP, HRW, Amnesty International, 
          government records). CCP state media (Xinhua, CGTN, People&apos;s Daily, Global Times) is never cited as a source. 
          Each record includes source URLs for independent verification.
        </p>
      </div>
    </div>
  );
};

export default DataChangelog;
