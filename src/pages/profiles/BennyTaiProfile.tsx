/**
 * BennyTaiProfile — Detailed profile of Benny Tai, legal scholar
 * and Occupy Central co-founder convicted under the National Security Law.
 *
 * @module BennyTaiProfile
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
// All dates verified against BBC, HKFP, Amnesty International, Human Rights Watch,
// AP, and Reuters. CCP narrative rebuttals sourced from independent media, not CCP state outlets.

const PROFILE = {
  name: 'Benny Tai',
  chineseName: '戴耀廷',
  birthDate: '1964',
  nationality: 'Chinese (Hong Kong permanent resident)',
  status: 'IMPRISONED',
  currentLocation: 'Prison, Hong Kong',
  sentence: '10 years for conspiracy to commit subversion (longest sentence in the HK47 case)',
  occupation: 'Law Professor (University of Hong Kong), Legal Scholar, Democracy Advocate',
};

const TIMELINE = [
  {
    date: '1964',
    year: '1964',
    title: 'Born in Hong Kong',
    detail: 'Born in Hong Kong in 1964.',
    category: 'life',
  },
  {
    date: '1991',
    year: '1991',
    title: 'Joined the University of Hong Kong Faculty of Law',
    detail: 'Joined the University of Hong Kong Faculty of Law as a lecturer, later becoming Associate Professor of Law. He would remain at HKU until his dismissal in 2020.',
    category: 'life',
  },
  {
    date: '2013-01',
    year: '2013',
    title: 'Proposed "Occupy Central with Love and Peace"',
    detail: 'Published an article in the Hong Kong Economic Journal proposing "Occupy Central with Love and Peace" — a civil disobedience campaign to pressure Beijing for genuine universal suffrage in Hong Kong\'s elections.',
    category: 'activism',
  },
  {
    date: '2014-09-28',
    year: '2014',
    title: 'Occupy Central / Umbrella Movement began',
    detail: 'Occupy Central/Umbrella Movement began. Benny Tai, along with Chan Kin-man and Rev. Chu Yiu-ming (the "Occupy Trio"), launched the formal occupation after students had already taken to the streets.',
    category: 'activism',
  },
  {
    date: '2019-04-09',
    year: '2019',
    title: 'Convicted with the "Occupy Nine" for public nuisance',
    detail: 'Convicted alongside the "Occupy Nine" for public nuisance offenses related to the 2014 Umbrella Movement. Sentenced on April 24 to 16 months in prison. Tai was released on bail that August, after about four months, to await an appeal. The appeal was dismissed on April 30, 2021.',
    category: 'persecution',
    sourceUrl: 'https://www.rfa.org/english/news/china/occupy-04242019121649.html',
  },
  {
    date: '2020-06-30',
    year: '2020',
    title: 'National Security Law imposed on Hong Kong',
    detail: 'The National Security Law was imposed on Hong Kong by Beijing, criminalizing secession, subversion, terrorism, and collusion with foreign forces — broadly defined to suppress democratic dissent.',
    category: 'persecution',
  },
  {
    date: '2020-07',
    year: '2020',
    title: 'Organized pro-democracy primary elections',
    detail: 'Organized and promoted unofficial "primary elections" for the pro-democracy camp to coordinate candidates for the September 2020 Legislative Council elections. Over 610,000 Hong Kongers voted in the primaries.',
    category: 'activism',
    sourceUrl: 'https://www.voanews.com/a/east-asia-pacific_over-600000-hong-kongers-vote-opposition-primary/6192717.html',
  },
  {
    date: '2020-07-28',
    year: '2020',
    title: 'Dismissed from the University of Hong Kong',
    detail: 'The university\'s governing council voted 18-2 to dismiss Tai over the Occupy conviction, overruling the Senate, which had found misconduct but not grounds for dismissal. Tai called it "the end of academic freedom in Hong Kong."',
    category: 'persecution',
    sourceUrl: 'https://www.scholarsatrisk.org/report/2020-07-28-university-of-hong-kong/',
  },
  {
    date: '2021-01-06',
    year: '2021',
    title: 'Arrested in mass dawn raid — the "Hong Kong 47"',
    detail: 'Arrested in a dawn raid along with more than 50 other pro-democracy figures over the primary elections. Released on bail the next day.',
    category: 'persecution',
    sourceUrl: 'https://www.nchrd.org/2025/12/benny-tai-yiu-ting-%E6%88%B4%E8%80%80%E5%BB%B7/',
  },
  {
    date: '2021-02-28',
    year: '2021',
    title: 'Charged with conspiracy to commit subversion',
    detail: 'Charged with 46 others and taken into custody. Tai has been held ever since.',
    category: 'persecution',
    sourceUrl: 'https://www.nchrd.org/2025/12/benny-tai-yiu-ting-%E6%88%B4%E8%80%80%E5%BB%B7/',
  },
  {
    date: '2022-05-24',
    year: '2022',
    title: 'Jailed for 10 months over 2016 election advertisements',
    detail: 'Sentenced to 10 months after pleading guilty to illegally incurring election expenses. Tai had placed six newspaper advertisements promoting a tactical voting plan for the 2016 Legislative Council election.',
    category: 'persecution',
    sourceUrl: 'https://rfa.org/english/news/china/hongkong-tai-05242022144806.html',
  },
  {
    date: '2022',
    year: '2022',
    title: 'Pleaded guilty in the Hong Kong 47 case',
    detail: 'Tai was one of 31 defendants who pleaded guilty. The other 16 went to trial before three judges chosen for national security cases, without a jury. In May 2024 the court convicted 14 of them and acquitted two.',
    category: 'persecution',
    sourceUrl: 'https://www.aljazeera.com/news/2024/11/19/hong-kong-jails-all-45-pro-democracy-activists-in-largest-security-case',
  },
  {
    date: '2024-11-19',
    year: '2024',
    title: 'Sentenced to 10 years — longest sentence in the HK47 case',
    detail: 'Sentenced to 10 years imprisonment — the longest sentence in the Hong Kong 47 case. The court treated Tai as a "principal offender" and reduced a 15-year starting point by a third for the guilty plea. Tai was not among the 12 defendants whose appeals were rejected in February 2026.',
    category: 'persecution',
    sourceUrl: 'https://www.hrw.org/news/2024/11/20/hong-kong-45-democracy-advocates-harshly-sentenced',
  },
];

const CHARGES = [
  {
    charge: 'Conspiracy to commit subversion',
    law: 'National Security Law (Article 22)',
    filed: 'February 28, 2021',
    verdict: 'GUILTY — pleaded guilty in 2022',
    sentence: '10 years imprisonment (sentenced November 19, 2024)',
    detail: 'Pleaded guilty over the unofficial primary elections in July 2020 in which over 610,000 Hong Kongers participated. The prosecution argued that the primaries were part of a plan to win a legislative majority and block the government\'s budget, which would force the Chief Executive to resign — an outcome explicitly provided for in Hong Kong\'s Basic Law. The court ruled that using legal mechanisms to challenge the government constituted "subversion."',
  },
  {
    charge: 'Illegal election expenses (2016 Legislative Council election)',
    law: 'Elections (Corrupt and Illegal Conduct) Ordinance',
    filed: '2021',
    verdict: 'GUILTY — pleaded guilty in 2022',
    sentence: '10 months imprisonment (sentenced May 24, 2022)',
    detail: 'Six newspaper advertisements promoting a tactical voting plan, costing about HK$253,000. Only candidates and their agents may spend money on an election campaign.',
  },
  {
    charge: 'Public nuisance (Occupy Central, 2014)',
    law: 'Common Law — Public Nuisance',
    filed: '2017',
    verdict: 'GUILTY — April 9, 2019',
    sentence: '16 months imprisonment',
    detail: 'Convicted as one of the "Occupy Nine" for organizing the 2014 Occupy Central/Umbrella Movement. This earlier conviction established the pattern of criminalizing peaceful democratic advocacy in Hong Kong.',
  },
];

const CCP_NARRATIVES = [
  {
    claim: '"The primary elections were an illegal conspiracy to subvert the government"',
    reality: 'Primary elections are a standard democratic practice worldwide. Over 610,000 Hong Kongers voluntarily participated. The prosecution\'s theory — that winning elections and using legislative powers constitutes "subversion" — criminalizes the very essence of democratic opposition. The Basic Law itself provides for the legislature to block budgets and for the Chief Executive to resign if unable to govern. Using legal provisions is not subversion.',
    sourceUrl: 'https://www.bbc.com/news/articles/cx2l4eynl4zo',
  },
  {
    claim: '"Benny Tai masterminded a plot to paralyze the Hong Kong government"',
    reality: 'Benny Tai organized primary elections to coordinate candidates — a perfectly legal activity in any democracy. His writings explicitly advocated non-violent, legal methods of democratic resistance. His academic work focused on constitutional law and human rights. The 10-year sentence for organizing an election demonstrates that the NSL is used to criminalize democratic participation, not genuine threats to security.',
    sourceUrl: 'https://www.aljazeera.com/news/2024/11/19/hong-kong-jails-all-45-pro-democracy-activists-in-largest-security-case',
  },
  {
    claim: '"The National Security Law targets only a small number of criminals, not ordinary citizens"',
    reality: 'The Hong Kong 47 case alone prosecuted 47 people — including law professors, social workers, journalists, union leaders, and former legislators. Since the NSL\'s imposition, the authorities have forced independent media, labor unions, and political parties to close. The case of an internationally respected law professor receiving 10 years for organizing a primary election demonstrates the law\'s sweeping scope.',
    sourceUrl: 'https://www.hrw.org/news/2024/11/20/hong-kong-45-democracy-advocates-harshly-sentenced',
  },
];

const INTERNATIONAL_RESPONSES = [
  {
    entity: 'United Kingdom',
    response: 'Foreign Office minister Catherine West said those sentenced "were exercising their right to freedom of speech, of assembly and of political participation."',
    sourceUrl: 'https://rfa.org/english/china/2024/11/19/china-hong-kong-45-democrats-sentences-reaction/',
  },
  {
    entity: 'United States',
    response: 'The State Department called for the 45 to be released "immediately and unconditionally" and said it was taking steps toward new visa restrictions on Hong Kong officials.',
    sourceUrl: 'https://rfa.org/english/china/2024/11/19/china-hong-kong-45-democrats-sentences-reaction/',
  },
  {
    entity: 'Australia',
    response: 'Foreign Minister Penny Wong said Australia was "gravely concerned" by the sentences and called for the National Security Law to be repealed.',
    sourceUrl: 'https://rfa.org/english/china/2024/11/19/china-hong-kong-45-democrats-sentences-reaction/',
  },
  {
    entity: 'European Union',
    response: 'Called the sentences "another unprecedented blow against fundamental freedoms, democratic participation and pluralism in Hong Kong."',
    sourceUrl: 'https://www.eeas.europa.eu/eeas/hong-kong-statement-spokesperson-sentencing-%E2%80%9Chong-kong-47%E2%80%9D-case_en',
  },
  {
    entity: 'United Nations',
    response: 'High Commissioner for Human Rights Volker Türk called for "an urgent review" of the convictions.',
    sourceUrl: 'https://rfa.org/english/china/2024/11/19/china-hong-kong-45-democrats-sentences-reaction/',
  },
  {
    entity: 'Human Rights Watch',
    response: '"It\'s now a crime carrying up to 10 years in prison to try and run in and win an election in Hong Kong," said Maya Wang, associate China director.',
    sourceUrl: 'https://www.hrw.org/news/2024/11/20/hong-kong-45-democracy-advocates-harshly-sentenced',
  },
  {
    entity: 'Amnesty International',
    response: '"No one convicted in this politically motivated case should be spending a day in jail," said China Director Sarah Brooks.',
    sourceUrl: 'https://www.amnesty.org/en/latest/news/2024/11/hong-kong-mass-sentencing-of-opposition-figures-highlights-dire-state-of-justice-system/',
  },
];

const SOURCES = [
  { name: 'BBC — Sentencing', url: 'https://www.bbc.com/news/articles/cx2l4eynl4zo', tier: 1 },
  { name: 'Al Jazeera — Sentencing', url: 'https://www.aljazeera.com/news/2024/11/19/hong-kong-jails-all-45-pro-democracy-activists-in-largest-security-case', tier: 2 },
  { name: 'Human Rights Watch', url: 'https://www.hrw.org/news/2024/11/20/hong-kong-45-democracy-advocates-harshly-sentenced', tier: 1 },
  { name: 'Amnesty International', url: 'https://www.amnesty.org/en/latest/news/2024/11/hong-kong-mass-sentencing-of-opposition-figures-highlights-dire-state-of-justice-system/', tier: 1 },
  { name: 'Chinese Human Rights Defenders — Case page', url: 'https://www.nchrd.org/2025/12/benny-tai-yiu-ting-%E6%88%B4%E8%80%80%E5%BB%B7/', tier: 2 },
  { name: 'Scholars at Risk — HKU dismissal', url: 'https://www.scholarsatrisk.org/report/2020-07-28-university-of-hong-kong/', tier: 2 },
  { name: 'Reuters via RNZ — February 2026 appeals', url: 'https://www.rnz.co.nz/news/world/587701/hong-kong-appeals-court-upholds-jailing-of-12-activists-in-hong-kong-47-subversion-case', tier: 1 },
  { name: 'Radio Free Asia — 2022 election expenses sentence', url: 'https://rfa.org/english/news/china/hongkong-tai-05242022144806.html', tier: 2 },
  { name: 'Voice of America — Primary turnout', url: 'https://www.voanews.com/a/east-asia-pacific_over-600000-hong-kongers-vote-opposition-primary/6192717.html', tier: 2 },
];

// ─── CATEGORY COLORS ───────────────────────────────────────────────
const CATEGORY_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  life: { bg: 'bg-[#111820]', text: 'text-slate-200', label: 'Personal' },
  activism: { bg: 'bg-[#111820]/60', text: 'text-[#22d3ee]', label: 'Activism' },
  persecution: { bg: 'bg-red-900/60', text: 'text-red-200', label: 'Persecution' },
  international: { bg: 'bg-emerald-900/60', text: 'text-emerald-200', label: 'International' },
};

// ─── SUB-COMPONENTS ─────────────────────────────────────────────────


// ─── MAIN COMPONENT ────────────────────────────────────────────────

export default function BennyTaiProfile() {
  const { now } = useClock();

  const daysDetained = Math.floor((now.getTime() - new Date('2021-02-28').getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <GlobalDisclaimer />

      {/* Back link */}
      <Link to="/profiles" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Profiles
      </Link>

      {/* ─── HEADER ─────────────────────────────────────────── */}
      <div className="bg-[#0a0e14] border border-[#1c2a35] border-l-2 border-l-red-500 p-6">
        <div className="flex flex-col md:flex-row md:items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-red-900/60 border-2 border-red-600 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-10 h-10 text-red-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-1">
              <h1 className="text-2xl md:text-3xl font-bold text-white">{PROFILE.name}</h1>
              <span className="text-lg text-red-400">{PROFILE.chineseName}</span>
            </div>
            <p className="text-sm text-slate-400 mb-3">{PROFILE.occupation}</p>

            {/* Status badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-600 text-white animate-pulse">{PROFILE.status}</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-900/60 text-orange-300 border border-orange-700">
                HK47 — LONGEST SENTENCE
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#111820] text-slate-300 border border-[#1c2a35]">
                DISMISSED FROM HKU IN 2020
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
                <div className="text-red-400 font-bold text-lg">{daysDetained.toLocaleString()}+</div>
                <div className="text-slate-400 text-xs">Days detained</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-red-400 font-bold text-lg">610,000+</div>
                <div className="text-slate-400 text-xs">Primary election voters</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-red-400 font-bold text-lg">47</div>
                <div className="text-slate-400 text-xs">Defendants in HK47</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-red-400 font-bold text-lg">29</div>
                <div className="text-slate-400 text-xs">Years at HKU</div>
              </div>
            </div>

            <p className="text-xs text-slate-400 mt-3 italic">
              Received the longest sentence in the Hong Kong 47 case — 10 years for organizing a primary election.
            </p>
          </div>
        </div>
      </div>

      {/* ─── THE HONG KONG 47 CASE CONTEXT ────────────────────── */}
      <div className="bg-[#111820]/50 border border-[#1c2a35] p-5">
        <h3 className="text-sm font-semibold text-red-400 mb-3 flex items-center gap-2">
          <Newspaper className="w-4 h-4" /> The Hong Kong 47 Case
        </h3>
        <p className="text-sm text-slate-300 mb-3">
          The Hong Kong 47 is the largest national security prosecution in Hong Kong&#39;s history. In January 2021,
          police arrested more than 50 pro-democracy figures — including legislators, academics, social workers, and
          activists. The next month 47 of them were charged for organizing or participating in unofficial primary elections held in July 2020. Over 610,000 Hong Kongers
          voted in those primaries. The prosecution argued that coordinating candidates to win a legislative majority
          and potentially block the government&#39;s budget constituted &quot;conspiracy to commit subversion&quot; — despite
          these mechanisms being explicitly provided for in Hong Kong&#39;s Basic Law.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          <div className="bg-[#0a0e14]/50 rounded p-2">
            <span className="text-red-400 font-semibold">Benny Tai</span> — 10 years (longest sentence). Identified as &quot;organizer.&quot; <span className="text-red-300">Imprisoned.</span>
          </div>
          <div className="bg-[#0a0e14]/50 rounded p-2">
            <span className="text-slate-300 font-semibold">47 defendants total</span> — 45 convicted (31 pleaded guilty, 14 found guilty at trial). 2 acquitted.
          </div>
          <div className="bg-[#0a0e14]/50 rounded p-2">
            <span className="text-slate-300 font-semibold">No jury trial</span> — Tried before three NSL-designated judges at West Kowloon Magistrates&#39; Court.
          </div>
          <div className="bg-[#0a0e14]/50 rounded p-2">
            <span className="text-slate-300 font-semibold">Sentences ranged</span> — from 4 years 2 months to 10 years. Many held in pre-trial detention for over 3 years.
          </div>
        </div>
      </div>


      {/* ─── TAB PANELS ─────────────────────────────────────── */}
      <div className="space-y-3">
        {/* TIMELINE */}
        <DisclosureSection title="Timeline" defaultOpen>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2"><Clock className="w-5 h-5 text-red-400" /> Timeline — {TIMELINE.length} Events</h2>
            </div>
            {/* Category legend */}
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

        {/* CHARGES & VERDICT */}
        <DisclosureSection title="Charges & Verdict">
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><Scale className="w-5 h-5 text-red-400" /> Charges & Verdict</h2>

            <div className="bg-red-900/20 border border-red-700/50 p-4">
              <h3 className="text-sm font-semibold text-red-300 mb-2">Current Legal Situation</h3>
              <p className="text-sm text-slate-300">
                Benny Tai is serving a 10-year sentence — the longest in the Hong Kong 47 case. The court
                identified him as the &quot;organizer&quot; and principal architect of the 2020 pro-democracy primary
                elections, in which over 610,000 people took part. Tai pleaded guilty in 2022, has been in custody
                since February 28, 2021, and was not among the defendants who appealed.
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
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-red-400" /> CCP Narrative Analysis</h2>
            <p className="text-sm text-slate-400">
              The prosecution of Benny Tai represents the criminalization of democratic participation itself.
              Each CCP claim below is analyzed against independently verifiable facts. Zero CCP state media are cited as evidence.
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
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><Globe className="w-5 h-5 text-red-400" /> International Response</h2>

            {INTERNATIONAL_RESPONSES.map((r, i) => (
              <div key={i} className="bg-[#111820] border border-[#1c2a35] p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Flag className="w-4 h-4 text-red-400" />
                  <h3 className="text-sm font-semibold text-white">{r.entity}</h3>
                </div>
                <p className="text-sm text-slate-300">{r.response}</p>
                {r.sourceUrl && (
                  <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-300 mt-2">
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
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><BookOpen className="w-5 h-5 text-red-400" /> Sources</h2>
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
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-red-400 transition-colors" />
                </a>
              ))}
            </div>
            <div className="bg-red-900/20 border border-red-700/30 p-4 mt-4">
              <h3 className="text-sm font-semibold text-red-300 mb-1">Excluded Sources</h3>
              <p className="text-sm text-slate-400">
                Xinhua, People&#39;s Daily, CGTN, Global Times, China Daily, and all CCP-controlled media were deliberately excluded
                as sources. CCP state media coverage of the Hong Kong 47 case is referenced only as evidence of political framing, not as credible reporting.
              </p>
            </div>
          </div>
        </DisclosureSection>
      </div>
    </div>
  );
}
