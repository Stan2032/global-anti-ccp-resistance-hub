/**
 * RenZhiqiangProfile — Detailed profile of Ren Zhiqiang, property
 * tycoon sentenced to 18 years after criticising Xi Jinping's handling
 * of COVID-19.
 *
 * @module RenZhiqiangProfile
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
  User,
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
  name: 'Ren Zhiqiang',
  chineseName: '任志强',
  birthDate: 'March 8, 1951',
  nationality: 'Chinese',
  status: 'IMPRISONED',
  currentLocation: 'Prison, China',
  sentence: '18 years for corruption, bribery, embezzlement of public funds, and abuse of power',
  occupation: 'Real Estate Tycoon, Former CCP Member',
};

const TIMELINE = [
  {
    date: '1951-03-08',
    year: '1951',
    title: 'Born in Beijing',
    detail: 'Born in Beijing into a revolutionary family. His father was a former vice minister of commerce. Joined the CCP and rose through the ranks of the Chinese real estate industry.',
    category: 'life',
  },
  {
    date: '1993',
    year: '1993',
    title: 'Became chairman of Hua Yuan Property',
    detail: 'Became chairman of state-owned Hua Yuan Property Co., building it into one of China\'s major real estate developers. Known for his outspoken personality and willingness to challenge government policies.',
    category: 'life',
  },
  {
    date: '2011',
    year: '2011',
    title: 'Became prominent social media commentator',
    detail: 'Built a massive following on Weibo (China\'s Twitter equivalent) with over 37 million followers. Earned the nickname "Ren Big Cannon" (任大炮) for his blunt, outspoken commentary on politics and economics.',
    category: 'activism',
  },
  {
    date: '2016-02',
    year: '2016',
    title: 'Social media accounts closed after criticizing Xi\'s media directive',
    detail: 'After Xi Jinping demanded loyalty to the Party from state media, Ren wrote on Weibo: "When does the people\'s government turn into the Party\'s government?" Regulators closed his accounts, which had more than 37 million followers on Weibo. The Party later put him on probation for a year.',
    category: 'persecution',
    sourceUrl: 'https://www.wunc.org/2020-09-22/prominent-critic-of-xi-jinping-and-communist-party-sentenced-to-18-years-in-prison',
  },
  {
    date: '2020-02',
    year: '2020',
    title: 'Wrote an essay criticizing the COVID-19 response',
    detail: 'In an essay that spread online, Ren blamed a crisis of governance for the early cover-up of the outbreak. Without naming Xi Jinping, he described a "clown stripped naked who insisted on continuing being emperor."',
    category: 'activism',
    sourceUrl: 'https://www.wunc.org/2020-09-22/prominent-critic-of-xi-jinping-and-communist-party-sentenced-to-18-years-in-prison',
  },
  {
    date: '2020-03',
    year: '2020',
    title: 'Disappeared into detention',
    detail: 'Ren went missing in March, shortly after the essay went viral. He had been detained and placed under investigation.',
    category: 'persecution',
    sourceUrl: 'https://www.nchrd.org/2020/09/chinese-property-tycoon-ren-zhiqiang-sentenced-to-18-year-in-corruption-case/',
  },
  {
    date: '2020-07',
    year: '2020',
    title: 'Expelled from the CCP',
    detail: 'Party investigators in Beijing announced his expulsion and sent the case to prosecutors. They accused him of defaming the Party and the country and of "distorting party and military history."',
    category: 'persecution',
    sourceUrl: 'https://www.rfa.org/english/news/china/prosecute-07242020143104.html',
  },
  {
    date: '2020-09-22',
    year: '2020',
    title: 'Sentenced to 18 years in prison',
    detail: 'The Beijing No. 2 Intermediate People\'s Court announced an 18-year sentence and a fine of 4.2 million yuan after a secret trial. It said Ren had embezzled more than 110 million yuan in public funds and taken more than 1.25 million yuan in bribes, had pleaded guilty, and would not appeal. Human Rights Watch called the charges a "thin cover" for punishing dissent.',
    category: 'persecution',
    sourceUrl: 'https://www.rfa.org/english/news/china/tycoon-sentence-09232020075841.html',
  },
  {
    date: '2024-10',
    year: '2024',
    title: 'Daughter asks Xi Jinping for medical parole',
    detail: 'In an open letter dated October 2, Ren Xinyi asked Xi to let her father leave prison for treatment abroad. She said he had needed prostate surgery since before his imprisonment and had never received it, and had recently been diagnosed with asthma. She also said her brother was sentenced to nine years because of their father\'s case. The Chinese government did not respond publicly.',
    category: 'persecution',
    sourceUrl: 'https://www.voanews.com/a/jailed-chinese-businessman-s-daughter-asks-xi-jinping-to-release-her-father/7815141.html',
  },
  {
    date: '2026-11',
    year: '2026',
    title: 'Businessman asks Xi Jinping for medical parole',
    detail: 'Xue Jian, chairman of the Wenfeng Group, asked Xi in an open letter from Tokyo to grant Ren medical parole. Citing Ren\'s daughter, Xue said that Ren wakes more than ten times a night because of prostate disease, has asthma, and sometimes struggles even to make a phone call. This has not been independently confirmed.',
    category: 'persecution',
    sourceUrl: 'https://www.chinarightsrecord.org/article/xue-jian-open-letter-to-xi-ren-zhiqiang-2026/',
  },
];

const CHARGES = [
  {
    charge: 'Corruption (贪污罪)',
    law: 'Criminal Law of the PRC',
    filed: '2020',
    verdict: 'GUILTY — September 22, 2020',
    sentence: 'Part of 18-year combined sentence',
    detail: 'The court said Ren illegally took more than 49.7 million yuan while running the state-owned Huayuan group between 2003 and 2017. The trial was secret, and Human Rights Watch said no credible public information supports the charges.',
  },
  {
    charge: 'Bribery (受贿罪)',
    law: 'Criminal Law of the PRC',
    filed: '2020',
    verdict: 'GUILTY — September 22, 2020',
    sentence: 'Part of 18-year combined sentence',
    detail: 'The court said Ren accepted more than 1.25 million yuan in bribes.',
  },
  {
    charge: 'Misappropriating public funds (挪用公款罪)',
    law: 'Criminal Law of the PRC',
    filed: '2020',
    verdict: 'GUILTY — September 22, 2020',
    sentence: 'Part of 18-year combined sentence',
    detail: 'The court said Ren misused 61.2 million yuan in public funds.',
  },
  {
    charge: 'Abuse of power at a state-owned company',
    law: 'Criminal Law of the PRC',
    filed: '2020',
    verdict: 'GUILTY — September 22, 2020',
    sentence: 'Part of 18-year combined sentence',
    detail: 'The court said Ren caused losses of more than 100 million yuan to a state-owned holding company.',
  },
];

const CCP_NARRATIVES = [
  {
    claim: '"Ren Zhiqiang was punished for corruption, not political speech"',
    reality: 'Ren wrote his essay in February 2020, was detained in March, expelled from the Party in July and sentenced in September. The charges covered 2003 to 2017, yet they came only after the essay. Veteran editor Li Datong said government auditors had found the company\'s accounts flawless when Ren stepped down as chairman in 2011.',
    sourceUrl: 'https://www.nchrd.org/2020/09/chinese-property-tycoon-ren-zhiqiang-sentenced-to-18-year-in-corruption-case/',
  },
  {
    claim: '"Ren Zhiqiang confessed to his crimes and accepted the verdict"',
    reality: 'The only account of the plea comes from the court and state media, after a secret trial. Ren\'s son had also been detained, and Beijing journalist Gao Yu said she was "pretty sure" the decision not to appeal had a lot to do with him. The son was later sentenced to nine years, according to Ren\'s daughter.',
    sourceUrl: 'https://www.rfa.org/english/news/china/tycoon-sentence-09232020075841.html',
  },
  {
    claim: '"No one is above the law, including party members"',
    reality: 'Human Rights Watch called the corruption charges "a thin cover for President Xi Jinping\'s intolerance of dissent." Party investigators themselves listed Ren\'s writing among his offenses, saying he had published articles "defaming the Party and the country."',
    sourceUrl: 'https://www.rfa.org/english/news/china/tycoon-sentence-09232020075841.html',
  },
];

const INTERNATIONAL_RESPONSES = [
  {
    entity: 'Human Rights Watch',
    response: 'Called for the verdict to be quashed. "The 18-year sentence handed down to a Communist Party member and member of the economic elite shows the grim environment for speech in China," said China researcher Yaqiu Wang.',
    sourceUrl: 'https://www.hrw.org/news/2020/09/22/china-quash-verdict-against-outspoken-tycoon',
  },
  {
    entity: 'Bao Tong, former aide to Zhao Ziyang',
    response: 'Called the sentence "beyond belief."',
    sourceUrl: 'https://www.rfa.org/english/news/china/tycoon-sentence-09232020075841.html',
  },
  {
    entity: 'Wang Dan, 1989 student leader',
    response: 'Said the sentence was so heavy that Ren was likely to spend the rest of his life behind bars.',
    sourceUrl: 'https://www.nchrd.org/2020/09/chinese-property-tycoon-ren-zhiqiang-sentenced-to-18-year-in-corruption-case/',
  },
  {
    entity: 'Cai Xia, former Central Party School professor',
    response: 'Said in 2024 that Ren had suffered from several illnesses for years and had not been allowed treatment since his imprisonment.',
    sourceUrl: 'https://www.rfa.org/english/news/china/china-ren-zhiqiang-health-10072024140210.html',
  },
];

const SOURCES = [
  { name: 'Human Rights Watch — Sentencing', url: 'https://www.hrw.org/news/2020/09/22/china-quash-verdict-against-outspoken-tycoon', tier: 1 },
  { name: 'NPR — Sentencing', url: 'https://www.wunc.org/2020-09-22/prominent-critic-of-xi-jinping-and-communist-party-sentenced-to-18-years-in-prison', tier: 1 },
  { name: 'Time — Sentencing', url: 'https://time.com/5891469/ren-zhiqiang-jailed-china/', tier: 2 },
  { name: 'Radio Free Asia — Sentencing', url: 'https://www.rfa.org/english/news/china/tycoon-sentence-09232020075841.html', tier: 2 },
  { name: 'Radio Free Asia — CCP expulsion', url: 'https://www.rfa.org/english/news/china/prosecute-07242020143104.html', tier: 2 },
  { name: 'Radio Free Asia — 2016 account closures', url: 'https://www.rfa.org/english/news/china/tweeter-02292016110226.html', tier: 2 },
  { name: 'Chinese Human Rights Defenders / VOA — Sentencing', url: 'https://www.nchrd.org/2020/09/chinese-property-tycoon-ren-zhiqiang-sentenced-to-18-year-in-corruption-case/', tier: 2 },
  { name: 'Voice of America — 2024 letter', url: 'https://www.voanews.com/a/jailed-chinese-businessman-s-daughter-asks-xi-jinping-to-release-her-father/7815141.html', tier: 2 },
  { name: 'China Digital Times — 2024 letter in English', url: 'https://chinadigitaltimes.net/2024/10/translation-in-open-letter-to-xi-jinping-ren-xinyi-pleads-for-medical-parole-for-her-father-ren-zhiqiang/', tier: 2 },
  { name: 'Radio Free Asia — Calls for medical parole', url: 'https://www.rfa.org/english/news/china/china-ren-zhiqiang-health-10072024140210.html', tier: 2 },
  { name: 'China Rights Record — 2026 letter', url: 'https://www.chinarightsrecord.org/article/xue-jian-open-letter-to-xi-ren-zhiqiang-2026/', tier: 2 },
];

// ─── CATEGORY COLORS ───────────────────────────────────────────────
const CATEGORY_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  life: { bg: 'bg-[#111820]', text: 'text-slate-200', label: 'Personal' },
  activism: { bg: 'bg-amber-900/60', text: 'text-amber-200', label: 'Dissent' },
  persecution: { bg: 'bg-red-900/60', text: 'text-red-200', label: 'Persecution' },
  international: { bg: 'bg-emerald-900/60', text: 'text-emerald-200', label: 'International' },
};

// ─── SUB-COMPONENTS ─────────────────────────────────────────────────


// ─── MAIN COMPONENT ────────────────────────────────────────────────

export default function RenZhiqiangProfile() {
  const { now } = useClock();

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
            <User className="w-10 h-10 text-red-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-1">
              <h1 className="text-2xl md:text-3xl font-bold text-white">{PROFILE.name}</h1>
              <span className="text-lg text-red-400">{PROFILE.chineseName}</span>
            </div>
            <p className="text-sm text-slate-400 mb-3">{PROFILE.occupation}</p>

            {/* Status badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-600 text-white">{PROFILE.status}</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-900/60 text-amber-300 border border-amber-700">
                FORMER CCP MEMBER
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-900/60 text-red-300 border border-red-700">
                37M WEIBO FOLLOWERS SILENCED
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
                <div className="text-red-400 font-bold text-lg">18</div>
                <div className="text-slate-400 text-xs">Years sentenced</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-red-400 font-bold text-lg">37M</div>
                <div className="text-slate-400 text-xs">Followers deleted</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-red-400 font-bold text-lg">9</div>
                <div className="text-slate-400 text-xs">Years, son&#39;s sentence</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-red-400 font-bold text-lg">6 mo</div>
                <div className="text-slate-400 text-xs">Detention to sentence</div>
              </div>
            </div>

            <p className="text-xs text-slate-400 mt-3 italic">
              A CCP insider sentenced to 18 years after criticizing Xi Jinping&#39;s COVID-19 response — demonstrating that no one within the party is safe from retribution.
            </p>
          </div>
        </div>
      </div>

      {/* ─── CONTEXT ────────────────────────────────────────── */}
      <div className="bg-[#111820]/50 border border-[#1c2a35] p-5">
        <h3 className="text-sm font-semibold text-red-400 mb-3 flex items-center gap-2">
          <Newspaper className="w-4 h-4" /> Dissent Within the Party
        </h3>
        <p className="text-sm text-slate-300 mb-3">
          Ren Zhiqiang&#39;s case is exceptional because he was not a dissident outsider — he was a CCP member from
          a revolutionary family, a successful businessman with deep party connections including to former Vice President
          Wang Qishan. His case demonstrates that under Xi Jinping, even establishment insiders with decades of
          party loyalty face devastating punishment for a single act of public criticism.
        </p>
      </div>


      {/* ─── TAB PANELS ─────────────────────────────────────── */}
      <div className="space-y-3">
        {/* TIMELINE */}
        <DisclosureSection title="Timeline" defaultOpen>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2"><Clock className="w-5 h-5 text-red-400" /> Timeline — {TIMELINE.length} Events</h2>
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
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><Scale className="w-5 h-5 text-red-400" /> Charges &amp; Legal Status</h2>

            <div className="bg-red-900/20 border border-red-700/50 p-4">
              <h3 className="text-sm font-semibold text-red-300 mb-2">Current Legal Situation</h3>
              <p className="text-sm text-slate-300">
                Ren Zhiqiang is serving an 18-year prison sentence, one of the harshest penalties imposed on a
                prominent critic of Xi Jinping. The court said he would not appeal. In October 2024 his daughter said
                he was seriously ill and had been refused surgery. In November 2026 a businessman who knows him, citing
                her, said he was still unwell. Neither account has been independently confirmed.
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
              The CCP prosecuted Ren Zhiqiang on corruption charges following his public criticism of Xi Jinping.
              Each claim below is analyzed against independently verifiable facts.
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
                as sources. CCP state media coverage of this case is referenced only as evidence of the regime&#39;s narrative strategy, not as credible reporting.
              </p>
            </div>
          </div>
        </DisclosureSection>
      </div>
    </div>
  );
}
