/**
 * TashiWangchukProfile — Detailed profile of Tashi Wangchuk, Tibetan
 * language rights activist imprisoned for "inciting separatism" after
 * appearing in a New York Times documentary.
 *
 * @module TashiWangchukProfile
 */
import React from 'react';
import { Link } from 'react-router-dom';
import ProfileFacts from '../../components/ProfileFacts';
import { calculateAge } from '../../utils/dateUtils';
import { useClock } from '../../utils/ssr';
import GlobalDisclaimer from '../../components/ui/GlobalDisclaimer';
import { DisclosureSection } from '../../components/DisclosureSection';
import { ProfileTimeline } from '../../components/ProfileTimeline';
import {
  Scale,
  AlertTriangle,
  ExternalLink,
  Globe,
  BookOpen,
  Clock,
  ArrowLeft,
  Newspaper,
  Flag,
  Book,
} from 'lucide-react';

// ─── DATA ──────────────────────────────────────────────────────────
// All dates verified against NYT, BBC, HRW, Amnesty International,
// RFA, and other Tier 1/2 sources. Zero CCP state media cited.

const PROFILE = {
  name: 'Tashi Wangchuk',
  chineseName: '扎西文色',
  birthDate: '1985',
  nationality: 'Chinese (Tibetan)',
  status: 'RELEASED — CURRENT SITUATION UNCLEAR',
  currentLocation: 'Not confirmed (last known: Yushu, Qinghai Province)',
  sentence: '5 years for "inciting separatism" (served full sentence, released January 2021)',
  occupation: 'Shopkeeper & Tibetan Language Rights Advocate',
};

const TIMELINE = [
  {
    date: '1985',
    year: '1985',
    title: 'Born in Yushu, Qinghai Province',
    detail: 'Born into a Tibetan family in Yushu Tibetan Autonomous Prefecture, Qinghai Province — part of the historically Tibetan region of Kham.',
    category: 'life',
  },
  {
    date: '2015',
    year: '2015',
    title: 'Traveled to Beijing to petition for Tibetan language rights',
    detail: 'Traveled from Yushu to Beijing to petition courts for the right of Tibetan children to be educated in their native language. He attempted to file a lawsuit arguing that local governments were failing to implement China\'s own laws protecting minority language education.',
    category: 'activism',
  },
  {
    date: '2015-11-28',
    year: '2015',
    title: 'New York Times published documentary',
    detail: 'The New York Times published a video documentary "A Tibetan\'s Journey for Justice" following Tashi Wangchuk\'s efforts to preserve Tibetan language education through legal channels. The documentary showed him peacefully petitioning for rights guaranteed under Chinese law.',
    category: 'international',
    sourceUrl: 'https://www.nytimes.com/2015/11/29/world/asia/china-tibet-language-education.html',
  },
  {
    date: '2016-01-27',
    year: '2016',
    title: 'Arrested by Chinese authorities',
    detail: 'Detained by police in Yushu, approximately two months after the NYT documentary was published. He was held in secret, and his family was not told until March 24.',
    category: 'persecution',
    sourceUrl: 'https://www.hrw.org/news/2018/05/23/china-activist-convicted-promoting-tibetan-language',
  },
  {
    date: '2016-03',
    year: '2016',
    title: 'Formally charged with "inciting separatism"',
    detail: 'Formally arrested and charged with "inciting separatism" under Article 103 of China\'s Criminal Law. The charge carried a maximum sentence of 15 years. His advocacy for Tibetan language education — conducted through legal channels — was reframed as an attempt to split the nation.',
    category: 'persecution',
    sourceUrl: 'https://www.hrw.org/news/2018/05/23/china-activist-convicted-promoting-tibetan-language',
  },
  {
    date: '2018-01-04',
    year: '2018',
    title: 'Trial at Yushu Intermediate People\'s Court',
    detail: 'Tried in Yushu behind closed doors. Diplomats from the United States, Canada, the European Union and the United Kingdom were refused entry. The court adjourned without a verdict.',
    category: 'persecution',
    sourceUrl: 'https://tibet.net/language-rights-advocate-tashi-wangchuk-released-after-serving-five-year-sentence/',
  },
  {
    date: '2018-05-22',
    year: '2018',
    title: 'Sentenced to 5 years in prison',
    detail: 'Convicted and sentenced to 5 years in prison for "inciting separatism." The main evidence was his appearance in the New York Times documentary. Amnesty International called the verdict "a gross injustice." A higher court later rejected his appeal.',
    category: 'persecution',
    sourceUrl: 'https://www.sbs.com.au/news/article/china-jails-tibetan-language-activist-for-inciting-separatism/c4x5e38e5',
  },
  {
    date: '2021-01-28',
    year: '2021',
    title: 'Released after serving full sentence',
    detail: 'Released after serving his entire 5-year sentence. His lawyer said he could not tell whether he was fully free. He was also deprived of political rights for five more years.',
    category: 'life',
    sourceUrl: 'https://rfa.org/english/news/tibet/wangchuk-01282021175202.html',
  },
  {
    date: '2023-10',
    year: '2023',
    title: 'Detained and beaten over a video',
    detail: 'Held for three days and reportedly beaten by police in Yushu after he posted a video of officials refusing him a business license. His new shop was forced to close.',
    category: 'persecution',
    sourceUrl: 'https://www.rfa.org/mandarin/Xinwen/9-10292023171633.html',
  },
  {
    date: '2024-10-20',
    year: '2024',
    title: 'Detained for 15 days over social media posts',
    detail: 'Police accused him of spreading false information on Chinese social media. Radio Free Asia reported that he was let out on November 4 and placed under strict surveillance.',
    category: 'persecution',
    sourceUrl: 'https://rfa.org/english/tibet/2024/11/13/tibet-language-rights-activist-detained/',
  },
  {
    date: '2024-11',
    year: '2024',
    title: 'Reported to have been arrested again',
    detail: 'Tibet Times, a Tibetan exile newspaper, reported that police took him from his home a few days after that release. This has not been independently confirmed. The rights group Weiquanwang reported that he posted his detention and release papers online on November 12. No later report has made clear whether he is free.',
    category: 'persecution',
    sourceUrl: 'https://wqw2010.blogspot.com/2024/11/515.html',
  },
];

