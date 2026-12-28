/**
 * CardinalZenProfile — Detailed profile of Cardinal Joseph Zen,
 * retired Bishop of Hong Kong and pro-democracy advocate arrested
 * under the National Security Law.
 *
 * @module CardinalZenProfile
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
  Heart,
} from 'lucide-react';


// ─── DATA ──────────────────────────────────────────────────────────
// Checked on 2026-12-26 against the Holy See, Vatican News, Amnesty, HRW, AP and
// UK government pages linked below. Zero CCP state media cited.

const PROFILE = {
  name: 'Cardinal Joseph Zen',
  chineseName: '陳日君',
  birthDate: 'January 13, 1932',
  nationality: 'Chinese (Hong Kong permanent resident)',
  status: 'AT RISK',
  currentLocation: 'Hong Kong',
  sentence: 'Fined HK$4,000 (approx US$512) in November 2022 for failing to register the 612 Humanitarian Relief Fund; conviction upheld by the Court of Appeal on September 3, 2026. Arrested May 11, 2022 under the NSL; no national security charge has been laid',
  occupation: 'Bishop Emeritus of Hong Kong, Cardinal of the Catholic Church',
};

const TIMELINE = [
  {
    date: '1932-01-13',
    year: '1932',
    title: 'Born in Shanghai, China',
    detail: 'Born in Shanghai, China.',
    category: 'life',
    sourceUrl: 'https://press.vatican.va/content/salastampa/en/documentation/cardinali_biografie/cardinali_bio_zen-se-kiun_j.html',
  },
  {
    date: '1948',
    year: '1948',
    title: 'Moved to Hong Kong',
    detail: 'Moved from Shanghai to Hong Kong.',
    category: 'life',
  },
  {
    date: '1961',
    year: '1961',
    title: 'Ordained as a Salesian priest',
    detail: 'Ordained as a Salesian priest in Turin, Italy, on February 11, 1961.',
    category: 'religious',
    sourceUrl: 'https://catholic-hierarchy.org/bishop/bzenz.html',
  },
  {
    date: '1989',
    year: '1989 to 1996',
    title: 'Taught in mainland China seminaries',
    detail: 'Taught philosophy and theology in seminaries in mainland China. In September 1996 he was named coadjutor bishop of Hong Kong.',
    category: 'religious',
    sourceUrl: 'https://press.vatican.va/content/salastampa/en/documentation/cardinali_biografie/cardinali_bio_zen-se-kiun_j.html',
  },
  {
    date: '2002-09-23',
    year: '2002',
    title: 'Appointed Bishop of Hong Kong',
    detail: 'Became Bishop of Hong Kong on September 23, 2002.',
    category: 'religious',
    sourceUrl: 'https://press.vatican.va/content/salastampa/en/documentation/cardinali_biografie/cardinali_bio_zen-se-kiun_j.html',
  },
  {
    date: '2006-03-24',
    year: '2006',
    title: 'Created Cardinal by Pope Benedict XVI',
    detail: 'Created cardinal by Pope Benedict XVI on March 24, 2006.',
    category: 'religious',
    sourceUrl: 'https://press.vatican.va/content/salastampa/en/documentation/cardinali_biografie/cardinali_bio_zen-se-kiun_j.html',
  },
  {
    date: '2009',
    year: '2009',
    title: 'Retired as Bishop of Hong Kong',
    detail: 'Retired as Bishop of Hong Kong. Continued to be outspoken on religious freedom and democracy.',
    category: 'life',
    sourceUrl: 'https://catholic-hierarchy.org/bishop/bzenz.html',
  },
  {
    date: '2014',
    year: '2014',
    title: 'Supported the Umbrella Movement',
    detail: 'Backed the Occupy Central campaign for free elections. On December 3 he went to the police with its three leaders and asked to be arrested. The police did not arrest them.',
    category: 'international',
    sourceUrl: 'https://www.americamagazine.org/politics-society/dispatches/2014/12/03/cardinal-zen-and-occupy-central-leaders-surrender-police-hong-kong/',
  },
  {
    date: '2019',
    year: '2019',
    title: 'Helped run the 612 Humanitarian Relief Fund',
    detail: 'Became a trustee of the 612 Humanitarian Relief Fund, set up in June 2019 to help pay legal and medical costs for people arrested during the protests. It closed in October 2021.',
    category: 'life',
    sourceUrl: 'https://www.gov.uk/government/publications/six-monthly-report-on-hong-kong-january-to-june-2022/six-monthly-report-on-hong-kong-1-january-to-30-june-2022',
  },
  {
    date: '2020-06-30',
    year: '2020',
    title: 'National Security Law imposed on Hong Kong',
    detail: 'National Security Law imposed on Hong Kong.',
    category: 'persecution',
  },
  {
    date: '2022-05-11',
    year: '2022',
    title: 'Arrested by National Security police',
    detail: 'Arrested by National Security police at age 90, with fellow trustees Margaret Ng, Denise Ho and Hui Po-keung, on suspicion of "collusion with foreign forces", and released on bail that night. A fifth trustee, Cyd Ho, was already in jail in another case.',
    category: 'persecution',
    sourceUrl: 'https://www.amnesty.org/en/latest/news/2022/05/hong-kong-arrests-of-activists-including-90-year-old-cardinal-a-shocking-escalation-of-repression/',
  },
  {
    date: '2022-11-25',
    year: '2022',
    title: 'Convicted under Societies Ordinance',
    detail: 'Convicted of failing to properly register the 612 Fund under the Societies Ordinance. Fined HK$4,000 (approx US$512). No national security charge followed the May 2022 arrest.',
    category: 'persecution',
    sourceUrl: 'https://www.ncronline.org/news/hong-kong-court-convicts-cardinal-zen-5-others-over-fund',
  },
  {
    date: '2025-12',
    year: '2025',
    title: 'Appeal heard by Hong Kong appeals court',
    detail: 'Hong Kong appeals court heard the trustees\' appeal against their convictions.',
    category: 'international',
    sourceUrl: 'https://www.pillarcatholic.com/p/hong-kong-court-hears-cardinal-zen',
  },
  {
    date: '2026-09-03',
    year: '2026',
    title: 'Court of Appeal upholds the conviction',
    detail: 'The Court of Appeal dismissed the appeals of Cardinal Zen and the four other former trustees and upheld their convictions and fines.',
    category: 'persecution',
    sourceUrl: 'https://hongkongfp.com/2026/09/03/hong-kong-court-upholds-convictions-of-cardinal-joseph-zen-trustees-of-2019-protester-relief-fund/',
  },
  {
    date: '2026-10-05',
    year: '2026',
    title: 'Trustees apply to the top court',
    detail: 'The five were reported to have applied to the Court of Final Appeal for permission to appeal. As of December 24, 2026 the court had not set a hearing date.',
    category: 'persecution',
    sourceUrl: 'https://hongkongfp.com/2026/10/05/cardinal-zen-singer-denise-ho-and-3-other-trustees-take-2019-protest-fund-convictions-to-top-court/',
  },
];

const CHARGES = [
  {
    charge: 'Failing to register a society (Societies Ordinance)',
    law: 'Societies Ordinance',
    filed: 'May 2022',
    verdict: 'GUILTY — November 2022; upheld on appeal September 3, 2026',
    sentence: 'Fined HK$4,000 (approx US$512)',
    detail: 'Convicted alongside other trustees of the 612 Humanitarian Relief Fund for not properly registering the fund as a society. The fund had provided legal and medical assistance to protesters arrested during the 2019 anti-extradition bill demonstrations. These were the first convictions for failing to register a society.',
  },
  {
    charge: '"Collusion with foreign forces" under the NSL',
    law: 'National Security Law',
    filed: 'Arrested May 11, 2022',
    verdict: 'No charge laid',
    sentence: 'None — not charged',
    detail: 'Cardinal Zen was arrested by National Security police alongside other fund trustees. The arrest sent shockwaves through the Catholic world. The prosecution that followed was for the lesser Societies Ordinance offence. No national security charge has been reported in the more than four years since.',
  },
];

const CCP_NARRATIVES = [
  {
    claim: '"Cardinal Zen was arrested for violating the Societies Ordinance, not for his religious or political views"',
    reality: 'National security police made the arrest, on suspicion of "collusion with foreign forces" under the National Security Law, which can carry life in prison. The charge of failing to register the fund came afterwards. No national security charge has followed.',
    sourceUrl: 'https://www.hrw.org/news/2022/05/13/hong-kong-prominent-democracy-advocates-arrested',
  },
  {
    claim: '"Hong Kong guarantees freedom of religion"',
    reality: 'Cardinal Zen has not presented this case as religious persecution. After the verdict in November 2022 he said he was a Hong Kong citizen who supported humanitarian work, and that he had not seen religious freedom eroded in Hong Kong. The case is about freedom of association: these were the first convictions for failing to register a society.',
    sourceUrl: 'https://www.ncronline.org/news/hong-kong-court-convicts-cardinal-zen-5-others-over-fund',
  },
  {
    claim: '"The 612 Fund was an illegal organization funding criminal activities"',
    reality: 'The fund helped pay legal and medical costs for people arrested in the 2019 protests. The trustees were convicted only of not registering it, an offense punished with a fine. Amnesty International said that treating legal and medical aid as a crime undermines the right to a fair trial.',
    sourceUrl: 'https://www.amnesty.org/en/latest/news/2022/05/hong-kong-arrests-of-activists-including-90-year-old-cardinal-a-shocking-escalation-of-repression/',
  },
];

const INTERNATIONAL_RESPONSES = [
  {
    entity: 'The Vatican / Holy See',
    response: 'Said it had "learned with concern" of the arrest and was following developments "with extreme attention". The Secretary of State, Cardinal Pietro Parolin, said he was "very sorry" and hoped the arrest would not complicate dialogue with China.',
    sourceUrl: 'https://www.catholicnewsagency.com/news/251230/cardinal-parolin-hopes-cardinal-zen-arrest-will-not-complicate-vatican-china-dialogue',
  },
  {
    entity: 'Pope Francis',
    response: 'Asked in September 2022 whether the trial violated religious freedom, he did not answer directly. He said Zen "says what he feels, and it is evident that there are limitations there", and that he preferred to support dialogue.',
    sourceUrl: 'https://press.vatican.va/content/francesco/en/speeches/2022/september/documents/20220915-kazakhstan-voloritorno.html',
  },
  {
    entity: 'United States',
    response: 'The State Department said Hong Kong authorities had shown they "will pursue all means necessary to stifle dissent and undercut protected rights and freedoms".',
    sourceUrl: 'https://editorials.voa.gov/a/u-s-condemns-arrest-of-pro-democracy-activists-in-hong-kong/6582960.html',
  },
  {
    entity: 'United Kingdom',
    response: 'Called the decision to target leading pro-democracy figures, including Cardinal Zen, under the National Security Law "unacceptable".',
    sourceUrl: 'https://www.gov.uk/government/publications/six-monthly-report-on-hong-kong-january-to-june-2022/six-monthly-report-on-hong-kong-1-january-to-30-june-2022',
  },
  {
    entity: 'Amnesty International',
    response: 'Called the arrests "a shocking escalation", even by Hong Kong\'s recent standards of worsening repression.',
    sourceUrl: 'https://www.amnesty.org/en/latest/news/2022/05/hong-kong-arrests-of-activists-including-90-year-old-cardinal-a-shocking-escalation-of-repression/',
  },
];

const SOURCES = [
  { name: 'Holy See Press Office (biography)', url: 'https://press.vatican.va/content/salastampa/en/documentation/cardinali_biografie/cardinali_bio_zen-se-kiun_j.html', tier: 1 },
  { name: 'Human Rights Watch (arrests)', url: 'https://www.hrw.org/news/2022/05/13/hong-kong-prominent-democracy-advocates-arrested', tier: 1 },
  { name: 'Associated Press via National Catholic Reporter (verdict)', url: 'https://www.ncronline.org/news/hong-kong-court-convicts-cardinal-zen-5-others-over-fund', tier: 1 },
  { name: 'UK Government: Six-monthly report on Hong Kong', url: 'https://www.gov.uk/government/publications/six-monthly-report-on-hong-kong-january-to-june-2022/six-monthly-report-on-hong-kong-1-january-to-30-june-2022', tier: 1 },
  { name: 'Vatican News', url: 'https://www.vaticannews.va/en/pope/news/2022-05/cardinal-zen-arrested-in-hong-kong-holy-see-expresses-concern.html', tier: 1 },
  { name: 'Amnesty International', url: 'https://www.amnesty.org/en/latest/news/2022/05/hong-kong-arrests-of-activists-including-90-year-old-cardinal-a-shocking-escalation-of-repression/', tier: 1 },
  { name: 'Pillar Catholic', url: 'https://www.pillarcatholic.com/p/hong-kong-court-hears-cardinal-zen', tier: 2 },
  { name: 'Hong Kong Free Press (appeal ruling)', url: 'https://hongkongfp.com/2026/09/03/hong-kong-court-upholds-convictions-of-cardinal-joseph-zen-trustees-of-2019-protester-relief-fund/', tier: 1 },
  { name: 'Hong Kong Free Press (top court application)', url: 'https://hongkongfp.com/2026/10/05/cardinal-zen-singer-denise-ho-and-3-other-trustees-take-2019-protest-fund-convictions-to-top-court/', tier: 1 },
  { name: 'Court of Final Appeal (applications awaiting a hearing date)', url: 'https://www.hkcfa.hk/en/work/forthcoming/leave_applications/index.html', tier: 1 },
  { name: 'Associated Press (appeal ruling)', url: 'https://www.wsls.com/news/world/2026/09/03/hong-kong-court-upholds-convictions-of-cardinal-joseph-zen-and-others-over-protester-relief-fund/', tier: 2 },
  { name: 'America Magazine', url: 'https://www.americamagazine.org/politics-society/2022/05/12/cardinal-zen-arrest-hong-kong-242979/', tier: 2 },
];

// ─── CATEGORY COLORS ───────────────────────────────────────────────
const CATEGORY_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  life: { bg: 'bg-[#111820]', text: 'text-slate-200', label: 'Personal' },
  religious: { bg: 'bg-emerald-900/60', text: 'text-emerald-200', label: 'Religious' },
  persecution: { bg: 'bg-red-900/60', text: 'text-red-200', label: 'Persecution' },
  international: { bg: 'bg-emerald-900/60', text: 'text-emerald-200', label: 'International' },
};

// ─── SUB-COMPONENTS ─────────────────────────────────────────────────


// ─── MAIN COMPONENT ────────────────────────────────────────────────

export default function CardinalZenProfile() {
  const { now } = useClock();

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <GlobalDisclaimer />

      {/* Back link */}
      <Link to="/profiles" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Profiles
      </Link>

      {/* ─── HEADER ─────────────────────────────────────────── */}
      <div className="bg-[#0a0e14] border border-[#1c2a35] border-l-2 border-l-amber-500 p-6">
        <div className="flex flex-col md:flex-row md:items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-amber-900/60 border-2 border-amber-600 flex items-center justify-center flex-shrink-0">
            <Heart className="w-10 h-10 text-amber-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-1">
              <h1 className="text-2xl md:text-3xl font-bold text-white">{PROFILE.name}</h1>
              <span className="text-lg text-amber-400">{PROFILE.chineseName}</span>
            </div>
            <p className="text-sm text-slate-400 mb-3">{PROFILE.occupation}</p>

            {/* Status badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-white">{PROFILE.status}</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#111820]/60 text-[#22d3ee] border border-[#1c2a35]">
                CARDINAL OF THE CATHOLIC CHURCH
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-900/60 text-red-300 border border-red-700">
                AGE 90 AT ARREST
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
                <div className="text-amber-400 font-bold text-lg">90</div>
                <div className="text-slate-400 text-xs">Age at arrest</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-amber-400 font-bold text-lg">HK$4,000</div>
                <div className="text-slate-400 text-xs">Fine</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-amber-400 font-bold text-lg">60+</div>
                <div className="text-slate-400 text-xs">Years as a priest</div>
              </div>
              <div className="bg-[#111820]/50 p-2 text-center">
                <div className="text-amber-400 font-bold text-lg">5</div>
                <div className="text-slate-400 text-xs">Fund trustees arrested</div>
              </div>
            </div>

            <p className="text-xs text-slate-400 mt-3 italic">
              Convicted under the Societies Ordinance; conviction upheld on appeal in September 2026. Arrested under the NSL on suspicion of &quot;collusion with foreign forces&quot;, but never charged.
            </p>
          </div>
        </div>
      </div>

      {/* ─── 612 FUND CONTEXT ────────────────────────────────── */}
      <div className="bg-[#111820]/50 border border-[#1c2a35] p-5">
        <h3 className="text-sm font-semibold text-amber-400 mb-3 flex items-center gap-2">
          <Newspaper className="w-4 h-4" /> The 612 Humanitarian Relief Fund
        </h3>
        <p className="text-sm text-slate-300 mb-3">
          The 612 Humanitarian Relief Fund was established in 2019 to provide legal and medical assistance to
          individuals arrested during Hong Kong&#39;s anti-extradition bill protests. Cardinal Zen was one of its
          five trustees. National security police began investigating the fund in September 2021, and it closed
          that October.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          <div className="bg-[#0a0e14]/50 rounded p-2">
            <span className="text-amber-400 font-semibold">Cardinal Joseph Zen</span> — Bishop Emeritus of Hong Kong. <span className="text-amber-300">Convicted, fined HK$4,000.</span>
          </div>
          <div className="bg-[#0a0e14]/50 rounded p-2">
            <span className="text-slate-300 font-semibold">Denise Ho</span> — Singer and activist. Trustee, arrested the same day as Cardinal Zen.
          </div>
          <div className="bg-[#0a0e14]/50 rounded p-2">
            <span className="text-slate-300 font-semibold">Margaret Ng</span> — Barrister and former legislator. Trustee, arrested the same day as Cardinal Zen.
          </div>
          <div className="bg-[#0a0e14]/50 rounded p-2">
            <span className="text-slate-300 font-semibold">Hui Po-keung</span> — Scholar. Trustee, arrested at the airport as he left for a university post in Europe.
          </div>
          <div className="bg-[#0a0e14]/50 rounded p-2">
            <span className="text-slate-300 font-semibold">Cyd Ho</span> — Former legislator. Trustee, already in jail in another case at the time of the arrests.
          </div>
          <div className="bg-[#0a0e14]/50 rounded p-2">
            <span className="text-slate-300 font-semibold">Sze Ching-wee</span> — The fund&#39;s secretary, not a trustee. Fined HK$2,500.
          </div>
        </div>
      </div>


      {/* ─── TAB PANELS ─────────────────────────────────────── */}
      <div className="space-y-3">
        {/* TIMELINE */}
        <DisclosureSection title="Timeline" defaultOpen>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2"><Clock className="w-5 h-5 text-amber-400" /> Timeline — {TIMELINE.length} Events</h2>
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

        {/* CHARGES & LEGAL STATUS */}
        <DisclosureSection title="Charges & Legal Status">
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><Scale className="w-5 h-5 text-amber-400" /> Charges &amp; Legal Status</h2>

            <div className="bg-amber-900/20 border border-amber-700/50 p-4">
              <h3 className="text-sm font-semibold text-amber-300 mb-2">Current Legal Situation</h3>
              <p className="text-sm text-slate-300">
                Cardinal Zen was convicted under the Societies Ordinance in November 2022 and fined HK$4,000.
                On September 3, 2026 the Court of Appeal upheld that conviction. The trustees have applied to
                the Court of Final Appeal, which had set no hearing date as of December 24, 2026. His May 2022 national security arrest, on suspicion of &quot;collusion with
                foreign forces&quot;, has led to no charge. At age {calculateAge(PROFILE.birthDate, undefined, now)}, he remains in Hong Kong under ongoing legal jeopardy.
              </p>
            </div>

            {CHARGES.map((c, i) => (
              <div key={i} className="bg-[#111820] border border-[#1c2a35] p-5">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="text-sm font-bold text-white">{c.charge}</span>
                  <span className={`px-2 py-0.5 text-xs rounded-full font-semibold ${
                    c.verdict.startsWith('GUILTY') ? 'bg-red-900/60 text-red-300' : 'bg-[#111820] text-slate-300'
                  }`}>{c.verdict.startsWith('GUILTY') ? 'GUILTY' : 'UNDER REVIEW'}</span>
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
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-amber-400" /> CCP Narrative Analysis</h2>
            <p className="text-sm text-slate-400">
              Each claim below is analyzed against
              independently verifiable facts. Zero CCP state media are cited as evidence.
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
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><Globe className="w-5 h-5 text-amber-400" /> International Response</h2>

            {INTERNATIONAL_RESPONSES.map((r, i) => (
              <div key={i} className="bg-[#111820] border border-[#1c2a35] p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Flag className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-semibold text-white">{r.entity}</h3>
                </div>
                <p className="text-sm text-slate-300">{r.response}</p>
                {r.sourceUrl && (
                  <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300 mt-2">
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
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><BookOpen className="w-5 h-5 text-amber-400" /> Sources</h2>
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
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors" />
                </a>
              ))}
            </div>
            <div className="bg-red-900/20 border border-red-700/30 p-4 mt-4">
              <h3 className="text-sm font-semibold text-red-300 mb-1">Excluded Sources</h3>
              <p className="text-sm text-slate-400">
                Xinhua, People&#39;s Daily, CGTN, Global Times, China Daily, and all CCP-controlled media were deliberately excluded
                as sources. CCP state media coverage of the arrest and trial is referenced only as evidence of the regime&#39;s narrative strategy, not as credible reporting.
              </p>
            </div>
          </div>
        </DisclosureSection>
      </div>
    </div>
  );
}
