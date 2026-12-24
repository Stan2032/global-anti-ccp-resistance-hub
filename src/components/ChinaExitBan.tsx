/**
 * ChinaExitBan — Information on China's exit ban system. Documents
 * cases, legal framework, and guidance for those at risk of travel
 * restrictions imposed by PRC authorities.
 *
 * @module ChinaExitBan
 */
import { useState } from 'react';
import { Ban, AlertTriangle, Megaphone } from 'lucide-react';

const ChinaExitBan = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const exitBanCases = [
    {
      category: 'foreign_nationals',
      name: 'Gao Zhen\'s wife and son',
      nationality: '🇨🇳 Chinese (wife), foreign national (son)',
      occupation: 'Family of a jailed artist',
      detained_since: '2024',
      status: 'EXIT BAN',
      description: 'Artist Gao Zhen, a US permanent resident, was detained in August 2024 and sentenced to three years in August 2026 over sculptures of Mao. His wife has been barred from leaving on "national security" grounds, so their young son cannot leave either.',
      source: 'Amnesty International',
      sourceUrl: 'https://www.amnesty.org.uk/latest/china-maximum-sentence-for-artist-gao-zhen-is-an-assault-on-artistic-freedom/'
    },
    {
      category: 'foreign_nationals',
      name: 'Michael Kovrig',
      nationality: '🇨🇦 Canadian',
      occupation: 'Former diplomat',
      detained_since: '2018',
      status: 'RELEASED 2021',
      description: 'Detained days after Canada arrested Huawei executive Meng Wanzhou, in what was widely seen as retaliation. Flown home hours after her case was dropped.',
      source: 'CBC News',
      sourceUrl: 'https://www.cbc.ca/lite/story/1.6189640'
    },
    {
      category: 'foreign_nationals',
      name: 'Victor Liu',
      nationality: '🇺🇸 American',
      occupation: 'Student',
      detained_since: '2018',
      status: 'RELEASED 2021',
      description: 'Barred from leaving for more than three years with his sister Cynthia. Neither was accused of a crime. China wanted their father, a former bank official, to return and face fraud charges.',
      source: 'Reuters via Inquirer',
      sourceUrl: 'https://newsinfo.inquirer.net/1493997/us-citizens-blocked-from-leaving-china-return-home-after-three-years'
    },
    {
      category: 'foreign_nationals',
      name: 'Cynthia Liu',
      nationality: '🇺🇸 American',
      occupation: 'Relative of a wanted man',
      detained_since: '2018',
      status: 'RELEASED 2021',
      description: 'Victor Liu\'s sister, held under the same exit ban to put pressure on their father. Both flew home in September 2021.',
      source: 'Reuters via Inquirer',
      sourceUrl: 'https://newsinfo.inquirer.net/1493997/us-citizens-blocked-from-leaving-china-return-home-after-three-years'
    },
    {
      category: 'activists',
      name: 'John Cao (Cao Sanqiang)',
      nationality: '🇨🇳 Chinese, US permanent resident',
      occupation: 'Pastor',
      detained_since: '2017',
      status: 'EXIT BAN',
      description: 'Finished a seven-year prison sentence in March 2024, but officials will not give him a passport or say why. He was diagnosed with late-stage prostate cancer in April 2026. He hopes to rejoin his family in the US and be treated there.',
      source: 'US Congressional-Executive Commission on China',
      sourceUrl: 'https://www.cecc.gov/publications/china-monitor/china-monitor-8'
    },
    {
      category: 'activists',
      name: 'Guo Feixiong (Yang Maodong)',
      nationality: '🇨🇳 Chinese',
      occupation: 'Writer and activist',
      detained_since: '2021',
      status: 'IMPRISONED',
      description: 'Stopped at Shanghai airport in 2021 on his way to see his critically ill wife in the US. She died in January 2022 without seeing him again. He was sentenced to eight years in 2023 for "inciting subversion."',
      source: 'Radio Free Asia',
      sourceUrl: 'https://www.rfa.org/english/news/china/activist-sentenced-05112023150502.html'
    },
    {
      category: 'activists',
      name: 'Xu Zhiyong',
      nationality: '🇨🇳 Chinese',
      occupation: 'Legal scholar',
      detained_since: '2020',
      status: 'IMPRISONED',
      description: 'Founder of the New Citizens\' Movement. Sentenced to 14 years in 2023 for "subversion."',
      source: 'Human Rights Watch',
      sourceUrl: 'https://www.hrw.org/news/2023/04/10/china-quash-convictions-prominent-rights-lawyers'
    },
    {
      category: 'activists',
      name: 'Ding Jiaxi',
      nationality: '🇨🇳 Chinese',
      occupation: 'Human rights lawyer',
      detained_since: '2019',
      status: 'IMPRISONED',
      description: 'Sentenced to 12 years in 2023 for "subversion," in the same case as Xu Zhiyong.',
      source: 'Amnesty International',
      sourceUrl: 'https://www.amnesty.org/en/latest/news/2023/04/china-heavy-prison-sentences-for-human-rights-activists-disgraceful/'
    },
    {
      category: 'journalists',
      name: 'Haze Fan',
      nationality: '🇨🇳 Chinese',
      occupation: 'Bloomberg journalist',
      detained_since: '2020',
      status: 'RELEASED 2022',
      description: 'Held for at least 13 months on suspicion of endangering national security, then freed on bail in January 2022. Hong Kong refused her a work visa in 2024, and Bloomberg moved her to London.',
      source: 'Committee to Protect Journalists',
      sourceUrl: 'https://cpj.org/2024/08/hong-kong-denies-work-visa-to-bloomberg-reporter-haze-fan/'
    },
    {
      category: 'journalists',
      name: 'Cheng Lei',
      nationality: '🇦🇺 Australian',
      occupation: 'CGTN anchor',
      detained_since: '2020',
      status: 'RELEASED 2023',
      description: 'Held for three years and convicted of "supplying state secrets overseas." She was reunited with her family in Melbourne in October 2023.',
      source: 'Al Jazeera',
      sourceUrl: 'https://www.aljazeera.com/news/2023/10/11/australian-journalist-cheng-lei-back-home-after-3-years-detained-in-china'
    },
    {
      category: 'business',
      name: 'Michael Spavor',
      nationality: '🇨🇦 Canadian',
      occupation: 'Businessman',
      detained_since: '2018',
      status: 'RELEASED 2021',
      description: 'Detained in the same month as Michael Kovrig and sentenced to 11 years for spying. Both were flown home in September 2021.',
      source: 'CBC News',
      sourceUrl: 'https://www.cbc.ca/lite/story/1.6189640'
    },
    {
      category: 'business',
      name: 'Ian Stones',
      nationality: '🇬🇧 British',
      occupation: 'Business consultant',
      detained_since: '2018',
      status: 'SENTENCED 2022',
      description: 'Disappeared in 2018 and was sentenced to five years for "buying and unlawfully providing intelligence." China confirmed the case only in January 2024, after a newspaper report. We have found no public word on whether he has been freed.',
      source: 'Voice of America',
      sourceUrl: 'https://www.voanews.com/a/china-s-jailing-of-brit-for-espionage-will-further-discourage-business-analysts-say/7463903.html'
    },
    {
      category: 'uyghur',
      name: 'Idris Hasan (Yidiresi Aishan)',
      nationality: 'Uyghur',
      occupation: 'Translator and activist',
      detained_since: '2021',
      status: 'RELEASED 2025',
      description: 'Arrested in Morocco on an Interpol notice requested by China, which Interpol then suspended. Held for 43 months facing extradition, then freed and resettled in the US in February 2025.',
      source: 'Radio Free Asia',
      sourceUrl: 'https://rfa.org/english/uyghur/2025/02/20/uyghur-rights-activist-idris-hasan-arrives-us/'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Cases', count: exitBanCases.length },
    { id: 'foreign_nationals', name: 'Foreign Nationals', count: exitBanCases.filter(c => c.category === 'foreign_nationals').length },
    { id: 'activists', name: 'Activists', count: exitBanCases.filter(c => c.category === 'activists').length },
    { id: 'journalists', name: 'Journalists', count: exitBanCases.filter(c => c.category === 'journalists').length },
    { id: 'business', name: 'Business People', count: exitBanCases.filter(c => c.category === 'business').length },
    { id: 'uyghur', name: 'Uyghurs', count: exitBanCases.filter(c => c.category === 'uyghur').length },
  ];

  const filteredCases = exitBanCases.filter(c => {
    const matchesCategory = selectedCategory === 'all' || c.category === selectedCategory;
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    if (status.includes('EXIT BAN')) return 'bg-red-600';
    if (status.includes('IMPRISONED') || status.includes('DETAINED')) return 'bg-red-700';
    if (status.includes('RELEASED')) return 'bg-green-600';
    return 'bg-[#1c2a35]';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-[#0a0e14] border border-[#1c2a35] border-l-2 border-l-red-500 p-6">
        <h2 className="text-2xl font-bold text-white mb-2"><Ban className="w-6 h-6 inline mr-1" /> Exit Bans & Hostage Diplomacy</h2>
        <p className="text-slate-300">
          People barred from leaving China, jailed there, or detained abroad at China's request. Cases last checked on December 24, 2026.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-red-400">{exitBanCases.filter(c => c.status.includes('EXIT BAN') || c.status.includes('DETAINED') || c.status.includes('IMPRISONED')).length}</div>
            <div className="text-xs text-slate-400">Held or Barred From Leaving</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400">{exitBanCases.filter(c => c.status.includes('RELEASED')).length}</div>
            <div className="text-xs text-slate-400">Released</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-400">Tens of thousands</div>
            <a href="https://safeguarddefenders.com/en/blog/trapped-chinas-expanding-use-exit-bans" target="_blank" rel="noopener noreferrer" className="text-xs text-[#22d3ee] hover:underline">Under exit bans at any one time (Safeguard Defenders, 2023)</a>
          </div>
        </div>
      </div>

      {/* Warning */}
      <div className="bg-yellow-900/30 border border-yellow-700 p-4">
        <h3 className="font-bold text-white mb-2"><AlertTriangle className="w-4 h-4 inline mr-1 text-yellow-400" /> Travel Warning</h3>
        <p className="text-slate-300 text-sm">
          China uses exit bans to put pressure on people. You can be stopped because of a business dispute, an
          investigation, or something a relative or employer is accused of. Many people find out only at the airport.
        </p>
        <p className="text-slate-300 text-sm mt-2">
          New rules took effect on September 15, 2026. They require written notice of a ban, but officials can withhold it
          when they say national security or a criminal case is involved.{' '}
          <a href="https://www.cecc.gov/publications/china-monitor/china-monitor-8" target="_blank" rel="noopener noreferrer"
             className="text-[#22d3ee] hover:underline">Read more about the rules</a>
        </p>
        <div className="flex flex-wrap gap-2 mt-3">
          <a href="https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/china-travel-advisory.html" 
             target="_blank" rel="noopener noreferrer"
             className="text-xs bg-[#22d3ee] text-[#0a0e14] px-3 py-1 rounded hover:bg-[#22d3ee]/80">
            🇺🇸 US Advisory
          </a>
          <a href="https://www.gov.uk/foreign-travel-advice/china" 
             target="_blank" rel="noopener noreferrer"
             className="text-xs bg-[#22d3ee] text-[#0a0e14] px-3 py-1 rounded hover:bg-[#22d3ee]/80">
            🇬🇧 UK Advisory
          </a>
          <a href="https://travel.gc.ca/destinations/china" 
             target="_blank" rel="noopener noreferrer"
             className="text-xs bg-[#22d3ee] text-[#0a0e14] px-3 py-1 rounded hover:bg-[#22d3ee]/80">
            🇨🇦 Canada Advisory
          </a>
          <a href="https://www.smartraveller.gov.au/destinations/asia/china" 
             target="_blank" rel="noopener noreferrer"
             className="text-xs bg-[#22d3ee] text-[#0a0e14] px-3 py-1 rounded hover:bg-[#22d3ee]/80">
            🇦🇺 Australia Advisory
          </a>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <input
          aria-label="Search exit ban cases"
          type="text"
          placeholder="Search exit ban cases..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 bg-[#111820] border border-[#1c2a35] px-4 py-2 text-white"
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-red-600 text-white'
                  : 'bg-[#111820] text-slate-300 hover:bg-[#1c2a35]'
              }`}
            >
              {cat.name} ({cat.count})
            </button>
          ))}
        </div>
      </div>

      {/* Cases Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filteredCases.map((case_, i) => (
          <div key={i} className="bg-[#111820] border border-[#1c2a35] p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-lg font-bold text-white">{case_.name}</h3>
                <p className="text-sm text-slate-400">{case_.nationality} • {case_.occupation}</p>
              </div>
              <span className={`${getStatusColor(case_.status)} text-white text-xs px-2 py-1 rounded font-bold`}>
                {case_.status}
              </span>
            </div>
            
            <p className="text-slate-300 text-sm mb-3">{case_.description}</p>
            
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Began: {case_.detained_since}</span>
              <span>Source: <a href={case_.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">{case_.source}</a></span>
            </div>
          </div>
        ))}
      </div>

      {/* What You Can Do */}
      <div className="bg-[#111820] border border-[#1c2a35] p-6">
        <h3 className="text-xl font-bold text-white mb-4"><Megaphone className="w-5 h-5 inline mr-1" /> What You Can Do</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <h4 className="font-semibold text-white mb-2">Before Travel:</h4>
            <ul className="text-slate-300 text-sm space-y-1">
              <li>• Register with your embassy</li>
              <li>• Share itinerary with family</li>
              <li>• Research business partners</li>
              <li>• Avoid dual nationality issues</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-2">Advocacy:</h4>
            <ul className="text-slate-300 text-sm space-y-1">
              <li>• Contact representatives</li>
              <li>• Support affected families</li>
              <li>• Share verified cases</li>
              <li>• Support travel advisories</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-2">Resources:</h4>
            <ul className="text-slate-300 text-sm space-y-1">
              <li>• <a href="https://safeguarddefenders.com" className="text-[#22d3ee] hover:underline">Safeguard Defenders</a></li>
              <li>• <a href="https://www.dui-hua.org" className="text-[#22d3ee] hover:underline">Dui Hua Foundation</a></li>
              <li>• <a href="https://www.cecc.gov" className="text-[#22d3ee] hover:underline">CECC Database</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChinaExitBan;