const CHARGES = [
  {
    charge: '"Inciting separatism" (煽动分裂国家罪)',
    law: 'Article 103, Criminal Law of the PRC',
    filed: 'March 2016',
    verdict: 'GUILTY — May 22, 2018',
    sentence: '5 years imprisonment',
    detail: 'Tashi Wangchuk was convicted of "inciting separatism" for advocating that Tibetan children should be able to learn in their native language. His evidence of "separatism" consisted of: appearing in a New York Times documentary, posting on social media about Tibetan language rights, and attempting to file a lawsuit in Beijing courts arguing that local governments were not implementing China\'s own Regional Ethnic Autonomy Law. At no point did he advocate independence or separatism — he explicitly called for implementation of existing Chinese law. Amnesty International and Human Rights Watch condemned the verdict.',
  },
];

const CCP_NARRATIVES = [
  {
    claim: '"Tashi Wangchuk incited separatism by colluding with foreign media"',
    reality: 'Tashi Wangchuk explicitly and repeatedly stated he was not seeking independence for Tibet. He advocated for implementation of China\'s own laws protecting minority language education — specifically the Regional Ethnic Autonomy Law. Speaking to a foreign newspaper is not a crime under international law, and his statements to the NYT did not advocate separatism. The CCP\'s definition of "separatism" has expanded to encompass any Tibetan who publicly discusses cultural erosion.',
    sourceUrl: 'https://www.nytimes.com/2015/11/29/world/asia/china-tibet-language-education.html',
  },
  {
    claim: '"Tibetan language education is fully protected in China"',
    reality: 'Despite constitutional and legal protections for minority languages, Chinese government policies have systematically reduced Tibetan-medium education. In 2010, major protests erupted across Tibetan areas of Qinghai province against plans to replace Tibetan with Mandarin as the language of instruction. Human Rights Watch has documented the progressive elimination of Tibetan-language schooling, with colonial boarding schools separating Tibetan children from their families and culture.',
    sourceUrl: 'https://www.hrw.org/report/2020/03/04/chinas-bilingual-education-policy-tibet/tibetan-medium-schooling-under-threat',
  },
  {
    claim: '"The trial was conducted fairly and in accordance with Chinese law"',
    reality: 'The trial was held behind closed doors, and foreign diplomats were refused entry. He was held for nearly two years before it, with limited access to his family and his lawyers, and was reportedly tortured early in his detention. The main evidence was an interview he gave to a newspaper, not any act of violence.',
    sourceUrl: 'https://tibet.net/language-rights-advocate-tashi-wangchuk-released-after-serving-five-year-sentence/',
  },
];

