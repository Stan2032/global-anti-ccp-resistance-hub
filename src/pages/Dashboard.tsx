/**
 * Dashboard — Main landing page. In view: urgent alerts, three figures, one
 * call to action and the longest-running cases. Everything else is folded
 * into native <details>, so it opens without JavaScript.
 *
 * Lazy-loads heavy sub-components (LiveStatistics, EmergencyAlerts, etc.)
 * to keep initial bundle small. Integrates useLiveData for real-time feeds.
 *
 * @module Dashboard
 */
import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Users, Building2, AlertTriangle, Megaphone, MessageSquare, Mail, Monitor, Shield } from 'lucide-react';
import { DisclosureSection } from '../components/DisclosureSection';
import { useStatistics } from '../hooks/useLiveData';
import { FEED_SOURCES } from '../services/liveDataService';
import { useClock } from '../utils/ssr';

const SectionLoader = () => (
  <div className="flex items-center justify-center py-8" role="status" aria-label="Loading section">
    <span className="font-mono text-[#4afa82] text-sm">$ loading</span>
    <span className="font-mono text-[#4afa82] text-sm animate-blink ml-0.5" aria-hidden="true">█</span>
  </div>
);

const NewsAggregator = lazy(() => import('../components/NewsAggregator'));
const UrgentCaseTimer = lazy(() => import('../components/UrgentCaseTimer'));
const LiveStatistics = lazy(() => import('../components/LiveStatistics'));
const EmergencyAlerts = lazy(() => import('../components/EmergencyAlerts'));
const NewsDigest = lazy(() => import('../components/NewsDigest'));
const RecentUpdates = lazy(() => import('../components/RecentUpdates'));
const NotificationCenter = lazy(() => import('../components/NotificationCenter'));

