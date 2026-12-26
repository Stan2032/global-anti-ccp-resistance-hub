/**
 * XuZhiyongProfile — Detailed profile of Xu Zhiyong, legal scholar
 * and New Citizens' Movement founder sentenced for "subversion of
 * state power".
 *
 * @module XuZhiyongProfile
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
} from 'lucide-react';

// ─── DATA ──────────────────────────────────────────────────────────
// All dates verified against BBC, Reuters, AP, HRW, Amnesty International,
// and other Tier 1/2 sources. Zero CCP state media cited.

const PROFILE = {
  name: 'Xu Zhiyong',
  chineseName: '许志永',
  birthDate: 'March 2, 1973',
  nationality: 'Chinese',
  status: 'IMPRISONED',
  currentLocation: 'Lunan Prison, Shandong Province',
  sentence: '14 years for "subversion of state power"',
  occupation: 'Legal Scholar & Civil Rights Advocate',
};

const TIMELINE = [
  {
    date: '1973-03-02',
    year: '1973',
    title: 'Born in Henan Province',
    detail: 'Went on to earn a PhD in law from Peking University and teach at the Beijing University of Posts and Telecommunications.',
    category: 'life',
    sourceUrl: 'https://chinachange.org/2024/11/10/an-introduction-to-dr-xu-zhiyong/',
  },
  {
    date: '2003',
    year: '2003',
    title: 'Helped end detention of migrants, and co-founded a legal aid group',
    detail: 'After a migrant worker, Sun Zhigang, died in custody, Xu and two others petitioned the National People\'s Congress. The "custody and repatriation" system was abolished that year. With friends he then founded the Open Constitution Initiative (公盟, Gongmeng), which gave legal aid in civil rights cases.',
    category: 'activism',
    sourceUrl: 'https://chinachange.org/2024/11/10/an-introduction-to-dr-xu-zhiyong/',
  },
  {
    date: '2003',
    year: '2003',
    title: 'Elected to Beijing\'s Haidian District People\'s Congress',
    detail: 'Elected as an independent candidate, and elected again in 2006.',
    category: 'activism',
    sourceUrl: 'https://chinachange.org/2024/11/10/an-introduction-to-dr-xu-zhiyong/',
  },
  {
    date: '2009-07',
    year: '2009',
    title: 'Detained as Gongmeng is shut down',
    detail: 'Police detained Xu on July 29 over alleged tax evasion and held him for about a month. Human Rights Watch called the case trumped up. Gongmeng was forced to disband.',
    category: 'persecution',
    sourceUrl: 'https://www.hrw.org/news/2020/02/18/china-free-prominent-legal-advocate',
  },
  {
    date: '2012',
    year: '2012',
    title: 'Launched the New Citizens\' Movement',
    detail: 'A loose network of activists that promoted government transparency, equal access to education and civil rights.',
    category: 'activism',
    sourceUrl: 'https://www.amnesty.org/en/latest/news/2023/04/china-heavy-prison-sentences-for-human-rights-activists-disgraceful/',
  },
  {
    date: '2013-07-16',
    year: '2013',
    title: 'Detained for "gathering a crowd to disturb public order"',
    detail: 'Beijing police detained Xu over the movement\'s small public protests. He was formally arrested on August 22.',
    category: 'persecution',
    sourceUrl: 'https://www.frontlinedefenders.org/en/case/case-history-xu-zhiyong',
  },
  {
    date: '2014-01-26',
    year: '2014',
    title: 'Sentenced to 4 years in prison',
    detail: 'The Beijing No. 1 Intermediate People\'s Court convicted him after a closed trial. He declined to offer a defense, in protest at the court\'s refusal to hear most of his witnesses.',
    category: 'persecution',
    sourceUrl: 'https://www.frontlinedefenders.org/en/case/case-history-xu-zhiyong',
  },
  {
    date: '2017-07-15',
    year: '2017',
    title: 'Released after serving the full sentence',
    detail: 'Xu went back to writing and advocacy.',
    category: 'life',
    sourceUrl: 'https://www.frontlinedefenders.org/en/case/case-history-xu-zhiyong',
  },
  {
    date: '2020-02-15',
    year: '2020',
    title: 'Detained in Guangzhou after two months in hiding',
    detail: 'Police began detaining people who had attended a private gathering in Xiamen in December 2019. Ding Jiaxi was taken on December 26. Xu went into hiding, published an essay urging Xi Jinping to step down, and was caught at a friend\'s home in Guangzhou.',
    category: 'persecution',
    sourceUrl: 'https://www.hrw.org/news/2020/02/18/china-free-prominent-legal-advocate',
  },
  {
    date: '2023-04-10',
    year: '2023',
    title: 'Sentenced to 14 years for "subversion of state power"',
    detail: 'A court in Shandong announced the sentence nearly ten months after a secret trial in June 2022. Ding Jiaxi received 12 years. An appeal court upheld both verdicts in November 2023.',
    category: 'persecution',
    sourceUrl: 'https://amnesty.ca/human-rights-news/xu-zhiyong-ding-jiaxi-must-be-released/',
  },
  {
    date: '2024-10-04',
    year: '2024',
    title: 'Hunger strike over his treatment in prison',
    detail: 'Xu refused food at Lunan Prison in protest at being harassed by cellmates and cut off from his family and partner. He was seen with a feeding tube. He stopped on October 29, after the prison threatened his family, according to people close to them. UN experts called for his release.',
    category: 'persecution',
    sourceUrl: 'https://www.rfa.org/english/china/2024/11/27/china-jailed-dissident-xu-zhiyong-ends-hunger-strike/',
  },
  {
    date: '2026-11-24',
    year: '2026',
    title: 'Partner says he was carried out of the visiting room, and that an eye problem is untreated',
    detail: 'Xu\'s partner, Li Qiaochu, says he was forcibly carried out of the Lunan Prison visiting room on November 24. She says the sight in his right eye has been persistently blurred since then, and that by December 22 he had not been examined or treated. On December 23 she complained to the provincial justice department and prison administration. Her account has not been independently confirmed.',
    category: 'persecution',
    sourceUrl: 'https://www.msguancha.com/a/lanmu4/2026/1224/26149.html',
  },
];

const CHARGES = [
  {
    charge: '"Gathering a crowd to disturb public order" (2013)',
    law: 'Article 291, Criminal Law of the PRC',
    filed: 'July 2013',
    verdict: 'GUILTY — January 26, 2014',
    sentence: '4 years imprisonment (served in full)',
    detail: 'Convicted for organizing small gatherings of citizens who held signs calling for government officials to disclose their assets — a form of peaceful protest. The "crowd" consisted of a handful of people holding banners in public spaces.',
  },
  {
    charge: '"Subversion of state power" (2020)',
    law: 'Article 105, Criminal Law of the PRC',
    filed: 'June 2020, as "inciting subversion"; upgraded in January 2021',
    verdict: 'GUILTY — April 10, 2023',
    sentence: '14 years imprisonment',
    detail: 'Convicted of "subversion of state power" after more than three years in pre-trial detention. The prosecution centered on his leadership of the New Citizens Movement and his continued advocacy for rule of law, government transparency, and civic participation. The charge of "subversion" was applied to activities that consisted entirely of peaceful writing, advocacy, and organizing. Co-defendant Ding Jiaxi was sentenced to 12 years on the same charge.',
  },
];

const CCP_NARRATIVES = [
  {
    claim: '"Xu Zhiyong attempted to subvert state power through an organized campaign"',
    reality: 'The New Citizens\' Movement was a loose network that held dinners and small protests. It asked officials to disclose their assets and called for equal access to education. China Change, which obtained the court\'s judgment, says two witnesses told it that phrases in their testimony had been forced on them or made up by police.',
    sourceUrl: 'https://chinachange.org/2026/01/29/full-text-of-xu-zhiyongs-court-judgment/',
  },
  {
    claim: '"The trial was conducted in accordance with Chinese law"',
    reality: 'Xu was held for more than three years before he was sentenced. The trial was closed to the public. Human Rights Watch said the proceedings were riddled with procedural problems, and his lawyers were forbidden to show the judgment to his family.',
    sourceUrl: 'https://chinachange.org/2026/01/29/full-text-of-xu-zhiyongs-court-judgment/',
  },
  {
    claim: '"Xu Zhiyong and Ding Jiaxi were treated humanely during detention"',
    reality: 'Both men were first held in "residential surveillance at a designated location," a form of secret detention that leaves people at greater risk of torture. Amnesty International says both endured torture and unfair trials.',
    sourceUrl: 'https://www.amnesty.org/en/latest/news/2024/12/china-five-years-on-activists-jailed-in-cruel-2019-crackdown-must-be-released/',
  },
];

const INTERNATIONAL_RESPONSES = [
  {
    entity: 'United Nations',
    response: 'High Commissioner for Human Rights Volker Türk said he was "very concerned" and that the sentences were "at variance with international human rights law standards." In November 2024, UN experts called for Xu\'s immediate and unconditional release.',
    sourceUrl: 'https://www.rfa.org/english/news/china/dissident-sentences-04122023133601.html',
  },
  {
    entity: 'United States',
    response: '"We urge the PRC to immediately and unconditionally release these two unjustly detained human rights defenders," said State Department spokesman Vedant Patel.',
    sourceUrl: 'https://www.voanews.com/amp/us-condemns-sentencing-of-chinese-lawyers-/7045919.html',
  },
  {
    entity: 'Human Rights Watch',
    response: 'Called the convictions and sentences "cruelly farcical" and urged Chinese authorities to quash them.',
    sourceUrl: 'https://www.hrw.org/news/2023/04/10/china-quash-convictions-prominent-rights-lawyers',
  },
  {
    entity: 'Amnesty International',
    response: 'Called the sentences "disgraceful" and "a blatant violation of their rights to freedom of expression and assembly." It considers both men prisoners of conscience.',
    sourceUrl: 'https://www.amnesty.org/en/latest/news/2023/04/china-heavy-prison-sentences-for-human-rights-activists-disgraceful/',
  },
];

const SOURCES = [
  { name: 'Human Rights Watch — 2023 sentences', url: 'https://www.hrw.org/news/2023/04/10/china-quash-convictions-prominent-rights-lawyers', tier: 1 },
  { name: 'Human Rights Watch — 2020 detention', url: 'https://www.hrw.org/news/2020/02/18/china-free-prominent-legal-advocate', tier: 1 },
  { name: 'Human Rights Watch — 2024 hunger strike', url: 'https://www.hrw.org/news/2024/11/20/concerns-grow-health-detained-chinese-lawyer', tier: 1 },
  { name: 'Amnesty International — 2023 sentences', url: 'https://www.amnesty.org/en/latest/news/2023/04/china-heavy-prison-sentences-for-human-rights-activists-disgraceful/', tier: 1 },
  { name: 'Amnesty International — Five years on', url: 'https://www.amnesty.org/en/latest/news/2024/12/china-five-years-on-activists-jailed-in-cruel-2019-crackdown-must-be-released/', tier: 1 },
  { name: 'Amnesty International Canada — Appeal', url: 'https://amnesty.ca/human-rights-news/xu-zhiyong-ding-jiaxi-must-be-released/', tier: 1 },
  { name: 'UN Special Rapporteur — Letter to China', url: 'https://srdefenders.org/china-dire-conditions-in-detention-and-deteriorating-health-of-human-rights-defender-xu-zhiyong-joint-communication/', tier: 1 },
  { name: 'Voice of America / Reuters — US reaction', url: 'https://www.voanews.com/amp/us-condemns-sentencing-of-chinese-lawyers-/7045919.html', tier: 2 },
  { name: 'Radio Free Asia — End of the hunger strike', url: 'https://www.rfa.org/english/china/2024/11/27/china-jailed-dissident-xu-zhiyong-ends-hunger-strike/', tier: 2 },
  { name: 'Radio Free Asia — Reactions to the sentences', url: 'https://www.rfa.org/english/news/china/dissident-sentences-04122023133601.html', tier: 2 },
  { name: 'Front Line Defenders — Case history', url: 'https://www.frontlinedefenders.org/en/case/case-history-xu-zhiyong', tier: 2 },
  { name: 'China Change — Biography', url: 'https://chinachange.org/2024/11/10/an-introduction-to-dr-xu-zhiyong/', tier: 2 },
  { name: 'China Change — Court judgment in English', url: 'https://chinachange.org/2026/01/29/full-text-of-xu-zhiyongs-court-judgment/', tier: 2 },
  { name: 'Civil Rights and Livelihood Watch — December 2026 complaint (Chinese)', url: 'https://www.msguancha.com/a/lanmu4/2026/1224/26149.html', tier: 2 },
];

// ─── CATEGORY COLORS ───────────────────────────────────────────────
const CATEGORY_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  life: { bg: 'bg-[#111820]', text: 'text-slate-200', label: 'Personal' },
  activism: { bg: 'bg-emerald-900/60', text: 'text-emerald-200', label: 'Activism' },
  persecution: { bg: 'bg-red-900/60', text: 'text-red-200', label: 'Persecution' },
  international: { bg: 'bg-cyan-900/60', text: 'text-cyan-200', label: 'International' },
};

// ─── SUB-COMPONENTS ─────────────────────────────────────────────────


// ─── MAIN COMPONENT ────────────────────────────────────────────────

export default function XuZhiyongProfile() {
  const { now } = useClock();

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <GlobalDisclaimer />

      {/* Back link */}
      <Link to="/profiles" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Profiles
      </Link>

      {/* ─── HEADER ─────────────────────────────────────────── */}
      <div className="bg-[#0a0e14] border border-[#1c2a35] border-l-2 border-l-emerald-500 p-6">
        <div className="flex flex-col md:flex-row md:items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-emerald-900/60 border-2 border-emerald-600 flex items-center justify-center flex-shrink-0">
            <Scale className="w-10 h-10 text-emerald-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-1">
              <h1 className="text-2xl md:text-3xl font-bold text-white">{PROFILE.name}</h1>
              <span className="text-lg text-emerald-400">{PROFILE.chineseName}</span>
            </div>
            <p className="text-sm text-slate-400 mb-3">{PROFILE.occupation}</p>

            {/* Status badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-600 text-white">{PROFILE.status}</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-900/60 text-emerald-300 border border-emerald-700">
                NEW CITIZENS MOVEMENT FOUNDER
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#111820]/60 text-[#22d3ee] border border-[#1c2a35]">
                PRISONER OF CONSCIENCE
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
                <div className="text-emerald-400 font-bold text-lg">14</div>
                <div className="text-slate-400 text-xs">Years sentenced</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-emerald-400 font-bold text-lg">20+</div>
                <div className="text-slate-400 text-xs">Years of advocacy</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-emerald-400 font-bold text-lg">3+</div>
                <div className="text-slate-400 text-xs">Years pre-trial</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-emerald-400 font-bold text-lg">0</div>
                <div className="text-slate-400 text-xs">Acts of violence</div>
              </div>
            </div>

            <p className="text-xs text-slate-400 mt-3 italic">
              A Peking University PhD and legal scholar sentenced to 14 years for peacefully advocating government transparency and rule of law.
            </p>
          </div>
        </div>
      </div>

      {/* ─── CONTEXT ────────────────────────────────────────── */}
      <div className="bg-[#111820]/50 border border-[#1c2a35] p-5">
        <h3 className="text-sm font-semibold text-emerald-400 mb-3 flex items-center gap-2">
          <Newspaper className="w-4 h-4" /> The New Citizens Movement
        </h3>
        <p className="text-sm text-slate-300 mb-3">
          The New Citizens Movement called for government officials to publicly disclose their assets, for equal
          education access for children of migrant workers, and for greater government transparency — moderate
          reforms that are standard in democracies worldwide. The movement explicitly rejected violence and
          revolution, instead advocating civic participation and rule of law. For this, its founders received
          sentences of 12 to 14 years.
        </p>
      </div>


      {/* ─── TAB PANELS ─────────────────────────────────────── */}
      <div className="space-y-3">
        {/* TIMELINE */}
        <DisclosureSection title="Timeline" defaultOpen>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2"><Clock className="w-5 h-5 text-emerald-400" /> Timeline — {TIMELINE.length} Events</h2>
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

        {/* CHARGES & LEGAL STATUS */}
        <DisclosureSection title="Charges & Legal Status">
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><Scale className="w-5 h-5 text-emerald-400" /> Charges &amp; Legal Status</h2>

            <div className="bg-emerald-900/20 border border-emerald-700/50 p-4">
              <h3 className="text-sm font-semibold text-emerald-300 mb-2">Current Legal Situation</h3>
              <p className="text-sm text-slate-300">
                Xu Zhiyong is serving a 14-year prison sentence for &quot;subversion of state power.&quot; His
                co-defendant Ding Jiaxi received 12 years on the same charge. Both men were held in pre-trial
                detention for over three years before sentencing. An appeal court upheld
                both verdicts in November 2023. UN experts have called for Xu&#39;s immediate and unconditional
                release.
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
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-emerald-400" /> CCP Narrative Analysis</h2>
            <p className="text-sm text-slate-400">
              The CCP convicted Xu Zhiyong of &quot;subversion of state power&quot; for organizing peaceful civic
              activities. Each claim below is analyzed against independently verifiable facts.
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
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><Globe className="w-5 h-5 text-emerald-400" /> International Response</h2>

            {INTERNATIONAL_RESPONSES.map((r, i) => (
              <div key={i} className="bg-[#111820] border border-[#1c2a35] p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Flag className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-semibold text-white">{r.entity}</h3>
                </div>
                <p className="text-sm text-slate-300">{r.response}</p>
                {r.sourceUrl && (
                  <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 mt-2">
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
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><BookOpen className="w-5 h-5 text-emerald-400" /> Sources</h2>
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
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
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