const INTERNATIONAL_RESPONSES = [
  {
    entity: 'United States',
    response: 'The US Embassy in Beijing criticized his prosecution, and US diplomats were refused entry to his trial.',
    sourceUrl: 'https://www.lagb.org.uk/statement-on-tashi-wangchuk/',
  },
  {
    entity: 'European Union',
    response: 'The EU called on China to release him, and its diplomats were refused entry to his trial.',
    sourceUrl: 'https://tibet.net/language-rights-advocate-tashi-wangchuk-released-after-serving-five-year-sentence/',
  },
  {
    entity: 'Amnesty International',
    response: 'Said he was "being cruelly punished for peacefully drawing attention to the systematic erosion of Tibetan culture."',
    sourceUrl: 'https://www.sbs.com.au/news/article/china-jails-tibetan-language-activist-for-inciting-separatism/c4x5e38e5',
  },
  {
    entity: 'Human Rights Watch',
    response: 'Its China director, Sophie Richardson, said: "His conviction on bogus separatism charges shows that critics of government policy on minorities have no legal protections."',
    sourceUrl: 'https://www.hrw.org/news/2018/05/23/china-activist-convicted-promoting-tibetan-language',
  },
  {
    entity: 'United Nations',
    response: 'The Working Group on Arbitrary Detention called for his release in December 2017. In June 2018 several UN human rights experts condemned his sentence.',
    sourceUrl: 'https://www.uscirf.gov/religious-prisoners-conscience/forb-victims-database/tashi-wangchuk',
  },
];

const SOURCES = [
  { name: 'New York Times — Documentary', url: 'https://www.nytimes.com/2015/11/29/world/asia/china-tibet-language-education.html', tier: 2 },
  { name: 'Central Tibetan Administration — Trial and release', url: 'https://tibet.net/language-rights-advocate-tashi-wangchuk-released-after-serving-five-year-sentence/', tier: 2 },
  { name: 'SBS News — Sentencing', url: 'https://www.sbs.com.au/news/article/china-jails-tibetan-language-activist-for-inciting-separatism/c4x5e38e5', tier: 1 },
  { name: 'Human Rights Watch', url: 'https://www.hrw.org/news/2018/05/23/china-activist-convicted-promoting-tibetan-language', tier: 1 },
  { name: 'Chinese Human Rights Defenders — Case file', url: 'https://www.nchrd.org/2019/03/tashi-wangchuk/', tier: 2 },
  { name: 'USCIRF — Case page', url: 'https://www.uscirf.gov/religious-prisoners-conscience/forb-victims-database/tashi-wangchuk', tier: 1 },
  { name: 'Radio Free Asia — October 2024 detention', url: 'https://rfa.org/english/tibet/2024/11/13/tibet-language-rights-activist-detained/', tier: 2 },
  { name: 'Tibet Watch — October 2024 detention', url: 'https://tibetwatch.org/former-political-prisoner-detained-for-social-media-posts/', tier: 2 },
  { name: 'Weiquanwang — October 2024 detention papers (Chinese)', url: 'https://wqw2010.blogspot.com/2024/11/515.html', tier: 2 },
  { name: 'Radio Free Asia — Release', url: 'https://rfa.org/english/news/tibet/wangchuk-01282021175202.html', tier: 2 },
  { name: 'HRW — Bilingual Education Report', url: 'https://www.hrw.org/report/2020/03/04/chinas-bilingual-education-policy-tibet/tibetan-medium-schooling-under-threat', tier: 1 },
];

// ─── CATEGORY COLORS ───────────────────────────────────────────────
const CATEGORY_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  life: { bg: 'bg-[#111820]', text: 'text-slate-200', label: 'Personal' },
  activism: { bg: 'bg-cyan-900/60', text: 'text-cyan-200', label: 'Activism' },
  persecution: { bg: 'bg-red-900/60', text: 'text-red-200', label: 'Persecution' },
  international: { bg: 'bg-emerald-900/60', text: 'text-emerald-200', label: 'International' },
};

// ─── SUB-COMPONENTS ─────────────────────────────────────────────────


// ─── MAIN COMPONENT ────────────────────────────────────────────────

