/**
 * IlhamTohtiProfile — Detailed profile of Ilham Tohti, Uyghur economist
 * serving a life sentence for "separatism". Sakharov Prize laureate.
 *
 * @module IlhamTohtiProfile
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { calculateAge, daysSince } from '../../utils/dateUtils';
import { useClock } from '../../utils/ssr';
import GlobalDisclaimer from '../../components/ui/GlobalDisclaimer';
import { DisclosureSection } from '../../components/DisclosureSection';
import { ProfileTimeline } from '../../components/ProfileTimeline';
import {
  MapPin,
  Scale,
  AlertTriangle,
  ExternalLink,
  ChevronDown,
  Globe,
  FileText,
  Clock,
  ArrowLeft,
  Shield,
  Award,
  Heart,
  GraduationCap,
} from 'lucide-react';

// ─── DATA ──────────────────────────────────────────────────────────
// All dates verified against HRW, PEN International, Front Line Defenders,
// European Parliament, USCIRF, Scholars at Risk, Amnesty International.
// See _agents/thoughts/SESSION_44_ILHAM_TOHTI_PROFILE.md for verification methodology.
// CCP narrative rebuttals sourced from independent media, not CCP state outlets.

const PROFILE = {
  name: 'Ilham Tohti',
  chineseName: '伊力哈木·土赫提',
  birthDate: 'October 25, 1969',
  nationality: 'Chinese (Uyghur)',
  status: 'IMPRISONED',
  currentLocation: 'Urumqi No. 1 Prison, Xinjiang (reported)',
  sentence: 'Life imprisonment',
  occupation: 'Economist, Professor at Minzu University of China',
};

const TIMELINE = [
  {
    date: '1969-10-25',
    year: '1969',
    title: 'Born in Artush, Xinjiang',
    detail: 'Born into a Uyghur family in Artush (Atush), Xinjiang. His father died when he was two, and his mother raised four children while working several jobs.',
    category: 'life',
    source: 'https://www.aljazeera.com/news/2019/12/18/jailed-uighur-economist-ilham-tohti-receives-sakharov-prize',
  },
  {
    date: '1985',
    year: '1985',
    title: 'Began university studies',
    detail: 'Began university in northern China at 15, and later completed a master\'s degree at Minzu University of China (Central University for Nationalities) in Beijing.',
    category: 'academic',
    source: 'https://www.aljazeera.com/news/2019/12/18/jailed-uighur-economist-ilham-tohti-receives-sakharov-prize',
  },
  {
    date: '1994',
    year: '1994',
    title: 'Began teaching at Minzu University',
    detail: 'Joined the faculty of Minzu University of China in Beijing as an economics professor. Over the next two decades, he became one of the most prominent Uyghur intellectuals in China, teaching students about economics, inter-ethnic relations, and the social development of Xinjiang.',
    category: 'academic',
    source: 'https://www.scholarsatrisk.org/2026/01/twelve-years-since-arrest-sar-calls-for-release-of-professor-ilham-tohti/',
  },
  {
    date: '2006',
    year: '2006',
    title: 'Founded Uighurbiz.net',
    detail: 'Created Uighurbiz.net (Uyghur Online), a bilingual Chinese-Uyghur website promoting dialogue between Han Chinese and Uyghurs. The site published articles about Uyghur economic marginalization, cultural erosion, and discrimination — always advocating for dialogue and reform within the Chinese constitutional framework, never independence.',
    category: 'advocacy',
    source: 'https://www.hrw.org/news/2024/09/23/china-free-uyghur-economist-ilham-tohti-life-sentence',
  },
  {
    date: '2008',
    year: '2008',
    title: 'Uighurbiz.net shut down by authorities',
    detail: 'Chinese authorities shut down the website. It returned, but was closed again several times and was finally forced offline around the time of his arrest in 2014.',
    category: 'legal',
    source: 'https://www.hrw.org/news/2024/09/23/china-free-uyghur-economist-ilham-tohti-life-sentence',
  },
  {
    date: '2009-07',
    year: '2009',
    title: 'Detained after Ürümqi riots',
    detail: 'After the July 2009 Ürümqi unrest, Tohti posted information about Uyghurs who had been arrested, killed, or disappeared. He was taken into custody for several weeks. In the following years he was periodically put under house arrest.',
    category: 'legal',
    source: 'https://www.martinennalsaward.org/hrd/ilham-tohti/',
  },
  {
    date: '2013-02-02',
    year: '2013',
    title: 'Stopped at the airport, fellowship blocked',
    detail: 'Security officials at Beijing Capital Airport stopped Tohti from flying to the United States, where he was due to spend a year at Indiana University. His daughter Jewher left without him. They have not met in person since.',
    category: 'legal',
    source: 'https://www.frontlinedefenders.org/en/case/ilham-tohti-sentenced-life-imprisonment',
  },
  {
    date: '2013-11',
    year: '2013',
    title: 'Surveillance and house arrest',
    detail: 'Tohti lived under regular surveillance, questioning, and periods of house arrest in Beijing. He publicly questioned the official account of an October 2013 attack in Tiananmen Square that was blamed on Uyghurs.',
    category: 'legal',
    source: 'https://www.frontlinedefenders.org/en/case/ilham-tohti-sentenced-life-imprisonment',
  },
  {
    date: '2014-01-15',
    year: '2014',
    title: 'Arrested in Beijing',
    detail: 'Police raided his home at dawn, taking Tohti away in front of his wife and young children. He was transported to Urumqi, over 2,500 km away, and held incommunicado for months. Authorities denied his family access and refused to confirm his location. Seven of his students were also arrested.',
    category: 'legal',
    source: 'https://www.hrw.org/news/2024/09/23/china-free-uyghur-economist-ilham-tohti-life-sentence',
  },
  {
    date: '2014-03',
    year: '2014',
    title: 'PEN/Barbara Goldsmith Freedom to Write Award',
    detail: 'PEN American Center gave Tohti its 2014 Freedom to Write Award while he was in detention awaiting trial.',
    category: 'recognition',
    source: 'https://rsf.org/en/news/china-rsf-demands-release-uyghur-citizen-journalist-2019-vaclav-havel-prize-laureate',
  },
  {
    date: '2014-07-30',
    year: '2014',
    title: 'Formally charged with "separatism"',
    detail: 'Charged with "splitting the state" (separatism) under Article 103 of China\'s Criminal Law — a charge that can carry the death penalty. The indictment cited his writings, teaching, and website as evidence of "separatist" activity, despite his consistent advocacy for autonomy within the Chinese system, not independence.',
    category: 'legal',
    source: 'https://www.frontlinedefenders.org/en/case/ilham-tohti-sentenced-life-imprisonment',
  },
  {
    date: '2014-09-17',
    year: '2014',
    title: 'Two-day trial begins',
    detail: 'Held at the Urumqi Intermediate People\'s Court on September 17 and 18. Diplomats, journalists, and the public were barred, and the court refused to call any defense witnesses. He had been denied a lawyer for more than five months and shackled for 20 days in detention.',
    category: 'legal',
    source: 'https://www.nchrd.org/2014/09/chrd-condemns-sentencing-of-uyghur-scholar-ilham-tohti/',
  },
  {
    date: '2014-09-23',
    year: '2014',
    title: 'Sentenced to LIFE IMPRISONMENT',
    detail: 'Found guilty of "separatism" and sentenced to life imprisonment, with all his possessions confiscated. The European Union called the sentence "completely unjustified". A higher court upheld it in November 2014.',
    category: 'legal',
    source: 'https://www.frontlinedefenders.org/en/case/ilham-tohti-sentenced-life-imprisonment',
  },
  {
    date: '2016-10-11',
    year: '2016',
    title: 'Martin Ennals Award',
    detail: 'Received the Martin Ennals Award for Human Rights Defenders, chosen by a jury of ten human rights organizations. The foundation\'s chair said that by "eliminating the moderate voice of Ilham Tohti the Chinese Government is in fact laying the groundwork for the very extremism it says it wants to prevent".',
    category: 'recognition',
    source: 'https://www.hrw.org/news/2016/10/11/ilham-tohti-2016-martin-ennals-award-laureate-human-rights-defenders',
  },
  {
    date: '2017',
    year: '2017',
    title: 'Family visits denied; mass internment begins',
    detail: 'His family\'s prison visits stopped in early 2017. Around this time, the mass internment of Uyghurs began in Xinjiang — the very crisis Tohti had tried to prevent through dialogue. An estimated 1-1.8 million Uyghurs were eventually detained in what China called "vocational training centers."',
    category: 'legal',
    source: 'https://www.hrw.org/news/2024/09/23/china-free-uyghur-economist-ilham-tohti-life-sentence',
  },
  {
    date: '2019-09-30',
    year: '2019',
    title: 'Václav Havel Human Rights Prize',
    detail: 'The Parliamentary Assembly of the Council of Europe awarded him the prize jointly with the Youth Initiative for Human Rights, a Balkan group. Enver Can of the Ilham Tohti Initiative accepted it for him.',
    category: 'recognition',
    source: 'https://rfa.org/english/news/uyghur/award-09302019133018.html',
  },
  {
    date: '2019-10-24',
    year: '2019',
    title: 'Sakharov Prize for Freedom of Thought',
    detail: 'The European Parliament awarded Tohti the Sakharov Prize, its top human rights award. His daughter Jewher Ilham accepted it in Strasbourg on December 18, 2019, and said the family had last received word about him in 2017.',
    category: 'recognition',
    source: 'https://www.eeas.europa.eu/delegations/china/sakharov-prize-daughter-2019-laureate-ilham-tohti-receives-prize-his-behalf_en',
  },
  {
    date: '2024-09',
    year: '2024',
    title: '10th anniversary of imprisonment',
    detail: 'The tenth anniversary of Tohti\'s life sentence prompted renewed international calls for his release from Amnesty International, HRW, PEN International, Scholars at Risk, and the EU. Reports indicate he has been subjected to solitary confinement and denied medical care. His health status remains unknown. Notably, a prison guard was sentenced for disclosing information about Tohti\'s health — illustrating the extreme lengths the CCP takes to suppress information about political prisoners.',
    category: 'legal',
    source: 'https://www.amnesty.org/en/latest/news/2024/09/china-world-leaders-must-act-to-end-decade-of-injustice-for-jailed-uyghur-academic/',
  },
  {
    date: '2026-01',
    year: '2026',
    title: '12 years since arrest — still imprisoned',
    detail: 'Scholars at Risk issued a renewed call for Tohti\'s release on the 12th anniversary of his arrest. He had been imprisoned for 12 years, with no family contact since 2017. The mass internment campaign he tried to prevent through peaceful dialogue has been documented as one of the worst human rights crises of the 21st century.',
    category: 'legal',
    source: 'https://www.scholarsatrisk.org/2026/01/twelve-years-since-arrest-sar-calls-for-release-of-professor-ilham-tohti/',
  },
  {
    date: '2026-12-10',
    year: '2026',
    title: 'Profiled by a US congressional commission',
    detail: 'The Congressional-Executive Commission on China named Tohti among 12 cases in its report on political prisoners. It says he has been denied family visits since 2017.',
    category: 'legal',
    source: 'https://www.cecc.gov/sites/evo-subsites/cecc.house.gov/files/evo-media-document/ppd-report-2026-12.10.26-compressed_0.pdf',
  },
];

const CHARGES = [
  {
    charge: 'Separatism (splitting the state)',
    law: 'Criminal Law of China, Article 103',
    maxPenalty: 'Death penalty or life imprisonment',
    evidence: 'Writings on Uighurbiz.net; university lectures; interviews with foreign media; advocacy for implementation of regional autonomy laws already guaranteed by China\'s own constitution.',
    analysis: 'The prosecution treated peaceful academic writing, teaching, and policy advocacy as criminal "separatism." Tohti never advocated independence — he called for the implementation of China\'s existing regional autonomy laws and for dialogue between Han and Uyghur communities. His conviction effectively criminalized intellectual inquiry itself.',
  },
];

const CCP_NARRATIVES = [
  {
    claim: '"Ilham Tohti is a separatist who incited ethnic hatred and sought to split China."',
    reality: 'Tohti spent his entire career advocating for the opposite — Han-Uyghur dialogue and reconciliation within the Chinese constitutional framework. At his trial he said he had "always opposed separatism and terrorism", according to his lawyer Li Fangping. His website Uighurbiz.net was bilingual specifically to promote cross-ethnic understanding. Amnesty International considers him a prisoner of conscience.',
    sources: ['HRW', 'PEN International', 'Amnesty International', 'European Parliament', 'Scholars at Risk'],
  },
  {
    claim: '"The trial was conducted in accordance with Chinese law and was fair."',
    reality: 'The two-day trial was closed to the public, diplomats, and journalists, and the court refused to call any defense witnesses. He was denied a lawyer for more than five months. The UN Working Group on Arbitrary Detention had already found his detention arbitrary in March 2014. The European Union said due process was not respected.',
    sources: ['Chinese Human Rights Defenders', 'Scholars at Risk', 'Front Line Defenders'],
  },
  {
    claim: '"Tohti\'s writings promoted terrorism and violence."',
    reality: 'Amnesty International says he consistently opposed violence and separatism. His lawyers said his website had rules against supporting separatism, spreading ethnic hatred, or promoting violence. Human Rights Watch said the court\'s own verdict made clear that he did not incite violence.',
    sources: ['Amnesty International', 'CECC', 'HRW'],
  },
  {
    claim: '"China\'s policies in Xinjiang are vocational training and poverty alleviation, not repression."',
    reality: 'The mass internment of 1-1.8 million Uyghurs (documented by ASPI, HRW, Amnesty, UHRP, and leaked CCP internal documents known as the "China Cables" and "Xinjiang Police Files") has been characterized as crimes against humanity by multiple independent investigations. The UN High Commissioner for Human Rights found "serious human rights violations" in Xinjiang. China\'s own leaked internal documents describe the camps as "locked" facilities where residents cannot leave. Tohti tried to prevent this through dialogue — and was silenced.',
    sources: ['UN OHCHR', 'ASPI', 'HRW', 'Amnesty International', 'Uyghur Tribunal'],
  },
];

const INTERNATIONAL_RESPONSES = [
  {
    entity: 'European Parliament',
    response: 'Awarded Tohti the Sakharov Prize for Freedom of Thought in October 2019. Presenting it that December, President David Sassoli called for his immediate and unconditional release.',
    source: 'https://www.eeas.europa.eu/delegations/china/sakharov-prize-daughter-2019-laureate-ilham-tohti-receives-prize-his-behalf_en',
  },
  {
    entity: 'United States',
    response: 'USCIRF lists Tohti in its database of religious freedom victims. President Trump met his daughter Jewher at the White House in July 2019.',
    source: 'https://www.uscirf.gov/religious-prisoners-conscience/forb-victims-database/ilham-tohti',
  },
  {
    entity: 'Council of Europe',
    response: 'Its Parliamentary Assembly awarded Tohti the Václav Havel Human Rights Prize in September 2019, shared with the Youth Initiative for Human Rights.',
    source: 'https://rfa.org/english/news/uyghur/award-09302019133018.html',
  },
  {
    entity: 'United Nations',
    response: 'The UN Working Group on Arbitrary Detention found his detention to be arbitrary in March 2014.',
    source: 'https://www.scholarsatrisk.org/2026/01/twelve-years-since-arrest-sar-calls-for-release-of-professor-ilham-tohti/',
  },
  {
    entity: 'PEN International',
    response: 'Campaigns on his case. In July 2024 it called for his release during the UN Human Rights Council\'s review of China.',
    source: 'https://www.pen-international.org/cases/professor-ilham-tohti',
  },
  {
    entity: 'Amnesty International',
    response: 'Considers Tohti a prisoner of conscience. In September 2024, ten years after his sentencing, it called on world leaders to press for his release.',
    source: 'https://www.amnesty.org/en/latest/news/2024/09/china-world-leaders-must-act-to-end-decade-of-injustice-for-jailed-uyghur-academic/',
  },
  {
    entity: 'Scholars at Risk',
    response: 'Issued a renewed call for Tohti\'s release on the 12th anniversary of his arrest (January 2026).',
    source: 'https://www.scholarsatrisk.org/2026/01/twelve-years-since-arrest-sar-calls-for-release-of-professor-ilham-tohti/',
  },
];

const SOURCES = [
  { name: 'Human Rights Watch', url: 'https://www.hrw.org/news/2024/09/23/china-free-uyghur-economist-ilham-tohti-life-sentence', tier: 1 },
  { name: 'Amnesty International', url: 'https://www.amnesty.org/en/latest/news/2024/09/china-world-leaders-must-act-to-end-decade-of-injustice-for-jailed-uyghur-academic/', tier: 1 },
  { name: 'European Union (Sakharov Prize)', url: 'https://www.eeas.europa.eu/delegations/china/sakharov-prize-daughter-2019-laureate-ilham-tohti-receives-prize-his-behalf_en', tier: 1 },
  { name: 'PEN International', url: 'https://www.pen-international.org/cases/professor-ilham-tohti', tier: 1 },
  { name: 'Front Line Defenders', url: 'https://www.frontlinedefenders.org/en/case/ilham-tohti-sentenced-life-imprisonment', tier: 1 },
  { name: 'Scholars at Risk', url: 'https://www.scholarsatrisk.org/2026/01/twelve-years-since-arrest-sar-calls-for-release-of-professor-ilham-tohti/', tier: 1 },
  { name: 'Congressional-Executive Commission on China (2026 report)', url: 'https://www.cecc.gov/sites/evo-subsites/cecc.house.gov/files/evo-media-document/ppd-report-2026-12.10.26-compressed_0.pdf', tier: 1 },
  { name: 'USCIRF', url: 'https://www.uscirf.gov/religious-prisoners-conscience/forb-victims-database/ilham-tohti', tier: 1 },
  { name: 'PEN America', url: 'https://pen.org/10-years-of-injustice-ilham-tohtis-daughter-on-his-lifelong-advocacy/', tier: 1 },
  { name: 'UN OHCHR (Xinjiang Report)', url: 'https://www.ohchr.org/en/documents/country-reports/ohchr-assessment-human-rights-concerns-xinjiang-uyghur-autonomous-region', tier: 1 },
];

// ─── COMPONENT ─────────────────────────────────────────────────────

const categoryColors: Record<string, string> = {
  life: 'border-[#1c2a35] bg-[#22d3ee]/10',
  academic: 'border-emerald-500 bg-emerald-500/10',
  advocacy: 'border-cyan-500 bg-cyan-500/10',
  legal: 'border-red-500 bg-red-500/10',
  recognition: 'border-amber-500 bg-amber-500/10',
};

const categoryLabels = {
  life: 'Personal',
  academic: 'Academic',
  advocacy: 'Advocacy',
  legal: 'Legal',
  recognition: 'Recognition',
};

export default function IlhamTohtiProfile() {
  const { now } = useClock();

  return (
    <div className="min-h-screen bg-[#0a0e14] text-white">
      <GlobalDisclaimer />

      {/* Header */}
      <div className="bg-[#0a0e14] border-b border-[#1c2a35] border-l-2 border-l-cyan-500">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <Link
            to="/prisoners"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-4 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Political Prisoners
          </Link>

          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <div className="w-16 h-16 rounded-full bg-cyan-600/20 border-2 border-cyan-500 flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-8 h-8 text-cyan-400" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h1 className="text-2xl sm:text-3xl font-bold">{PROFILE.name}</h1>
                <span className="text-lg text-slate-400">{PROFILE.chineseName}</span>
              </div>
              <p className="text-slate-300 mb-2">{PROFILE.occupation}</p>
              <div className="flex flex-wrap gap-2 text-sm">
                <span className="px-2 py-0.5 bg-red-600/30 text-red-300 rounded border border-red-500/30">
                  {PROFILE.status} — {PROFILE.sentence}
                </span>
                <span className="px-2 py-0.5 bg-[#111820] text-slate-300 rounded">
                  <MapPin className="w-3 h-3 inline mr-1" />{PROFILE.currentLocation}
                </span>
                <span className="px-2 py-0.5 bg-[#111820] text-slate-300 rounded">
                  Age {calculateAge(PROFILE.birthDate, undefined, now)} · {PROFILE.nationality}
                </span>
                <span className="px-2 py-0.5 bg-amber-600/30 text-amber-300 rounded border border-amber-500/30">
                  <Award className="w-3 h-3 inline mr-1" />Sakharov Prize Laureate 2019
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-6">

        {/* Timeline Section */}
        <DisclosureSection title="Timeline" defaultOpen>
          <section aria-label="Timeline">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#22d3ee]" />
              Complete Timeline
            </h2>

            {/* Category Legend */}
            <div className="flex flex-wrap gap-3 mb-6 text-xs">
              {Object.entries(categoryLabels).map(([key, label]) => (
                <span key={key} className={`px-2 py-1 rounded border ${categoryColors[key]}`}>
                  {label}
                </span>
              ))}
            </div>

            <div className="space-y-3">
              <ProfileTimeline events={TIMELINE.map(event => ({
                year: event.year, title: event.title, detail: event.detail, sourceUrl: event.source,
                label: categoryLabels[event.category as keyof typeof categoryLabels],
                tone: categoryColors[event.category],
              }))} />
            </div>
          </section>
        </DisclosureSection>

        {/* Charges & Verdict Section */}
        <DisclosureSection title="Charges & Verdict">
          <section aria-label="Charges and verdict">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Scale className="w-5 h-5 text-red-400" />
              Charges & Verdict
            </h2>

            {/* Verdict Banner */}
            <div className="bg-red-900/30 border border-red-500/30 p-4 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <span className="font-bold text-red-300">GUILTY — Life Imprisonment</span>
              </div>
              <p className="text-sm text-slate-300">
                On <strong>September 23, 2014</strong>, after a closed two-day trial, the Urumqi Intermediate People&apos;s Court found Tohti guilty
                of &quot;separatism&quot; and sentenced him to <strong>life imprisonment</strong> with confiscation of all assets — the harshest
                possible sentence short of death. He was 44 years old. He has now been held for more than 12 years.
              </p>
            </div>

            {/* Individual Charges */}
            <div className="space-y-4">
              {CHARGES.map((charge, i) => (
                <div key={i} className="bg-[#111820] border border-[#1c2a35] p-4">
                  <h3 className="font-bold text-red-300 mb-1">{charge.charge}</h3>
                  <p className="text-xs text-slate-400 mb-2">{charge.law} · Max: {charge.maxPenalty}</p>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div>
                      <span className="text-slate-400 font-medium">Evidence cited:</span>
                      <p>{charge.evidence}</p>
                    </div>
                    <div>
                      <span className="text-amber-400 font-medium">Analysis:</span>
                      <p>{charge.analysis}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Trial Statistics */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              {[
                { label: 'Trial Length', value: '2 days' },
                { label: 'Days Imprisoned', value: `${daysSince('2014-01-15', now).toLocaleString('en-US')}+` },
                { label: 'Sentence', value: 'Life' },
                { label: 'Family Contact', value: 'None since 2017' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-[#111820] p-3 border border-[#1c2a35]">
                  <div className="text-lg font-bold text-white">{value}</div>
                  <div className="text-xs text-slate-400">{label}</div>
                </div>
              ))}
            </div>

            {/* Students Persecuted */}
            <div className="mt-6 bg-amber-900/20 border border-amber-500/30 p-4">
              <h3 className="font-bold text-amber-300 mb-2 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                Students Also Persecuted
              </h3>
              <p className="text-sm text-slate-300">
                Seven of Tohti&apos;s students were sentenced to between three and eight years in prison for
                &quot;separatism&quot; in December 2014, their lawyers told his defense team. Human Rights Watch could name
                six of them from a leaked document, and said it was unclear whether they were released when their
                sentences ended.
              </p>
            </div>
          </section>
        </DisclosureSection>

        {/* CCP Narrative Analysis Section */}
        <DisclosureSection title="CCP Narrative Analysis">
          <section aria-label="CCP narrative analysis">
            <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
              <Shield className="w-5 h-5 text-amber-400" />
              CCP Narrative Analysis
            </h2>
            <p className="text-sm text-slate-400 mb-4">
              The CCP deploys specific narratives to justify Tohti&apos;s life sentence. Below is each claim with sourced rebuttals.
              None of the rebuttals cite CCP state media (Xinhua, CGTN, Global Times, People&apos;s Daily).
            </p>

            <div className="space-y-4">
              {CCP_NARRATIVES.slice(0, 2).map((item, i) => (
                <div key={i} className="bg-[#111820] border border-[#1c2a35] overflow-hidden">
                  <div className="bg-red-900/20 px-4 py-2 border-b border-[#1c2a35]">
                    <span className="text-xs text-red-400 font-bold uppercase">CCP Claim</span>
                    <p className="text-sm text-red-300 mt-1">{item.claim}</p>
                  </div>
                  <div className="px-4 py-3">
                    <span className="text-xs text-emerald-400 font-bold uppercase">Reality</span>
                    <p className="text-sm text-slate-300 mt-1">{item.reality}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {item.sources.map((src) => (
                        <span key={src} className="text-xs px-2 py-0.5 bg-[#111820] text-slate-400 rounded">
                          {src}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {CCP_NARRATIVES.length > 2 && (
              <details className="mt-3">
                <summary
                  className="inline-flex items-center gap-1 text-sm text-[#22d3ee] hover:text-white cursor-pointer
                             list-none [&::-webkit-details-marker]:hidden"
                >
                  <span className="summary-open:hidden">Show {CCP_NARRATIVES.length - 2} more narratives</span>
                  <span className="hidden summary-open:inline">Show fewer</span>
                  <ChevronDown className="w-4 h-4 transition-transform summary-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="space-y-4 mt-3">
                  {CCP_NARRATIVES.slice(2).map((item, i) => (
                    <div key={i} className="bg-[#111820] border border-[#1c2a35] overflow-hidden">
                      <div className="bg-red-900/20 px-4 py-2 border-b border-[#1c2a35]">
                        <span className="text-xs text-red-400 font-bold uppercase">CCP Claim</span>
                        <p className="text-sm text-red-300 mt-1">{item.claim}</p>
                      </div>
                      <div className="px-4 py-3">
                        <span className="text-xs text-emerald-400 font-bold uppercase">Reality</span>
                        <p className="text-sm text-slate-300 mt-1">{item.reality}</p>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {item.sources.map((src) => (
                            <span key={src} className="text-xs px-2 py-0.5 bg-[#111820] text-slate-400 rounded">
                              {src}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </details>
            )}
          </section>
        </DisclosureSection>

        {/* International Response Section */}
        <DisclosureSection title="International Response">
          <section aria-label="International response">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#22d3ee]" />
              International Response
            </h2>

            {/* Awards Banner */}
            <div className="bg-amber-900/20 border border-amber-500/30 p-4 mb-6">
              <h3 className="font-bold text-amber-300 mb-2 flex items-center gap-2">
                <Award className="w-4 h-4" />
                Major Awards
              </h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  { award: 'Sakharov Prize for Freedom of Thought', year: '2019', org: 'European Parliament' },
                  { award: 'Václav Havel Human Rights Prize', year: '2019', org: 'Council of Europe' },
                  { award: 'Martin Ennals Award', year: '2016', org: 'Martin Ennals Foundation' },
                  { award: 'PEN/Barbara Goldsmith Freedom to Write Award', year: '2014', org: 'PEN America' },
                ].map((item, i) => (
                  <div key={i} className="bg-[#111820]/50 rounded p-2 text-sm">
                    <p className="font-medium text-amber-200">{item.award}</p>
                    <p className="text-xs text-slate-400">{item.year} · {item.org}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {INTERNATIONAL_RESPONSES.map((response, i) => (
                <div key={i} className="bg-[#111820] border border-[#1c2a35] p-4">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-[#22d3ee]">{response.entity}</h3>
                    <a
                      href={response.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Source
                    </a>
                  </div>
                  <p className="text-sm text-slate-300">{response.response}</p>
                </div>
              ))}
            </div>

            {/* How to Help */}
            <div className="mt-6 bg-[#111820] border border-[#1c2a35] p-4">
              <h3 className="font-bold text-[#22d3ee] mb-3 flex items-center gap-2">
                <Heart className="w-4 h-4" />
                How You Can Help
              </h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  { action: 'Contact your representative', desc: 'Urge them to raise Tohti\'s case with the Chinese government' },
                  { action: 'Support UHRP', link: 'https://uhrp.org', desc: 'Uyghur Human Rights Project' },
                  { action: 'Share on social media', desc: 'Raise awareness of Tohti\'s case with your network' },
                  { action: 'Support Scholars at Risk', link: 'https://www.scholarsatrisk.org', desc: 'Protecting threatened scholars worldwide' },
                ].map((item, i) => (
                  <div key={i} className="bg-[#111820] rounded p-3 text-sm">
                    <p className="font-medium text-white">{item.action}</p>
                    <p className="text-slate-400 text-xs mt-0.5">{item.desc}</p>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#22d3ee] hover:text-white text-xs flex items-center gap-1 mt-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Visit
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </DisclosureSection>

        {/* Sources Section */}
        <DisclosureSection title="Sources">
          <section aria-label="Sources">
            <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-400" />
              Sources
            </h2>
            <p className="text-sm text-slate-400 mb-4">
              All sources are independent, non-CCP media. No CCP state outlets (Xinhua, CGTN, Global Times, People&apos;s Daily, CCTV) are cited.
            </p>

            <div className="space-y-2">
              {SOURCES.map((source, i) => (
                <a
                  key={i}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-[#111820] border border-[#1c2a35] p-3 hover:bg-[#1c2a35] hover:border-[#1c2a35] transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${source.tier === 1 ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    <span className="text-sm font-medium text-white">{source.name}</span>
                    <span className="text-xs text-slate-400">Tier {source.tier}</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </a>
              ))}
            </div>
          </section>
        </DisclosureSection>
      </div>
    </div>
  );
}
