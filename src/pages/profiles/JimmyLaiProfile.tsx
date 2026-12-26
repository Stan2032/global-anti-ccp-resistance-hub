/**
 * JimmyLaiProfile — Detailed profile of Jimmy Lai, Hong Kong media
 * mogul and Apple Daily founder sentenced under the National Security Law.
 *
 * @module JimmyLaiProfile
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { calculateAge, daysSince } from '../../utils/dateUtils';
import { useClock } from '../../utils/ssr';
import GlobalDisclaimer from '../../components/ui/GlobalDisclaimer';
import { DisclosureSection } from '../../components/DisclosureSection';
import { ProfileTimeline } from '../../components/ProfileTimeline';
import {
  User,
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
  Heart,
} from 'lucide-react';

// ─── DATA ──────────────────────────────────────────────────────────
// All dates verified against BBC, HKFP, CPJ, HRW, US State Dept.
// See _agents/thoughts/SESSION_34_VERIFICATION_NOTES.md for verification methodology.
// CCP narrative rebuttals sourced from independent media, not CCP state outlets.

const PROFILE = {
  name: 'Jimmy Lai',
  chineseName: '黎智英',
  birthDate: 'December 8, 1947',
  nationality: 'British (Hong Kong permanent resident)',
  status: 'IMPRISONED',
  currentLocation: 'Stanley Prison, Hong Kong',
  sentence: '20 years',
  occupation: 'Media Entrepreneur, Publisher, Pro-Democracy Advocate',
};

const TIMELINE = [
  {
    date: '1947-12-08',
    year: '1947',
    title: 'Born in Guangzhou, China',
    detail: 'Born into poverty during the Chinese Civil War. His father disappeared when he was young, and his mother struggled to support the family under CCP rule.',
    category: 'life',
  },
  {
    date: '1960',
    year: '1960',
    title: 'Fled to Hong Kong as a stowaway',
    detail: 'At age 12, smuggled himself aboard a boat to Hong Kong with nothing. Worked in a garment factory. A foreign sailor gave him a bar of chocolate — his first taste of Western freedom, which he later said shaped his worldview.',
    category: 'life',
  },
  {
    date: '1981',
    year: '1981',
    title: 'Founded Giordano clothing chain',
    detail: 'Built Giordano into one of Asia\'s largest clothing retailers. Later forced out of the company after criticizing Li Peng (Chinese Premier responsible for Tiananmen Square massacre) on a Giordano T-shirt.',
    category: 'business',
  },
  {
    date: '1989-06-04',
    year: '1989',
    title: 'Tiananmen Square massacre',
    detail: 'The massacre deeply affected Lai. He became an outspoken critic of the CCP and began channeling his business success into media advocacy for democracy.',
    category: 'political',
  },
  {
    date: '1995-06-20',
    year: '1995',
    title: 'Founded Apple Daily',
    detail: 'Launched Apple Daily (蘋果日報), which became Hong Kong\'s most-read pro-democracy newspaper. The paper\'s confrontational editorial style and willingness to criticize Beijing made it a CCP target from day one.',
    category: 'business',
    source: 'https://cpj.org/data/people/jimmy-lai/',
  },
  {
    date: '2014',
    year: '2014',
    title: 'Umbrella Movement support',
    detail: 'Publicly supported the Umbrella Movement\'s demands for genuine universal suffrage in Hong Kong. Apple Daily provided extensive coverage of the 79-day occupation. CCP-linked media began targeting Lai personally.',
    category: 'political',
  },
  {
    date: '2019-07',
    year: '2019',
    title: 'Apple Daily covers mass protests',
    detail: 'Apple Daily provided critical coverage of the anti-extradition bill protests. Lai met with US Vice President Mike Pence, Secretary of State Mike Pompeo, and Speaker Nancy Pelosi in Washington. CCP state media labeled him the "black hand" behind the protests.',
    category: 'political',
    source: 'https://hongkongfp.com/tag/jimmy-lai/',
  },
  {
    date: '2020-06-30',
    year: '2020',
    title: 'National Security Law enacted',
    detail: 'Beijing imposed the Hong Kong National Security Law, criminalizing secession, subversion, terrorism, and "collusion with foreign forces" — with penalties up to life imprisonment. The law was widely seen as targeting Lai and Apple Daily.',
    category: 'legal',
    source: 'https://www.bbc.com/news/world-asia-china-52765838',
  },
  {
    date: '2020-08-10',
    year: '2020',
    title: 'Arrested under National Security Law',
    detail: 'Approximately 200 police officers raided Apple Daily\'s newsroom. Lai was arrested along with his two sons and other executives. Images of police rifling through newsroom computers became a global symbol of press freedom under attack.',
    category: 'legal',
    source: 'https://fortune.com/2020/08/10/jimmy-lai-arrest-apple-daily-office-raid/',
  },
  {
    date: '2020-12-03',
    year: '2020',
    title: 'Denied bail, remanded in custody',
    detail: 'Charged with fraud over the lease of Next Digital\'s offices and refused bail. A national security charge followed on December 12. The High Court released Lai to house arrest on December 23.',
    category: 'legal',
    source: 'https://www.pbs.org/newshour/world/hong-kong-media-tycoon-jimmy-lai-jailed-after-bail-revoked',
  },
  {
    date: '2020-12-31',
    year: '2020',
    title: 'Bail revoked by the top court',
    detail: 'Hong Kong\'s Court of Final Appeal sent Lai back to detention eight days after his release on bail. He has been held ever since.',
    category: 'legal',
    source: 'https://www.pbs.org/newshour/world/hong-kong-media-tycoon-jimmy-lai-jailed-after-bail-revoked',
  },
  {
    date: '2021-06-17',
    year: '2021',
    title: 'Apple Daily assets frozen',
    detail: 'Hong Kong\'s Security Bureau froze HK$18 million (~US$2.3 million) of assets belonging to three companies linked to Apple Daily, making it impossible to operate.',
    category: 'legal',
    source: 'https://hongkongfp.com/2021/06/17/breaking-hong-kong-police-raid-apple-daily-office-editor-in-chief-among-5-arrested-under-national-security-law/',
  },
  {
    date: '2021-06-24',
    year: '2021',
    title: 'Apple Daily forced to close',
    detail: 'After 26 years of publication, Apple Daily printed its final edition. One million copies sold out within hours, up from its usual 80,000. Hong Kong residents queued through the night to buy the last issue. The closure marked the effective end of press freedom in Hong Kong.',
    category: 'legal',
    source: 'https://www.bbc.com/news/world-asia-china-57578926',
  },
  {
    date: '2021-12-13',
    year: '2021',
    title: 'NSL trial begins',
    detail: 'Trial commenced before three designated National Security Law judges, without a jury — a departure from Hong Kong\'s common law tradition. The prosecution\'s case rested heavily on Apple Daily articles and Lai\'s social media posts.',
    category: 'legal',
  },
  {
    date: '2023-12-18',
    year: '2023',
    title: 'Trial resumes after delays',
    detail: 'After repeated adjournments, the trial resumed. It would span 156 court days — one of the longest criminal trials in Hong Kong history.',
    category: 'legal',
  },
  {
    date: '2025-12-15',
    year: '2025',
    title: 'Found GUILTY on all charges',
    detail: 'Judge Esther Toh delivered the verdict: guilty on all three charges — conspiracy to collude with foreign forces (NSL Article 29), conspiracy to publish seditious publications, and sedition. The judgment relied heavily on Lai\'s journalistic activities and meetings with foreign officials as evidence of "collusion."',
    category: 'legal',
    source: 'https://www.bbc.com/news/articles/cp844kjj37vo',
  },
  {
    date: '2026-02-09',
    year: '2026',
    title: 'Sentenced to 20 years in prison',
    detail: 'Sentenced to 20 years — the harshest sentence yet under the NSL. At 78 years old, it is effectively a life sentence. Lai showed no visible reaction as the sentence was read.',
    category: 'legal',
    source: 'https://www.hrw.org/news/2026/02/09/hong-kong-publisher-jimmy-lai-sentenced-to-20-years',
  },
  {
    date: '2026-02-26',
    year: '2026',
    title: 'Fraud conviction overturned on appeal',
    detail: 'Hong Kong\'s Court of Appeal quashed Lai\'s separate fraud conviction related to improperly subletting Apple Daily office space. The court ruled the prosecution failed to prove false representations or liability for concealment. While legally significant, this does not affect his 20-year NSL sentence.',
    category: 'legal',
    source: 'https://www.abc.net.au/news/2026-02-26/jimmy-lai-fraud-sentence-overturned/106391580',
  },
  {
    date: '2026-12-22',
    year: '2026',
    title: 'Reported in hospital',
    detail: 'Reported to have been taken from prison to Queen Mary Hospital. A source confirmed the admission to AFP; the Correctional Services Department declined to comment, citing privacy, and his condition is not confirmed. The US called for humanitarian parole the next day, and the UK repeated its call for his immediate release.',
    category: 'legal',
    source: 'https://hongkongfp.com/2026/12/23/us-calls-for-humanitarian-parole-for-media-mogul-jimmy-lai-following-hospitalisation/',
  },
];

const CHARGES = [
  {
    charge: 'Conspiracy to collude with foreign forces',
    law: 'National Security Law, Article 29',
    maxPenalty: 'Life imprisonment',
    evidence: 'Apple Daily articles critical of Beijing; meetings with US officials (Pompeo, Pence, Pelosi); social media posts calling for international sanctions against Hong Kong officials.',
    analysis: 'The prosecution treated standard journalistic activities — publishing, meeting officials, social media — as criminal "collusion." This effectively criminalizes press freedom itself.',
  },
  {
    charge: 'Conspiracy to publish seditious publications',
    law: 'Colonial-era sedition law (Crimes Ordinance, s.10)',
    maxPenalty: '2 years per count',
    evidence: 'Apple Daily editorials criticizing the Hong Kong and Beijing governments.',
    analysis: 'Ironically, the CCP used a British colonial-era law (which the UK itself would consider incompatible with free speech) to prosecute a journalist for criticizing the government.',
  },
  {
    charge: 'Sedition',
    law: 'Colonial-era sedition law (Crimes Ordinance, s.10)',
    maxPenalty: '2 years per count',
    evidence: 'Personal social media posts and public statements.',
    analysis: 'Lai\'s personal expression was treated as seditious — a standard so broad that virtually any criticism of the government could qualify.',
  },
];

const CCP_NARRATIVES = [
  {
    claim: '"Jimmy Lai is a foreign agent who conspired with Western governments to destabilize Hong Kong."',
    reality: 'Lai is a Hong Kong businessman who exercised his right to freedom of expression and association. Meeting with foreign officials is standard practice for business leaders, media owners, and civil society figures worldwide. The US, UK, EU, and every major press freedom organization has condemned the charges.',
    sources: ['HRW', 'CPJ', 'Amnesty International', 'RSF'],
  },
  {
    claim: '"Apple Daily was a propaganda tool, not real journalism."',
    reality: 'Apple Daily was Hong Kong\'s most-read newspaper for 26 years, operating under Hong Kong\'s pre-NSL legal framework which guaranteed press freedom under the Basic Law (Article 27). It won multiple journalism awards and was registered as a legitimate news organization.',
    sources: ['CPJ', 'HKFP', 'RSF World Press Freedom Index'],
  },
  {
    claim: '"The trial was fair and followed rule of law."',
    reality: 'The trial was conducted without a jury (contrary to Hong Kong common law tradition), before hand-picked "designated judges," under a law imposed by Beijing without Hong Kong legislative process. The UN Human Rights Committee, the International Bar Association, and multiple bar associations have criticized the NSL\'s incompatibility with fair trial standards.',
    sources: ['UN Human Rights Committee', 'International Bar Association', 'Hong Kong Bar Association'],
  },
  {
    claim: '"Lai could have faced life imprisonment but received a lesser sentence, showing judicial leniency."',
    reality: '20 years for a 78-year-old man is effectively a life sentence. The charge carried a maximum of life imprisonment not because the conduct warranted it, but because the NSL was designed as a tool of political repression with deliberately extreme penalties.',
    sources: ['HRW', 'Amnesty International'],
  },
];

const INTERNATIONAL_RESPONSES = [
  {
    entity: 'United Kingdom',
    response: 'Foreign Secretary Yvette Cooper called for Lai\'s immediate release after the verdict, and the Foreign Office summoned the Chinese ambassador over the "politically motivated prosecution". UK government has repeatedly called for Lai\'s release, noting his British citizenship.',
    source: 'https://www.gov.uk/government/news/statement-fcdo-summons-chinese-ambassador-15-december-2025',
  },
  {
    entity: 'G7 foreign ministers',
    response: 'The foreign ministers of Canada, France, Germany, Italy, Japan, the UK and the US, with the EU, condemned the prosecution and called on Hong Kong to "release Jimmy Lai immediately".',
    source: 'https://www.gov.uk/government/news/g7-foreign-ministers-statement-on-the-jimmy-lai-verdict-in-hong-kong',
  },
  {
    entity: 'European Union',
    response: 'Deplored the conviction as "politically motivated and emblematic of the erosion of democracy and fundamental freedoms in Hong Kong", and called for his immediate and unconditional release.',
    source: 'https://www.eeas.europa.eu/eeas/hong-kong-statement-spokesperson-verdict-jimmy-lai-case-15-december-2025_en',
  },
  {
    entity: 'Committee to Protect Journalists',
    response: 'Called the verdict a "sham conviction" and "a disgraceful act of persecution", and said he must be reunited with his family immediately.',
    source: 'https://cpj.org/2025/12/cpj-condemns-hong-kongs-conviction-of-jimmy-lai-in-national-security-case/',
  },
  {
    entity: 'Reporters Without Borders',
    response: 'Marked his 2,000th day in detention in June 2026 by urging democratic leaders, naming the UK Prime Minister and the US President, to secure his release.',
    source: 'https://rsf.org/en/2000-days-behind-bars-time-running-out-jimmy-lai',
  },
];

const SOURCES = [
  { name: 'BBC News', url: 'https://www.bbc.com/news/articles/cp844kjj37vo', tier: 1 },
  { name: 'Hong Kong Free Press', url: 'https://hongkongfp.com/tag/jimmy-lai/', tier: 1 },
  { name: 'Committee to Protect Journalists', url: 'https://cpj.org/data/people/jimmy-lai/', tier: 1 },
  { name: 'Human Rights Watch', url: 'https://www.hrw.org/news/2026/02/09/hong-kong-publisher-jimmy-lai-sentenced-to-20-years', tier: 1 },
  { name: 'Amnesty International', url: 'https://www.amnesty.org/en/latest/news/?topic=jimmy-lai', tier: 1 },
  { name: 'Reporters Without Borders', url: 'https://rsf.org/en/2000-days-behind-bars-time-running-out-jimmy-lai', tier: 1 },
  { name: 'US State Department', url: 'https://www.state.gov/', tier: 1 },
  { name: 'Tom Lantos Human Rights Commission', url: 'https://humanrightscommission.house.gov/', tier: 1 },
];

// ─── COMPONENT ─────────────────────────────────────────────────────

const categoryColors: Record<string, string> = {
  life: 'border-[#1c2a35] bg-[#22d3ee]/10',
  business: 'border-emerald-500 bg-emerald-500/10',
  political: 'border-amber-500 bg-amber-500/10',
  legal: 'border-red-500 bg-red-500/10',
};

const categoryLabels = {
  life: 'Personal',
  business: 'Business',
  political: 'Political',
  legal: 'Legal',
};

export default function JimmyLaiProfile() {
  const { now } = useClock();

  return (
    <div className="min-h-screen bg-[#0a0e14] text-white">
      <GlobalDisclaimer />

      {/* Header */}
      <div className="bg-[#0a0e14] border-b border-[#1c2a35] border-l-2 border-l-red-500">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <Link
            to="/prisoners"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-4 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Political Prisoners
          </Link>

          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <div className="w-16 h-16 rounded-full bg-red-600/20 border-2 border-red-500 flex items-center justify-center flex-shrink-0">
              <User className="w-8 h-8 text-red-400" />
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
                <span className="font-bold text-red-300">GUILTY — All Charges</span>
              </div>
              <p className="text-sm text-slate-300">
                On <strong>December 15, 2025</strong>, three designated NSL judges (without jury) found Lai guilty on all charges.
                On <strong>February 9, 2026</strong>, he was sentenced to <strong>20 years in prison</strong> — the harshest NSL sentence to date.
                At 78, this is effectively a life sentence. In December 2026 he was reported to be in hospital; his condition is not confirmed.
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
                { label: 'Court Days', value: '156' },
                { label: 'Days Detained', value: `${daysSince('2020-12-31', now).toLocaleString('en-US')}+` },
                { label: 'Sentence', value: '20 years' },
                { label: 'Jury', value: 'None' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-[#111820] p-3 border border-[#1c2a35]">
                  <div className="text-lg font-bold text-white">{value}</div>
                  <div className="text-xs text-slate-400">{label}</div>
                </div>
              ))}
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
              The CCP deploys specific narratives to justify Lai&apos;s imprisonment. Below is each claim with sourced rebuttals.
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
                  { action: 'Contact your representative', desc: 'Ask them to raise Lai\'s case with the Chinese government' },
                  { action: 'Support HKDC', link: 'https://hongkongdc.org', desc: 'Hong Kong Democracy Council' },
                  { action: 'Share on social media', desc: 'Raise awareness of Lai\'s case with your network' },
                  { action: 'Support CPJ', link: 'https://cpj.org', desc: 'Committee to Protect Journalists' },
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