export default function TashiWangchukProfile() {
  const { now } = useClock();

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <GlobalDisclaimer />

      {/* Back link */}
      <Link to="/profiles" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Profiles
      </Link>

      {/* ─── HEADER ─────────────────────────────────────────── */}
      <div className="bg-[#0a0e14] border border-[#1c2a35] border-l-2 border-l-cyan-500 p-6">
        <div className="flex flex-col md:flex-row md:items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-cyan-900/60 border-2 border-cyan-600 flex items-center justify-center flex-shrink-0">
            <Book className="w-10 h-10 text-cyan-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-1">
              <h1 className="text-2xl md:text-3xl font-bold text-white">{PROFILE.name}</h1>
              <span className="text-lg text-cyan-400">{PROFILE.chineseName}</span>
            </div>
            <p className="text-sm text-slate-400 mb-3">{PROFILE.occupation}</p>

            {/* Status badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-yellow-600 text-white">{PROFILE.status}</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-900/60 text-cyan-300 border border-cyan-700">
                TIBETAN LANGUAGE ADVOCATE
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#111820]/60 text-[#22d3ee] border border-[#1c2a35]">
                IMPRISONED 2016–2021
              </span>
              <span className="px-3 py-1 rounded-full text-xs bg-[#111820] text-slate-300">
                Age {calculateAge(PROFILE.birthDate, undefined, now)}
              </span>
            </div>

            <ProfileFacts
              location={PROFILE.currentLocation}
              sentence={PROFILE.sentence}
              nationality={PROFILE.nationality}
            />

            {/* Key stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-cyan-400 font-bold text-lg">5</div>
                <div className="text-slate-400 text-xs">Years imprisoned</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-cyan-400 font-bold text-lg">0</div>
                <div className="text-slate-400 text-xs">Acts of violence</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-cyan-400 font-bold text-lg">6M+</div>
                <div className="text-slate-400 text-xs">Tibetans affected</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-cyan-400 font-bold text-lg">2</div>
                <div className="text-slate-400 text-xs">Detentions since release</div>
              </div>
            </div>

            <p className="text-xs text-slate-400 mt-3 italic">
              Imprisoned for 5 years for advocating that Tibetan children should learn their own language — a right guaranteed under Chinese law.
            </p>
          </div>
        </div>
      </div>

      {/* ─── CONTEXT ────────────────────────────────────────── */}
      <div className="bg-[#111820]/50 border border-[#1c2a35] p-5">
        <h3 className="text-sm font-semibold text-cyan-400 mb-3 flex items-center gap-2">
          <Newspaper className="w-4 h-4" /> Tibetan Language Crisis
        </h3>
        <p className="text-sm text-slate-300 mb-3">
          The CCP has systematically replaced Tibetan-medium education with Mandarin instruction across
          Tibetan areas. Government-run colonial boarding schools now separate hundreds of thousands of
          Tibetan children from their families and culture. Tashi Wangchuk&#39;s case is emblematic: a man
          imprisoned for peacefully advocating that China follow its own laws on minority language education.
        </p>
      </div>


      {/* ─── TAB PANELS ─────────────────────────────────────── */}
      <div className="space-y-3">
        {/* TIMELINE */}
        <DisclosureSection title="Timeline" defaultOpen>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2"><Clock className="w-5 h-5 text-cyan-400" /> Timeline — {TIMELINE.length} Events</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(CATEGORY_COLORS).map(([key, val]) => (
                <span key={key} className={`text-xs px-2 py-0.5 rounded-full ${val.bg} ${val.text} border border-white/10`}>{val.label}</span>
              ))}
            </div>
            <div className="space-y-2">
              <ProfileTimeline events={TIMELINE.map(event => {
                const cat = CATEGORY_COLORS[event.category] || CATEGORY_COLORS.life;
                return { year: event.year, title: event.title, detail: event.detail, sourceUrl: event.sourceUrl, label: cat.label, tone: `border-[#1c2a35] ${cat.bg}`, labelTone: cat.text };
              })} />
            </div>
          </div>
        </DisclosureSection>

        {/* CHARGES & SIGNIFICANCE */}
        <DisclosureSection title="Charges & Significance">
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><Scale className="w-5 h-5 text-cyan-400" /> Charges &amp; Significance</h2>

            <div className="bg-cyan-900/20 border border-cyan-700/50 p-4">
              <h3 className="text-sm font-semibold text-cyan-300 mb-2">Why This Case Matters</h3>
              <p className="text-sm text-slate-300">
                Tashi Wangchuk&#39;s case is a stark demonstration that the CCP treats advocacy for minority cultural
                rights — even through legal channels — as a criminal act. He did not advocate independence, organize
                protests, or commit any act of violence. He attempted to use China&#39;s own legal system to protect
                Tibetan language education. For this, he was imprisoned for five years.
              </p>
            </div>

            {CHARGES.map((c, i) => (
              <div key={i} className="bg-[#111820] border border-[#1c2a35] p-5">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="text-sm font-bold text-white">{c.charge}</span>
                  <span className="px-2 py-0.5 text-xs rounded-full font-semibold bg-red-900/60 text-red-300">GUILTY</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm mb-3">
                  <div><span className="text-slate-400">Law:</span> <span className="text-slate-200">{c.law}</span></div>
                  <div><span className="text-slate-400">Filed:</span> <span className="text-slate-200">{c.filed}</span></div>
                  <div><span className="text-slate-400">Sentence:</span> <span className="text-red-400 font-semibold">{c.sentence}</span></div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{c.detail}</p>
              </div>
            ))}
          </div>
        </DisclosureSection>

        {/* CCP NARRATIVE ANALYSIS */}
        <DisclosureSection title="CCP Narratives">
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-cyan-400" /> CCP Narrative Analysis</h2>
            <p className="text-sm text-slate-400">
              The CCP characterized Tashi Wangchuk&#39;s peaceful advocacy for Tibetan language education as
              &quot;inciting separatism.&quot; Each claim below is analyzed against independently verifiable facts.
              Zero CCP state media are cited as evidence.
            </p>
            {CCP_NARRATIVES.map((n, i) => (
              <div key={i} className="bg-[#111820] border border-[#1c2a35] overflow-hidden">
                <div className="bg-red-900/30 px-5 py-3 border-b border-red-700/30">
                  <h3 className="text-sm font-semibold text-red-300 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> CCP Claim #{i + 1}
                  </h3>
                  <p className="text-sm text-red-200 mt-1 italic">{n.claim}</p>
                </div>
                <div className="bg-emerald-900/20 px-5 py-3">
                  <h3 className="text-sm font-semibold text-emerald-300 mb-1">Reality (sourced)</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{n.reality}</p>
                  {n.sourceUrl && (
                    <a href={n.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 mt-2">
                      <ExternalLink className="w-3 h-3" /> Source
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </DisclosureSection>

        {/* INTERNATIONAL RESPONSE */}
        <DisclosureSection title="International Response">
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><Globe className="w-5 h-5 text-cyan-400" /> International Response</h2>

            {INTERNATIONAL_RESPONSES.map((r, i) => (
              <div key={i} className="bg-[#111820] border border-[#1c2a35] p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Flag className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-semibold text-white">{r.entity}</h3>
                </div>
                <p className="text-sm text-slate-300">{r.response}</p>
                {r.sourceUrl && (
                  <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 mt-2">
                    <ExternalLink className="w-3 h-3" /> Source
                  </a>
                )}
              </div>
            ))}
          </div>
        </DisclosureSection>

        {/* SOURCES */}
        <DisclosureSection title="Sources">
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><BookOpen className="w-5 h-5 text-cyan-400" /> Sources</h2>
            <p className="text-sm text-slate-400 mb-2">
              All information verified against independent sources. <strong className="text-slate-300">Zero CCP state media cited.</strong> Tier 1 =
              established international news/human rights organizations; Tier 2 = credible independent outlets.
            </p>
            <div className="space-y-2">
              {SOURCES.map((s, i) => (
                <a key={i} href={s.url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-between bg-[#111820] border border-[#1c2a35] px-4 py-3 hover:bg-[#111820] transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${s.tier === 1 ? 'bg-emerald-900/60 text-emerald-300' : 'bg-[#111820]/60 text-[#22d3ee]'}`}>
                      Tier {s.tier}
                    </span>
                    <span className="text-sm text-white">{s.name}</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </a>
              ))}
            </div>
            <div className="bg-red-900/20 border border-red-700/30 p-4 mt-4">
              <h3 className="text-sm font-semibold text-red-300 mb-1">Excluded Sources</h3>
              <p className="text-sm text-slate-400">
                Xinhua, People&#39;s Daily, CGTN, Global Times, China Daily, and all CCP-controlled media were deliberately excluded
                as sources. CCP state media coverage of this case is referenced only as evidence of the regime&#39;s narrative strategy, not as credible reporting.
              </p>
            </div>
          </div>
        </DisclosureSection>
      </div>
    </div>
  );
}