const Dashboard = () => {
  // The numbers below stand in until the data loads, and are all a reader
  // without JavaScript sees. Dashboard.test.tsx checks them against the data.
  const { stats } = useStatistics();
  // Today's date, once the page is live in the reader's browser. In the
  // pre-rendered page it would be the day of the build, shown as today.
  const { now, live } = useClock();

  const statCards = [
    {
      title: 'Verified Organizations',
      value: stats?.verifiedOrganizations || 49,
      icon: Users,
      color: 'blue',
      change: 'In database',
    },
    {
      title: 'Detention Facilities',
      value: stats?.detentionFacilities ? `${stats.detentionFacilities}+` : '380+',
      icon: Building2,
      color: 'red',
      change: 'ASPI estimate',
    },
    {
      title: 'Political Prisoners',
      value: stats?.politicalPrisoners || 65,
      icon: AlertTriangle,
      color: 'orange',
      change: 'Documented cases',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Emergency Alerts */}
      <Suspense fallback={<SectionLoader />}><EmergencyAlerts /></Suspense>

      {/* Welcome Header — terminal style */}
      <div className="bg-[#111820] border border-[#1c2a35] p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              resistance_dashboard
            </h1>
            <p className="text-slate-400 font-mono text-sm">
              <span className="text-slate-600 mr-1" aria-hidden="true">──</span>
              coordinating worldwide resistance against CCP authoritarianism
            </p>
          </div>
          <div className="text-right font-mono">
            <div className="text-sm text-slate-400">
              {live && now.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
            <div className="flex items-center justify-end gap-2 mt-1">
              <span className="w-2 h-2 bg-[#4afa82] rounded-full animate-pulse"></span>
              <span className="text-xs text-[#4afa82]">systems: online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid — terminal data display */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {statCards.map((stat, index) => (
          <div 
            key={index}
            className={`bg-[#111820] border border-[#1c2a35] hover:border-[#2a9a52] p-4 sm:p-6 transition-colors border-l-2 ${
              stat.color === 'blue' ? 'border-l-[#22d3ee]' :
              stat.color === 'red' ? 'border-l-red-400' :
              'border-l-[#fbbf24]'
            }`}
          >
            <div className="flex items-center justify-between mb-3 gap-2">
              <stat.icon className="w-5 h-5 text-slate-400 flex-shrink-0" />
              <span className={`text-xs font-mono px-2 py-0.5 ${
                stat.color === 'blue' ? 'bg-cyan-900/30 text-[#22d3ee]' :
                stat.color === 'red' ? 'bg-red-900/30 text-red-400' :
                'bg-yellow-900/30 text-[#fbbf24]'
              }`}>
                {stat.change}
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono mb-1">
              {typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}
            </div>
            <div className="text-sm text-slate-400 font-mono">
              <span className="text-slate-600 mr-1" aria-hidden="true">│</span>
              {stat.title}
            </div>
          </div>
        ))}
      </div>

      {/* Call to action */}
      <div className="bg-[#111820] border border-[#4afa82]/40 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">What you can do today</h2>
          <p className="text-sm text-slate-300 mt-1">
            Write to your representative, support a prisoner or sign a petition.
          </p>
        </div>
        <Link
          to="/take-action"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#4afa82] text-[#0a0e14] font-semibold whitespace-nowrap hover:bg-[#7dffaa] transition-colors"
        >
          <Megaphone className="w-5 h-5" aria-hidden="true" /> Take Action
        </Link>
      </div>

      {/* Detention timer */}
      <div className="bg-[#111820] border border-[#1c2a35] border-l-2 border-l-red-400 p-6">
        <Suspense fallback={<SectionLoader />}><UrgentCaseTimer compact={true} /></Suspense>
      </div>

      {/* Everything else: in the page for everyone, folded until asked for. */}
      <section aria-labelledby="more-heading" className="space-y-3">
        <h2 id="more-heading" className="text-lg font-semibold text-white">More on this page</h2>
        <DisclosureSection id="recent-updates" title="Recent updates" description="What has changed on the site and in the cases it follows">
          <Suspense fallback={<SectionLoader />}><RecentUpdates /></Suspense>
        </DisclosureSection>
        <DisclosureSection id="live-news" title="Live news" description="Headlines from human rights and news organizations">
          <Suspense fallback={<SectionLoader />}><NewsAggregator /></Suspense>
        </DisclosureSection>
        <DisclosureSection id="news-sources" title="News sources" description="The feeds this site reads, and where to follow them">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-[#0a0e14] p-4 text-center border border-[#1c2a35]">
              <div className="text-2xl font-bold text-[#22d3ee] font-mono">{Object.keys(FEED_SOURCES).length}</div>
              <div className="text-xs text-slate-400 font-mono">verified_sources</div>
            </div>
            <div className="bg-[#0a0e14] p-4 text-center border border-[#1c2a35]">
              <div className="text-2xl font-bold text-[#4afa82] font-mono">Live</div>
              <div className="text-xs text-slate-400 font-mono">rss_feeds</div>
            </div>
          </div>
          <div className="space-y-1">
            {Object.values(FEED_SOURCES).map((source, i) => (
              <div key={i} className="flex items-center gap-2 p-2 bg-[#0a0e14]/50 border border-[#1c2a35]/50">
                <span className="text-slate-600 font-mono text-xs select-none" aria-hidden="true">▸</span>
                <span className="w-1.5 h-1.5 bg-[#22d3ee] rounded-full"></span>
                <span className="text-sm text-slate-300 font-mono">{source.name}</span>
              </div>
            ))}
          </div>
          <Link 
            to="/intelligence" 
            className="block w-full mt-4 py-2 bg-[#4afa82]/10 hover:bg-[#4afa82]/20 text-[#4afa82] text-center font-mono text-sm font-medium transition-colors border border-[#4afa82]/30 hover:border-[#4afa82]"
          >
            $ access --live-feeds
          </Link>
        </DisclosureSection>
        <DisclosureSection id="security-tools" title="Security tools" description="Protect yourself before you search, write or share">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: 'Tor Browser', desc: 'Anonymous browsing', Icon: Shield, url: 'https://www.torproject.org/download/' },
              { name: 'Signal', desc: 'Encrypted messaging', Icon: MessageSquare, url: 'https://signal.org/download/' },
              { name: 'ProtonMail', desc: 'Secure email', Icon: Mail, url: 'https://proton.me/mail' },
              { name: 'Tails OS', desc: 'Secure operating system', Icon: Monitor, url: 'https://tails.net/install/' },
            ].map((resource, index) => (
              <a
                key={index}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-[#0a0e14] hover:bg-[#0a0e14]/80 transition-colors text-center border border-[#1c2a35] hover:border-[#2a9a52]"
              >
                <resource.Icon className="w-5 h-5 mx-auto mb-2 text-slate-400" />
                <span className="font-medium text-white text-sm font-mono block">{resource.name}</span>
                <span className="text-xs text-slate-400">{resource.desc}</span>
              </a>
            ))}
          </div>
        </DisclosureSection>
        <DisclosureSection id="statistics" title="Statistics" description="Key figures, with their sources">
          <Suspense fallback={<SectionLoader />}><LiveStatistics /></Suspense>
        </DisclosureSection>
        <DisclosureSection id="news-digest" title="News digest" description="Key developments, and email sign-up when it opens">
          <Suspense fallback={<SectionLoader />}><NewsDigest /></Suspense>
        </DisclosureSection>
        <DisclosureSection id="notifications" title="Notifications" description="Urgent cases, sanctions and updates in one list">
          <Suspense fallback={<SectionLoader />}><NotificationCenter /></Suspense>
        </DisclosureSection>
      </section>

      {/* Footer */}
      <div className="text-center text-slate-400 text-sm py-4 font-mono border-t border-[#1c2a35] mt-4">
        <p>resistance_hub v2.11 <span className="text-slate-600">│</span> secure <span className="text-slate-600">│</span> anonymous <span className="text-slate-600">│</span> decentralized</p>
        <p className="mt-1 text-slate-400">// together we resist authoritarianism</p>
      </div>
    </div>
  );
};

export default Dashboard;
