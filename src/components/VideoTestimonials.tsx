/**
 * VideoTestimonials — Curated collection of video testimonies from
 * survivors, experts, and advocates. Searchable with safety warnings
 * for sensitive content.
 *
 * @module VideoTestimonials
 */
import React, { useState, useMemo } from 'react';
import { Video, Play, Shield, AlertTriangle, ExternalLink, ChevronDown, Copy, Check, Search, MapPin, Globe, Eye, FileText } from 'lucide-react';

// ── Curated video testimonials ──────────────────────────
// Every link was opened and checked on 2026-12-26. "video" pages carry the
// recording; "report" pages are written interviews. NO CCP state media.
// `setting` says where the person spoke. Do not add durations or claims about
// consent that the source does not state.

const TESTIMONIALS = [
  {
    id: 'ziawudun-bbc',
    name: 'Tursunay Ziawudun',
    region: 'East Turkestan',
    category: 'detention',
    year: 2021,
    source: 'BBC News',
    sourceUrl: 'https://www.bbc.co.uk/news/world-asia-china-55794071',
    format: 'report',
    description: 'Told the BBC about nine months in an internment camp in Kunes county in 2018, including rape and torture. The BBC could not verify her whole account, but her travel documents and satellite images matched it.',
    setting: 'Interviewed by the BBC in the United States',
    contentWarning: 'Descriptions of rape, torture and forced sterilisation',
    hasTranscript: false,
  },
  {
    id: 'haitiwaji-congress',
    name: 'Gulbahar Haitiwaji',
    region: 'East Turkestan',
    category: 'detention',
    year: 2023,
    source: 'US House Select Committee',
    sourceUrl: 'https://chinaselectcommittee.house.gov/committee-activity/hearings/hearing-notice-chinese-communist-partys-ongoing-uyghur-genocide',
    format: 'video',
    description: 'A Uyghur living in France, she was lured back to China in 2016 and detained until 2019. She describes being chained to a bed for 20 days and 11 hours of indoctrination a day.',
    setting: 'Public testimony to a US House committee, 23 March 2023, through an interpreter',
    contentWarning: 'Torture, shackling, forced medication, indoctrination',
    hasTranscript: true,
  },
  {
    id: 'sauytbay-rferl',
    name: 'Sayragul Sauytbay',
    region: 'East Turkestan',
    category: 'detention',
    year: 2021,
    source: 'Radio Free Europe/Radio Liberty',
    sourceUrl: 'https://www.rferl.org/a/kazakhstan-china-xinjiang-reeducation-camp-uyghur-sairagul-sauytbay/31067541.html',
    format: 'video',
    description: 'An ethnic Kazakh from China who was sent to work as a teacher in one of the camps. She escaped to Kazakhstan in 2018 and later went to Sweden.',
    setting: 'Video report by RFE/RL, January 2021',
    contentWarning: 'Detention camps and political persecution',
    hasTranscript: false,
  },
  {
    id: 'wong-pbs',
    name: 'Joshua Wong',
    region: 'Hong Kong',
    category: 'political',
    year: 2019,
    source: 'PBS (Amanpour and Company)',
    sourceUrl: 'https://www.pbs.org/wnet/amanpour-and-company/video/joshua-wong-on-pro-democracy-protests-in-hong-kong',
    format: 'video',
    description: 'Speaks to Christiane Amanpour during the 2019 protests about free elections and the risk of a military crackdown. He has since been jailed for 4 years 8 months for subversion and, in November 2026, for a further 10 years for foreign collusion.',
    setting: 'Television interview, 12 August 2019, before his imprisonment under the National Security Law',
    contentWarning: 'Political persecution, police violence',
    hasTranscript: true,
  },
  {
    id: 'isa-geneva',
    name: 'Dolkun Isa',
    region: 'East Turkestan',
    category: 'advocacy',
    year: 2023,
    source: 'Geneva Summit for Human Rights',
    sourceUrl: 'https://genevasummit.org/speech/the-uyghur-human-rights-crisis/',
    format: 'video',
    description: 'Then president of the World Uyghur Congress, he describes student activism in the 1980s, leaving China, and the Interpol notice that had him detained in several countries until it was lifted in 2018.',
    setting: 'Public speech at the 15th Geneva Summit, 2023',
    contentWarning: 'Genocide, forced labor, persecution abroad',
    hasTranscript: true,
  },
  {
    id: 'sangay-hoover',
    name: 'Lobsang Sangay',
    region: 'Tibet',
    category: 'advocacy',
    year: 2024,
    source: 'Hoover Institution',
    sourceUrl: 'https://www.hoover.org/research/tibet-view-top-world-lobsang-sangay',
    format: 'video',
    description: 'The former head of the Tibetan government-in-exile (2011–2021) talks to H.R. McMaster about repression in Tibet and the effort to win freedom and the rule of law.',
    setting: 'Recorded interview for the "Battlegrounds" series, 31 July 2024',
    contentWarning: 'Religious persecution, repression',
    hasTranscript: true,
  },
  {
    id: 'ilham-geneva',
    name: 'Jewher Ilham',
    region: 'East Turkestan',
    category: 'family',
    year: 2020,
    source: 'Geneva Summit for Human Rights',
    sourceUrl: 'https://genevasummit.org/speech/jewher-ilham-speaks-at-2020-geneva-summit/',
    format: 'video',
    description: 'The daughter of Ilham Tohti, the Uyghur economist serving a life sentence, describes their parting at Beijing airport in 2013 and having no word of her father since 2017.',
    setting: 'Public speech at the 12th Geneva Summit, 2020',
    contentWarning: 'Wrongful imprisonment, family separation',
    hasTranscript: true,
  },
  {
    id: 'guangcheng-pbs',
    name: 'Chen Guangcheng',
    region: 'Mainland China',
    category: 'advocacy',
    year: 2013,
    source: 'PBS NewsHour',
    sourceUrl: 'https://www.pbs.org/newshour/show/blind-activist-fled-china-after-two-years-of-house-arrest',
    format: 'video',
    description: 'The blind lawyer, held under house arrest for two years after denouncing forced abortions, talks to Ray Suarez after escaping to the US Embassy in Beijing in 2012.',
    setting: 'Television interview, 30 January 2013',
    contentWarning: 'Forced abortions, house arrest, threats to family',
    hasTranscript: true,
  },
  {
    id: 'lai-hoover',
    name: 'Jimmy Lai (Pre-detention)',
    region: 'Hong Kong',
    category: 'political',
    year: 2020,
    source: 'Hoover Institution',
    sourceUrl: 'https://www.hoover.org/research/jimmy-lai-last-best-hope-saving-democracy-hong-kong',
    format: 'video',
    description: 'The Apple Daily founder explains the crackdown on Hong Kong, weeks before the National Security Law took effect. He is now serving 20 years under that law.',
    setting: 'Recorded interview for "Uncommon Knowledge", 8 June 2020, before his detention',
    contentWarning: 'Suppression of the press, political imprisonment',
    hasTranscript: true,
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Testimonies', icon: Video },
  { id: 'detention', label: 'Detention Survivors', icon: Shield },
  { id: 'political', label: 'Political Persecution', icon: AlertTriangle },
  { id: 'advocacy', label: 'Advocates & Experts', icon: Globe },
  { id: 'family', label: 'Family Members', icon: Eye },
];

const REGIONS = ['All Regions', 'East Turkestan', 'Hong Kong', 'Tibet', 'Mainland China'];

// ── Component ───────────────────────────────────────────

/** A testimony's details: full description, where they spoke, and source. */
function TestimonialDetails({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <>
      {/* Full description */}
      <div>
        <h4 className="text-xs font-mono text-slate-300 mb-1">Description</h4>
        <p className="text-sm text-slate-400 leading-relaxed">{t.description}</p>
      </div>

      {/* Where the person spoke */}
      <div className="bg-[#111820] border border-[#1c2a35] p-3">
        <p className="text-slate-300 text-xs font-mono font-semibold">Where they spoke</p>
        <p className="text-slate-300 text-xs mt-1">{t.setting}</p>
      </div>

      {/* Source link */}
      <a
        href={t.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono border border-[#22d3ee]/30 text-[#22d3ee] hover:bg-[#22d3ee]/10 transition-colors"
      >
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        {t.format === 'video' ? 'Watch on' : 'Read at'} {t.source}
      </a>
    </>
  );
}

export default function VideoTestimonials() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeRegion, setActiveRegion] = useState('All Regions');
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);

  // ── Derived data ────────────────────────────────────
  const filtered = useMemo(() => {
    return TESTIMONIALS.filter((t) => {
      const catMatch = activeCategory === 'all' || t.category === activeCategory;
      const regMatch = activeRegion === 'All Regions' || t.region === activeRegion;
      const searchMatch = !searchQuery || [t.name, t.region, t.source, t.description]
        .join(' ').toLowerCase().includes(searchQuery.toLowerCase());
      return catMatch && regMatch && searchMatch;
    });
  }, [activeCategory, activeRegion, searchQuery]);

  const regionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    TESTIMONIALS.forEach((t) => { counts[t.region] = (counts[t.region] || 0) + 1; });
    return counts;
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: TESTIMONIALS.length };
    TESTIMONIALS.forEach((t) => { counts[t.category] = (counts[t.category] || 0) + 1; });
    return counts;
  }, []);

  // ── Actions ─────────────────────────────────────────
  const handleCopy = () => {
    const text = [
      'Video Testimonials — Global Anti-CCP Resistance Hub',
      `Generated: ${new Date().toISOString().slice(0, 10)}`,
      `Total testimonials: ${TESTIMONIALS.length}`,
      '',
      ...filtered.map((t) =>
        `• ${t.name} (${t.region}, ${t.year}) — ${t.source}\n  ${t.description}\n  Source: ${t.sourceUrl}`
      ),
      '',
      'All were given publicly or to a news organization. Each link goes to the original source.',
      'License: CC BY 4.0 — Attribution required',
    ].join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  return (
    <section aria-label="Video Testimonials" className="bg-[#0a0e14] border border-[#1c2a35] p-4 sm:p-6 space-y-6">
      {/* ── Header ──────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white font-mono flex items-center gap-2">
            <Video className="w-5 h-5 text-[#22d3ee]" aria-hidden="true" />
            Video Testimonials
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            {TESTIMONIALS.length} testimonies from survivors, advocates, and families, given publicly or to news organizations
          </p>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#1c2a35] text-slate-300 hover:border-[#22d3ee]/50 hover:text-[#22d3ee] transition-colors self-start"
          aria-label="Copy testimonial list to clipboard"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy list'}
        </button>
      </div>

      {/* ── Content warning banner ──────────────────── */}
      <div className="bg-[#111820] border border-[#fbbf24]/30 p-4 flex items-start gap-3" role="alert">
        <AlertTriangle className="w-5 h-5 text-[#fbbf24] flex-shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="text-[#fbbf24] text-sm font-mono font-semibold">Content Advisory</p>
          <p className="text-slate-300 text-sm mt-1">
            These testimonials contain descriptions of torture, sexual violence, forced labor, and political persecution.
            Each entry has specific content warnings. Viewer discretion is advised.
          </p>
        </div>
      </div>

      {/* ── Source note ────────────────────────────── */}
      <div className="flex items-center gap-2 px-3 py-2 bg-[#4afa82]/5 border border-[#4afa82]/20">
        <Shield className="w-4 h-4 text-[#4afa82]" aria-hidden="true" />
        <span className="text-[#4afa82] text-xs font-mono">Links go to the original source. No CCP state media.</span>
      </div>

      {/* ── Search ──────────────────────────────────── */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" aria-hidden="true" />
        <input
          type="text"
          placeholder="Search by name, region, source..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#111820] border border-[#1c2a35] text-slate-200 text-sm font-mono pl-10 pr-4 py-2.5 placeholder:text-slate-400 focus:outline-none focus:border-[#22d3ee]/50"
          aria-label="Search testimonials"
        />
      </div>

      {/* ── Category filters ───────────────────────── */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border transition-colors ${
                isActive
                  ? 'border-[#22d3ee]/50 bg-[#22d3ee]/10 text-[#22d3ee]'
                  : 'border-[#1c2a35] text-slate-400 hover:border-slate-400/50 hover:text-slate-300'
              }`}
              aria-pressed={isActive}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              {cat.label}
              <span className="ml-1 text-slate-400">({categoryCounts[cat.id] || 0})</span>
            </button>
          );
        })}
      </div>

      {/* ── Region filter ──────────────────────────── */}
      <div className="flex flex-wrap gap-2">
        {REGIONS.map((region) => {
          const isActive = activeRegion === region;
          const count = region === 'All Regions' ? TESTIMONIALS.length : (regionCounts[region] || 0);
          return (
            <button
              key={region}
              onClick={() => setActiveRegion(region)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border transition-colors ${
                isActive
                  ? 'border-[#a78bfa]/50 bg-[#a78bfa]/10 text-[#a78bfa]'
                  : 'border-[#1c2a35] text-slate-400 hover:border-slate-400/50 hover:text-slate-300'
              }`}
              aria-pressed={isActive}
            >
              <MapPin className="w-3 h-3" aria-hidden="true" />
              {region}
              <span className="ml-1 text-slate-400">({count})</span>
            </button>
          );
        })}
      </div>

      {/* ── Results count ──────────────────────────── */}
      <p className="text-xs font-mono text-slate-400">
        Showing {filtered.length} of {TESTIMONIALS.length} testimonials
      </p>

      {/* ── Testimonial cards ──────────────────────── */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-400 text-sm font-mono">
            No testimonials match your filters. Try broadening your search.
          </div>
        )}

        {filtered.map((t) => {

          return (
            <details key={t.id} className="bg-[#111820] border border-[#1c2a35] hover:border-[#22d3ee]/30 transition-colors">
              <summary className="w-full text-left p-4 flex items-start gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                {/* Play icon */}
                <span className="w-10 h-10 flex-shrink-0 bg-[#22d3ee]/10 border border-[#22d3ee]/30 flex items-center justify-center">
                  <Play className="w-4 h-4 text-[#22d3ee]" aria-hidden="true" />
                </span>

                <span className="block flex-1 min-w-0">
                  <span className="flex items-center gap-2 flex-wrap">
                    <span className="block text-white font-mono font-semibold text-sm">{t.name}</span>
                    <span className="px-1.5 py-0.5 text-[10px] font-mono bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/30">{t.format === 'video' ? 'VIDEO' : 'WRITTEN REPORT'}</span>
                  </span>

                  <span className="block text-slate-400 text-xs mt-1 line-clamp-2 summary-open:line-clamp-none">{t.description}</span>

                  <span className="flex items-center gap-3 mt-2 text-xs text-slate-400 font-mono flex-wrap">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      {t.region}
                    </span>
                    <span className="flex items-center gap-1">
                      <Globe className="w-3 h-3" aria-hidden="true" />
                      {t.source} ({t.year})
                    </span>
                    {t.hasTranscript && (
                      <span className="flex items-center gap-1 text-[#22d3ee]">
                        <FileText className="w-3 h-3" aria-hidden="true" />
                        Transcript
                      </span>
                    )}
                  </span>
                </span>

                <span className="block text-slate-400 flex-shrink-0">
                  <ChevronDown className="w-4 h-4 transition-transform summary-open:rotate-180" aria-hidden="true" />
                </span>
              </summary>
              <div className="border-t border-[#1c2a35] p-4 space-y-4">
                {t.contentWarning ? (
                  // The warning still stands in front of the details, and
                  // opening them is still a deliberate step. It no longer
                  // needs JavaScript to take that step.
                  <details>
                    <summary className="block bg-[#fbbf24]/5 border border-[#fbbf24]/30 p-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                      <span className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-[#fbbf24] flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="block">
                          <span className="block text-[#fbbf24] text-xs font-mono font-semibold">Content Warning</span>
                          <span className="block text-slate-300 text-xs mt-1">{t.contentWarning}</span>
                          <span className="inline-block mt-2 px-3 py-1 text-xs font-mono border border-[#fbbf24]/30 text-[#fbbf24] hover:bg-[#fbbf24]/10 transition-colors summary-open:hidden">
                            I understand — show details
                          </span>
                          <span className="hidden mt-2 px-3 py-1 text-xs font-mono border border-[#fbbf24]/30 text-[#fbbf24] hover:bg-[#fbbf24]/10 transition-colors summary-open:inline-block">
                            Hide details
                          </span>
                        </span>
                      </span>
                    </summary>
                    <div className="mt-4 space-y-4">
                      <TestimonialDetails t={t} />
                    </div>
                  </details>
                ) : (
                  <TestimonialDetails t={t} />
                )}
              </div>
            </details>
          );
        })}
      </div>

      {/* ── Footer ──────────────────────────────────── */}
      <div className="border-t border-[#1c2a35] pt-4 space-y-2">
        <p className="text-xs font-mono text-slate-400">
          <Shield className="w-3 h-3 inline mr-1" aria-hidden="true" />
          Privacy-first: Entries link to original sources only. No embedded players, no tracking cookies, no analytics.
        </p>
        <p className="text-xs font-mono text-slate-400">
          Every person here spoke publicly or to a news organization. CC BY 4.0 — Attribution required.
        </p>
      </div>
    </section>
  );
}
