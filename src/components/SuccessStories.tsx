/**
 * SuccessStories — Documented cases where international pressure or
 * advocacy led to positive outcomes for victims of CCP repression.
 *
 * @module SuccessStories
 */
import { useState } from 'react';
import { Trophy, Lightbulb, Target } from 'lucide-react';

const SuccessStories = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Victories' },
    { id: 'sanctions', name: 'Sanctions' },
    { id: 'legislation', name: 'Legislation' },
    { id: 'closures', name: 'Closures' },
    { id: 'releases', name: 'Releases' },
    { id: 'awareness', name: 'Awareness' }
  ];

  const victories = [
    {
      title: 'Two Michaels Released',
      date: 'September 2021',
      category: 'releases',
      impact: 'HIGH',
      description: 'Michael Kovrig and Michael Spavor released after 1,000+ days of arbitrary detention in China, following resolution of Meng Wanzhou case.',
      outcome: 'Two Canadian citizens freed',
      lessons: 'International pressure and diplomatic coordination can secure releases'
    },
    {
      title: 'UFLPA Enacted',
      date: 'December 2021',
      category: 'legislation',
      impact: 'CRITICAL',
      description: 'Uyghur Forced Labor Prevention Act signed into law, presuming all goods from Xinjiang made with forced labor.',
      outcome: 'Major supply chain disruption for forced labor products',
      lessons: 'Bipartisan legislation possible on human rights issues'
    },
    {
      title: 'Huawei 5G Bans',
      date: '2020-2023',
      category: 'closures',
      impact: 'CRITICAL',
      description: 'Multiple countries banned Huawei from 5G networks: UK, Australia, Sweden, Japan, Canada, and others.',
      outcome: 'Reduced CCP access to critical infrastructure',
      lessons: 'Security concerns can override economic interests'
    },
    {
      title: 'Confucius Institute Closures',
      date: '2019-2024',
      category: 'closures',
      impact: 'HIGH',
      description: '100+ Confucius Institutes closed at US universities, with similar closures in Europe and Australia.',
      outcome: 'Reduced CCP academic influence',
      lessons: 'Transparency requirements effective at exposing influence operations'
    },
    {
      title: 'Coordinated Magnitsky Sanctions',
      date: 'March 2021',
      category: 'sanctions',
      impact: 'HIGH',
      description: 'US, UK, EU, and Canada simultaneously sanctioned Chinese officials for Xinjiang abuses.',
      outcome: 'First coordinated Western sanctions on China for human rights',
      lessons: 'IPAC coordination enables synchronized action'
    },
    {
      title: 'UN Xinjiang Report',
      date: 'August 2022',
      category: 'awareness',
      impact: 'CRITICAL',
      description: 'UN OHCHR released report finding "serious human rights violations" that "may constitute crimes against humanity."',
      outcome: 'Official UN documentation of abuses',
      lessons: 'Persistent advocacy can achieve institutional recognition'
    },
    {
      title: 'Genocide Declarations',
      date: '2021-2022',
      category: 'legislation',
      impact: 'CRITICAL',
      description: 'The US government and the parliaments of Canada, the Netherlands, the UK, Lithuania and France, plus the Czech Senate, called the treatment of Uyghurs genocide. Belgium’s parliament warned of a “serious risk of genocide”.',
      outcome: 'Official recognition, though most of these votes do not bind governments',
      lessons: 'Parliamentary motions can establish historical record',
      sources: [
        'https://www.rfa.org/english/news/uyghur/genocide-declarations-06152021171101.html',
        'https://www.rfa.org/english/news/uyghur/french-parliament-01202022172111.html',
      ]
    },
    {
      title: 'Police Station Closures',
      date: '2022-2024',
      category: 'closures',
      impact: 'HIGH',
      description: 'Following Safeguard Defenders report, multiple countries closed CCP overseas police stations.',
      outcome: 'The Netherlands and Ireland ordered stations shut, and the FBI made arrests in New York',
      lessons: 'Investigative journalism drives government action',
      sources: [
        'https://www.rfa.org/english/news/china/police-service-station-concern-11072022041158.html',
        'https://www.brookings.edu/articles/chinas-overseas-police-stations-an-imminent-security-threat',
      ]
    },
    {
      title: 'Hong Kong BN(O) Visa',
      date: 'January 2021',
      category: 'legislation',
      impact: 'HIGH',
      description: 'UK opened a route to settlement and citizenship for Hong Kong BN(O) status holders and their families.',
      outcome: '187,552 visas granted by June 2026, and 39,629 people granted settlement',
      lessons: 'Immigration policy can provide refuge for persecuted',
      sources: [
        'https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-come-to-the-uk-via-safe-and-legal-humanitarian-routes',
      ]
    },
    {
      title: 'TikTok Government Bans',
      date: '2023-2024',
      category: 'closures',
      impact: 'MEDIUM',
      description: 'US, UK, EU, Canada, Australia banned TikTok on government devices; India banned entirely.',
      outcome: 'Reduced data security risks for officials',
      lessons: 'Security agencies can drive policy change'
    },
    {
      title: 'Nathan Law Granted Asylum',
      date: 'April 2021',
      category: 'releases',
      impact: 'MEDIUM',
      description: 'UK granted asylum to Hong Kong activist Nathan Law, defying CCP pressure.',
      outcome: 'Safe haven for prominent activist',
      lessons: 'Western countries can provide protection despite CCP threats'
    },
    {
      title: 'Lithuania Taiwan Office',
      date: 'November 2021',
      category: 'awareness',
      impact: 'HIGH',
      description: 'Lithuania allowed Taiwan to open a representative office using the “Taiwanese” name, defying China. In September 2026 Lithuania reportedly asked for the name to be changed; Taiwan says it has no plans to do so.',
      outcome: 'Diplomatic breakthrough for Taiwan, now under pressure',
      lessons: 'Small countries can lead on principled positions',
      sources: [
        'https://focustaiwan.tw/politics/202611100009',
        'https://www.lrt.lt/en/news-in-english/19/3109087/lithuania-asked-taiwan-s-vilnius-office-to-change-its-name-report-says',
      ]
    },
    {
      title: 'Ilham Tohti Sakharov Prize',
      date: 'October 2019',
      category: 'awareness',
      impact: 'MEDIUM',
      description: 'European Parliament awarded Sakharov Prize to imprisoned Uyghur economist Ilham Tohti.',
      outcome: 'International recognition of Uyghur cause',
      lessons: 'Awards keep attention on political prisoners'
    },
    {
      title: 'CHIPS Act Passed',
      date: 'August 2022',
      category: 'legislation',
      impact: 'CRITICAL',
      description: 'US CHIPS and Science Act provides $52B for domestic semiconductor production, reducing China dependence.',
      outcome: 'Major reshoring of critical technology',
      lessons: 'Economic security legislation can pass with bipartisan support'
    },
    {
      title: 'Export Controls on AI Chips',
      date: 'October 2022',
      category: 'sanctions',
      impact: 'CRITICAL',
      description: 'US imposed sweeping export controls on advanced semiconductors and AI chips to China. In January 2026 it loosened them, allowing licensed sales of Nvidia’s H200 chip.',
      outcome: 'China’s access to the most advanced chips restricted, then partly reopened',
      lessons: 'Technology controls can be effective leverage',
      sources: [
        'https://securityandtechnology.org/virtual-library/primer/a-changing-export-control-landscape/',
        'https://qz.com/how-nvidias-ai-chips-reached-china-despite-us-export-controls',
      ]
    },
    {
      title: 'Jimmy Lai Case Global Attention',
      date: 'December 2025 – February 2026',
      category: 'awareness',
      impact: 'CRITICAL',
      description: "Jimmy Lai's trial, conviction, and 20-year sentence drew unprecedented global condemnation from world leaders, UN experts, and press freedom organizations.",
      outcome: 'Massive international spotlight on Hong Kong repression',
      lessons: 'High-profile cases can galvanize global attention'
    },
    {
      title: 'EU Foreign Lobbying Rules Move Forward',
      date: 'December 2026',
      category: 'legislation',
      impact: 'MEDIUM',
      description: 'EU governments agreed a negotiating position on a law that would make lobbyists for non-EU governments register. It covers every non-EU country, not only China.',
      outcome: 'Not law yet: talks with the European Parliament come next',
      lessons: 'Transparency rules can take years to agree',
      sources: [
        'https://data.consilium.europa.eu/doc/document/ST-16794-2026-INIT/en/pdf',
        'https://agenceurope.eu/en/bulletin/article/13995/22/eu-council-adopts-position-on-transparency-of-interest-representation-activities-carried-out-on-behalf-of-third-countries',
      ]
    },
    {
      title: 'Australia FITS Act',
      date: 'June 2018',
      category: 'legislation',
      impact: 'HIGH',
      description: 'Australia passed the Foreign Influence Transparency Scheme Act, modelled on the US Foreign Agents Registration Act.',
      outcome: 'Lobbyists for foreign governments must register',
      lessons: 'Early action can set precedent for allies',
      sources: [
        'https://en.wikipedia.org/wiki/Foreign_Influence_Transparency_Scheme_Act_2018',
      ]
    },
    {
      title: 'Chen Guangcheng Escape',
      date: 'April 2012',
      category: 'releases',
      impact: 'HIGH',
      description: 'Blind lawyer Chen Guangcheng escaped house arrest and reached the US Embassy, and was later allowed to leave for the United States.',
      outcome: 'Prominent dissident freed, continues advocacy',
      lessons: 'Individual courage combined with diplomatic support can succeed'
    },
    {
      title: 'Hikvision/Dahua Entity List',
      date: 'October 2019',
      category: 'sanctions',
      impact: 'HIGH',
      description: 'US added Hikvision, Dahua, and other surveillance companies to Entity List for Xinjiang abuses.',
      outcome: 'Restricted access to US technology',
      lessons: 'Export controls can target surveillance enablers'
    },
    {
      title: 'IPAC Formation',
      date: 'June 2020',
      category: 'awareness',
      impact: 'HIGH',
      description: 'Inter-Parliamentary Alliance on China formed by lawmakers from several democracies. Its November 2026 summit brought together 52 lawmakers from 30 countries.',
      outcome: 'Coordinated cross-border legislative action',
      lessons: 'Parliamentary networks amplify individual efforts',
      sources: [
        'https://www.rfa.org/english/news/china/parliamentary-alliance-06082020100310.html',
        'https://www.ipac.global/',
      ]
    },
    {
      title: 'Apple Daily Archives Preserved',
      date: '2021-2022',
      category: 'awareness',
      impact: 'MEDIUM',
      description: 'Despite forced closure, Apple Daily archives preserved by activists and institutions worldwide.',
      outcome: 'Historical record of Hong Kong press freedom preserved',
      lessons: 'Digital preservation can defeat censorship'
    },
    {
      title: 'Uyghur Tribunal Verdict',
      date: 'December 2021',
      category: 'awareness',
      impact: 'HIGH',
      description: 'Independent Uyghur Tribunal in London found China guilty of genocide against Uyghurs.',
      outcome: 'Detailed legal findings documenting atrocities',
      lessons: "People's tribunals can establish facts when official bodies fail"
    },
    {
      title: 'Hong Kong 47 Global Solidarity',
      date: '2021-2024',
      category: 'awareness',
      impact: 'HIGH',
      description: 'Worldwide solidarity campaigns for Hong Kong 47 defendants kept international attention on case.',
      outcome: 'Sustained pressure on CCP throughout lengthy trial',
      lessons: 'Sustained campaigns maintain pressure over years'
    },
    {
      title: 'Safeguard Defenders 110 Report',
      date: 'September–December 2022',
      category: 'awareness',
      impact: 'CRITICAL',
      description: 'Two NGO reports exposed at least 102 CCP overseas police stations in 53 countries, triggering investigations.',
      outcome: '14 countries launched investigations, and some ordered stations shut',
      lessons: 'Investigative NGO work can drive government action',
      sources: [
        'https://www.brookings.edu/articles/chinas-overseas-police-stations-an-imminent-security-threat',
        'https://safeguarddefenders.com/en/blog/patrol-and-persuade-follow-110-overseas-investigation',
      ]
    }
  ];

  const filteredVictories = selectedCategory === 'all' 
    ? victories 
    : victories.filter(v => v.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-[#0a0e14] border border-[#1c2a35] border-l-2 border-l-green-500 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="w-10 h-10 text-green-400" />
          <div>
            <h2 className="text-2xl font-bold text-white">Victories Against CCP Influence</h2>
            <p className="text-slate-300">Documenting successful resistance efforts worldwide</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">{victories.length}</div>
            <div className="text-xs text-slate-400">Documented Victories</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#22d3ee]">7+</div>
            <div className="text-xs text-slate-400">Genocide Declarations</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">100+</div>
            <div className="text-xs text-slate-400">CI Closures</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#22d3ee]">10+</div>
            <div className="text-xs text-slate-400">Countries Acting</div>
          </div>
        </div>
      </div>

      {/* Why This Matters */}
      <div className="bg-[#111820] border border-[#1c2a35] p-4">
        <h3 className="text-[#22d3ee] font-semibold mb-2 flex items-center gap-2"><Lightbulb className="w-5 h-5" /> Why Document Victories?</h3>
        <p className="text-slate-300 text-sm">
          Tracking successes helps activists understand what works, maintains morale, and provides 
          templates for future campaigns. Every victory proves that resistance is not futile.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter victories by type">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            aria-pressed={selectedCategory === cat.id}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              selectedCategory === cat.id
                ? 'bg-green-600 text-white'
                : 'bg-[#111820] text-slate-300 hover:bg-[#1c2a35]'
            }`}
          >
            {cat.name}
            {cat.id !== 'all' && (
              <span className="ml-1 text-xs opacity-70">
                ({victories.filter(v => v.category === cat.id).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Victories List */}
      <div className="space-y-4">
        {filteredVictories.map((victory, i) => (
          <div key={i} className="bg-[#111820] border border-[#1c2a35] p-6">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-xl font-bold text-white">{victory.title}</h3>
                <span className="text-slate-400 text-sm">{victory.date}</span>
              </div>
              <span className={`text-xs px-3 py-1 rounded-full ${
                victory.impact === 'CRITICAL' ? 'bg-green-900/50 text-green-300 border border-green-700' :
                victory.impact === 'HIGH' ? 'bg-[#111820]/50 text-[#22d3ee] border border-[#1c2a35]' :
                'bg-[#111820] text-slate-300 border border-[#1c2a35]'
              }`}>
                {victory.impact} IMPACT
              </span>
            </div>
            
            <p className="text-slate-300 mb-4">{victory.description}</p>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-900/20 border border-green-800 p-3">
                <span className="text-green-400 text-xs font-semibold">OUTCOME</span>
                <p className="text-slate-300 text-sm mt-1">{victory.outcome}</p>
              </div>
              <div className="bg-[#111820] border border-[#1c2a35] p-3">
                <span className="text-[#22d3ee] text-xs font-semibold">LESSONS LEARNED</span>
                <p className="text-slate-300 text-sm mt-1">{victory.lessons}</p>
              </div>
            </div>
            {victory.sources && (
              <p className="mt-3 text-sm text-slate-400">
                Sources:{' '}
                {victory.sources.map((url, n) => (
                  <a key={url} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${victory.title}, source ${n + 1}`} className="mr-3 text-[#22d3ee] hover:underline">
                    source {n + 1}
                  </a>
                ))}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="bg-[#0a0e14] border border-[#1c2a35] border-l-2 border-l-green-500 p-6">
        <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2"><Target className="w-5 h-5" /> Help Create More Victories</h3>
        <p className="text-slate-300 mb-4">
          Every victory started with individuals taking action. You can contribute to the next success story.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="/take-action" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 text-sm font-medium">
            Take Action Now
          </a>
          <a href="/take-action" className="bg-[#22d3ee] hover:bg-[#22d3ee]/80 text-[#0a0e14] px-4 py-2 text-sm font-medium">
            Join a Campaign
          </a>
          <a href="/directory" className="bg-[#22d3ee] hover:bg-[#22d3ee]/80 text-[#0a0e14] px-4 py-2 text-sm font-medium">
            Find Organizations
          </a>
        </div>
      </div>
    </div>
  );
};

export default SuccessStories;
