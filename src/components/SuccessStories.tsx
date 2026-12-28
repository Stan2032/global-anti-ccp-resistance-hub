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
      description: 'Canadians Michael Kovrig and Michael Spavor were released after more than 1,000 days of arbitrary detention in China, hours after Huawei executive Meng Wanzhou reached a deal with US prosecutors. China denied a link.',
      outcome: 'Two Canadian citizens freed',
      lessons: 'International pressure and diplomatic coordination can secure releases',
      sources: [
        'https://www.rfa.org/english/news/china/canada-huawei-hostages-09252021095333.html',
        'https://www.cbc.ca/news/politics/spavor-kovrig-return-1.6189516',
      ]
    },
    {
      title: 'UFLPA Enacted',
      date: 'December 2021',
      category: 'legislation',
      impact: 'CRITICAL',
      description: 'The Uyghur Forced Labor Prevention Act was signed into law. It bars goods from Xinjiang from the US unless importers can show they were not made with forced labor.',
      outcome: '190 companies are on the ban list as of October 2026',
      lessons: 'Bipartisan legislation possible on human rights issues',
      sources: [
        'https://www.aljazeera.com/economy/2023/8/1/us-blacklists-two-chinese-firms-over-uighur-forced-labour-accusations',
        'https://www.dhs.gov/uflpa-entity-list',
      ]
    },
    {
      title: 'Huawei 5G Bans',
      date: '2020-2023',
      category: 'closures',
      impact: 'CRITICAL',
      description: 'The US, UK, Canada, Australia, New Zealand, Japan and Sweden banned or effectively shut Huawei out of their 5G networks. By August 2024, 11 EU countries had restricted high-risk suppliers.',
      outcome: 'Reduced CCP access to critical infrastructure',
      lessons: 'Security concerns can override economic interests',
      sources: [
        'https://www.cfr.org/backgrounders/chinas-huawei-threat-us-national-security',
        'https://www.euronews.com/next/2024/08/12/eleven-eu-countries-took-5g-security-measures-to-ban-huawei-zte',
      ]
    },
    {
      title: 'Confucius Institute Closures',
      date: '2019-2023',
      category: 'closures',
      impact: 'HIGH',
      description: 'The US had 96 Confucius Institutes in 2019. All but five had closed by 2023, the Government Accountability Office found. Some universities in Europe and Australia also closed theirs.',
      outcome: 'Reduced CCP academic influence',
      lessons: 'Transparency requirements effective at exposing influence operations',
      sources: [
        'https://www.thestandard.com.hk/china/article/209975/Chinas-Confucius-Institutes-Are-Disappearing-From-US-Campuses',
      ]
    },
    {
      title: 'Coordinated Magnitsky Sanctions',
      date: 'March 2021',
      category: 'sanctions',
      impact: 'HIGH',
      description: 'US, UK, EU, and Canada simultaneously sanctioned Chinese officials for Xinjiang abuses.',
      outcome: 'Four allies acted on the same day',
      lessons: 'Sanctions are harder to dismiss when allies act together',
      sources: [
        'https://home.treasury.gov/news/press-releases/jy0070',
        'https://www.gov.uk/government/news/uk-sanctions-perpetrators-of-gross-human-rights-violations-in-xinjiang-alongside-eu-canada-and-us',
      ]
    },
    {
      title: 'UN Xinjiang Report',
      date: 'August 2022',
      category: 'awareness',
      impact: 'CRITICAL',
      description: 'The UN human rights office found that “serious human rights violations” had been committed in Xinjiang, and that they “may constitute international crimes, in particular crimes against humanity”.',
      outcome: 'Official UN documentation of abuses',
      lessons: 'Persistent advocacy can achieve institutional recognition',
      sources: [
        'https://www.rfa.org/english/news/uyghur/bachelet-report-08312022172403.html',
        'https://www.hrw.org/news/2022/09/01/china-new-un-report-alleges-crimes-against-humanity',
      ]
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
      date: '2020-2023',
      category: 'closures',
      impact: 'MEDIUM',
      description: 'The US, UK, Canada, Australia and the main EU institutions banned TikTok on official devices. India banned the app entirely in 2020. In July 2026 the US Justice Department said the federal ban no longer applies, because a mostly American-owned venture now runs TikTok in the US.',
      outcome: 'Fewer data security risks for officials, though the US ban has lapsed',
      lessons: 'Security agencies can drive policy change',
      sources: [
        'https://www.pbs.org/newshour/world/these-countries-have-already-banned-tiktok',
        'https://www.euronews.com/2025/01/17/which-countries-have-banned-tiktok-cybersecurity-data-privacy-espionage-fears',
        'https://www.cbsnews.com/news/doj-tiktok-on-federal-devices-trump/',
      ]
    },
    {
      title: 'Nathan Law Granted Asylum',
      date: 'April 2021',
      category: 'releases',
      impact: 'MEDIUM',
      description: 'UK granted asylum to Hong Kong activist Nathan Law, defying CCP pressure.',
      outcome: 'Safe haven for prominent activist',
      lessons: 'Western countries can provide protection despite CCP threats',
      sources: [
        'https://www.aljazeera.com/news/2021/4/8/hong-kong-democracy-activist-granted-asylum-in-the-uk',
      ]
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
      lessons: 'Awards keep attention on political prisoners',
      sources: [
        'https://www.rfa.org/english/news/uyghur/sakharov-10242019150117.html',
        'https://www.aljazeera.com/news/2019/12/18/jailed-uighur-economist-ilham-tohti-receives-sakharov-prize',
      ]
    },
    {
      title: 'CHIPS Act Passed',
      date: 'August 2022',
      category: 'legislation',
      impact: 'CRITICAL',
      description: 'The US CHIPS and Science Act set aside $39 billion to help companies build and expand chip factories in the US.',
      outcome: '$13.1 billion paid out by April 2026, about 42% of the money awarded',
      lessons: 'Economic security legislation can pass with bipartisan support',
      sources: [
        'https://www.everycrsreport.com/reports/R49031.html',
        'https://files.gao.gov/reports/GAO-26-109121/index.html',
      ]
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
      description: 'The US, UK, EU, Australia and the UN human rights chief criticized the 20-year sentence given to publisher Jimmy Lai. He is still in custody.',
      outcome: 'The US, UK and EU called for his release',
      lessons: 'High-profile cases can galvanize global attention',
      sources: [
        'https://www.hrw.org/news/2026/02/09/hong-kong-publisher-jimmy-lai-sentenced-to-20-years',
        'https://www.aljazeera.com/news/2026/2/10/evil-deeds-hong-kong-leader-praises-lengthy-jail-sentence-for-jimmy-lai',
      ]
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
      outcome: 'Allowed to leave with his family on May 19, 2012',
      lessons: 'Individual courage combined with diplomatic support can succeed',
      sources: [
        'https://www.hrw.org/world-report/2013/country-chapters/china-and-tibet',
        'https://www.cecc.gov/publications/newsletters/china-human-rights-and-rule-of-law-update-no-2-may-18-2012',
      ]
    },
    {
      title: 'Hikvision/Dahua Entity List',
      date: 'October 2019',
      category: 'sanctions',
      impact: 'HIGH',
      description: 'US added Hikvision, Dahua, and other surveillance companies to Entity List for Xinjiang abuses.',
      outcome: 'Restricted access to US technology',
      lessons: 'Export controls can target surveillance enablers',
      sources: [
        'https://www.rfa.org/english/news/uyghur/blacklist-10082019150829.html',
        'https://www.govinfo.gov/content/pkg/FR-2019-10-09/html/2019-22210.htm',
      ]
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
      date: 'June 2021',
      category: 'awareness',
      impact: 'MEDIUM',
      description: 'After Apple Daily was forced to close, anonymous volunteers copied its articles to a blockchain archive that is hard to censor.',
      outcome: 'About 5,000 items saved within days of the closure',
      lessons: 'Digital preservation can defeat censorship',
      sources: [
        'https://www.theblock.co/post/109481/hong-kong-apple-daily-blockchain-government-shutdown',
        'https://www.thestandard.com.hk/breaking-news/section/4/175356/Cyber-activists-preserve-Apple-Daily-content-in-digital-repository',
      ]
    },
    {
      title: 'Uyghur Tribunal Verdict',
      date: 'December 2021',
      category: 'awareness',
      impact: 'HIGH',
      description: 'The Uyghur Tribunal, an independent panel in London with no state backing, found that China had committed genocide against Uyghurs.',
      outcome: 'Detailed legal findings documenting atrocities',
      lessons: "People's tribunals can establish facts when official bodies fail",
      sources: [
        'https://www.rfa.org/english/news/uyghur/tribunal-ruling-12092021063715.html',
      ]
    },
    {
      title: 'Hong Kong 47 Global Solidarity',
      date: 'November 2024',
      category: 'awareness',
      impact: 'HIGH',
      description: 'The US, UK, Australia and the UN condemned the sentencing of 45 Hong Kong democrats, and the European Parliament called for sanctions on Hong Kong officials.',
      outcome: 'Calls for sanctions followed. Hong Kong’s top court will hear an appeal by 11 of them in April 2027',
      lessons: 'Sustained campaigns maintain pressure over years',
      sources: [
        'https://www.rfa.org/english/china/2024/11/19/china-hong-kong-45-democrats-sentences-reaction/',
        'https://www.hongkongwatch.org/all-posts/2024/11/28/european-parliament-passes-resolution-following-hong-kong-47-sentencing-calling-for-targeted-sanctions-on-hong-kong-officials',
      ]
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
            <div className="text-2xl font-bold text-yellow-400">90+</div>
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
