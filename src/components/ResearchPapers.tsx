/**
 * ResearchPapers — Searchable collection of academic papers, reports,
 * and policy briefs on CCP human rights issues.
 *
 * @module ResearchPapers
 */
import React, { useState } from 'react';
import { BookOpen, Search, FileText, MailX, PenLine } from 'lucide-react';

interface ResearchPaper {
  id: number;
  title: string;
  authors: string[];
  year: number;
  category: string;
  type: string;
  /** Length of the linked document. Left out for web reports and collections. */
  pages?: number;
  abstract: string;
  url: string;
  tags: string[];
  featured: boolean;
}

const ResearchPapers = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const papers: ResearchPaper[] = [
    {
      id: 1,
      title: 'The Uyghur Genocide: An Examination of China\'s Breaches of the 1948 Genocide Convention',
      authors: ['Newlines Institute for Strategy and Policy', 'Raoul Wallenberg Centre for Human Rights'],
      year: 2021,
      category: 'genocide',
      type: 'Legal Analysis',
      pages: 55,
      abstract: 'The first independent expert application of the 1948 Genocide Convention to the ongoing treatment of the Uyghurs in China.',
      url: 'https://newlinesinstitute.org/uyghurs/the-uyghur-genocide-an-examination-of-chinas-breaches-of-the-1948-genocide-convention/',
      tags: ['Uyghur', 'Genocide', 'International Law', 'Convention'],
      featured: true
    },
    {
      id: 2,
      title: 'Uyghurs for Sale: \'Re-education\', Forced Labour and Surveillance Beyond Xinjiang',
      authors: ['Australian Strategic Policy Institute (ASPI)'],
      year: 2020,
      category: 'forced-labor',
      type: 'Research Report',
      abstract: 'Traces the transfer of Uyghur workers to factories across China that are in the supply chains of at least 82 well-known brands. The link goes to ASPI\'s own summary.',
      url: 'https://www.aspistrategist.org.au/aspis-decades-uyghurs-for-sale/',
      tags: ['Forced Labor', 'Supply Chain', 'Corporate Accountability'],
      featured: true
    },
    {
      id: 3,
      title: 'Out of Sight, Not Out of Reach: The Global Scale and Scope of Transnational Repression',
      authors: ['Freedom House'],
      year: 2021,
      category: 'transnational',
      type: 'Research Report',
      pages: 76,
      abstract: 'Global survey of how governments pursue exiles and diaspora communities abroad. It counts 214 cases originating from China, more than from any other country.',
      url: 'https://www.ecoi.net/en/file/local/2045035/Complete_FH_TransnationalRepressionReport2021_rev020221.pdf',
      tags: ['Transnational Repression', 'Diaspora', 'Surveillance'],
      featured: true
    },
    {
      id: 4,
      title: '110 Overseas: Chinese Transnational Policing Gone Wild',
      authors: ['Safeguard Defenders'],
      year: 2022,
      category: 'transnational',
      type: 'Investigative Report',
      pages: 21,
      abstract: 'First report documenting China\'s police-run overseas "service centers": at least 54 of them, across five continents.',
      url: 'https://safeguarddefenders.com/sites/default/files/pdf/110%20Overseas%20%28v5%29.pdf',
      tags: ['Police Stations', 'Transnational', 'Investigation'],
      featured: true
    },
    {
      id: 5,
      title: 'China Cables',
      authors: ['International Consortium of Investigative Journalists (ICIJ)'],
      year: 2019,
      category: 'genocide',
      type: 'Leaked Documents',
      abstract: 'Leaked classified Chinese government documents revealing the operations manual for running mass detention camps.',
      url: 'https://www.icij.org/investigations/china-cables/',
      tags: ['Leaked Documents', 'Detention', 'Evidence'],
      featured: true
    },
    {
      id: 6,
      title: 'Dismantling a Free Society: Hong Kong One Year after the National Security Law',
      authors: ['Human Rights Watch'],
      year: 2021,
      category: 'hongkong',
      type: 'Web Report',
      abstract: 'How the National Security Law eroded freedom of expression, association and assembly in Hong Kong in its first year.',
      url: 'https://www.hrw.org/feature/2021/06/25/dismantling-free-society/hong-kong-one-year-after-national-security-law',
      tags: ['Hong Kong', 'NSL', 'Human Rights', 'Legal'],
      featured: false
    },
    {
      id: 7,
      title: 'Xinjiang Police Files',
      authors: ['Dr. Adrian Zenz', 'Victims of Communism Memorial Foundation', 'International Consortium of Investigative Journalists (ICIJ)'],
      year: 2022,
      category: 'genocide',
      type: 'Leaked Documents',
      abstract: 'Leak of thousands of images and documents from the police of two Xinjiang counties, including mug shots of more than 2,800 detainees. The link goes to ICIJ\'s report on the files.',
      url: 'https://www.icij.org/investigations/china-cables/xinjiang-police-files-uyghur-mugshots-detention/',
      tags: ['Leaked Documents', 'Police Files', 'Evidence', 'Photos'],
      featured: true
    },
    {
      id: 8,
      title: 'Separated from Their Families, Hidden from the World: China\'s Vast System of Colonial Boarding Schools Inside Tibet',
      authors: ['Tibet Action Institute'],
      year: 2021,
      category: 'tibet',
      type: 'Research Report',
      pages: 61,
      abstract: 'Estimates that about 800,000 Tibetan children aged six to 18, or 78% of Tibetan students, live in state-run boarding schools.',
      url: 'https://www.atc.org.au/wp-content/uploads/2022/01/Colonial_Boarding_School_Report_2021_TAI.pdf',
      tags: ['Tibet', 'Boarding Schools', 'Education', 'Children'],
      featured: false
    },
    {
      id: 9,
      title: 'Gaming Public Opinion: The CCP\'s Increasingly Sophisticated Cyber-Enabled Influence Operations',
      authors: ['Australian Strategic Policy Institute (ASPI)'],
      year: 2023,
      category: 'influence',
      type: 'Research Report',
      abstract: 'Assesses covert networks of fake social media accounts run from China, including the Spamouflage network. The link goes to the authors\' summary.',
      url: 'https://www.aspistrategist.org.au/ccps-increasingly-sophisticated-cyber-enabled-influence-operation/',
      tags: ['Influence Operations', 'Social Media', 'Propaganda'],
      featured: false
    },
    {
      id: 10,
      title: 'Hide and Seek: China\'s Extradition Problem',
      authors: ['Safeguard Defenders'],
      year: 2022,
      category: 'transnational',
      type: 'Research Report',
      pages: 125,
      abstract: 'Examines China\'s extradition treaties and how it pursues people in other countries.',
      url: 'https://safeguarddefenders.com/sites/default/files/pdf/Hide%20and%20Seek_0.pdf',
      tags: ['Extradition', 'Treaties', 'Policing'],
      featured: false
    },
    {
      id: 11,
      title: 'Uyghur Tribunal Judgment',
      authors: ['Uyghur Tribunal'],
      year: 2021,
      category: 'genocide',
      type: 'Legal Judgment',
      pages: 347,
      abstract: 'Judgment of an independent people\'s tribunal, which has no legal force. It found that China committed genocide against the Uyghurs through measures to prevent births. The link goes to the September 2022 edition with appendices.',
      url: 'https://www.utjd.org/uyghurtribunal/wp-content/uploads/2022/09/UYGHUR-TRIBUNAL-Judgment-2022.09.20.pdf',
      tags: ['Tribunal', 'Genocide', 'Legal', 'Judgment'],
      featured: true
    },
    {
      id: 12,
      title: 'The Architecture of Repression: Unpacking Xinjiang\'s Governance',
      authors: ['Australian Strategic Policy Institute (ASPI)'],
      year: 2021,
      category: 'genocide',
      type: 'Research Report',
      pages: 82,
      abstract: 'Maps the party and government bodies that run the crackdown in Xinjiang, by Vicky Xiuzhong Xu, James Leibold and Daria Impiombato.',
      url: 'https://s3-ap-southeast-2.amazonaws.com/ad-aspi/2021-10/The%20architecture%20of%20repression-v3.pdf',
      tags: ['Governance', 'Policing', 'Surveillance', 'Administration'],
      featured: false
    },
    {
      id: 13,
      title: 'Judgment of the Independent Tribunal into Forced Organ Harvesting from Prisoners of Conscience in China',
      authors: ['China Tribunal'],
      year: 2020,
      category: 'human-rights',
      type: 'Tribunal Judgment',
      pages: 562,
      abstract: 'Full judgment, with appendices, of an independent people\'s tribunal on forced organ harvesting from prisoners of conscience in China. A summary was released in June 2019.',
      url: 'https://chinatribunal.com/final-judgment/',
      tags: ['Organ Harvesting', 'Falun Gong', 'Tribunal'],
      featured: false
    },
    {
      id: 14,
      title: '"They Don\'t Understand the Fear We Have": How China\'s Long Reach of Repression Undermines Academic Freedom at Australia\'s Universities',
      authors: ['Human Rights Watch'],
      year: 2021,
      category: 'influence',
      type: 'Research Report',
      pages: 110,
      abstract: 'How fear of Chinese government surveillance and reprisals leads students and academics at Australian universities to censor themselves.',
      url: 'https://www.hrw.org/report/2021/06/30/they-dont-understand-fear-we-have/how-chinas-long-reach-repression-undermines',
      tags: ['Academic Freedom', 'Universities', 'Influence'],
      featured: false
    },
    {
      id: 15,
      title: 'In Plain Sight: Beijing\'s Unrestricted Network of Foreign Influence in Canada',
      authors: ['Alliance Canada Hong Kong'],
      year: 2021,
      category: 'transnational',
      type: 'Research Report',
      pages: 43,
      abstract: 'Covers political influence, surveillance and intimidation, control of information, and academic influence in Canada. It calls for a foreign influence registry.',
      url: 'https://foreigninterferencecommission.ca/fileadmin/foreign_interference_commission/Documents/Exhibits_and_Presentations/Exhibits/HRC0000008.pdf',
      tags: ['Canada', 'United Front', 'Foreign Influence'],
      featured: false
    }
  ];

  const categories = [
    { id: 'all', name: 'All Papers', count: papers.length },
    { id: 'genocide', name: 'Uyghur Genocide', count: papers.filter(p => p.category === 'genocide').length },
    { id: 'transnational', name: 'Transnational Repression', count: papers.filter(p => p.category === 'transnational').length },
    { id: 'forced-labor', name: 'Forced Labor', count: papers.filter(p => p.category === 'forced-labor').length },
    { id: 'hongkong', name: 'Hong Kong', count: papers.filter(p => p.category === 'hongkong').length },
    { id: 'tibet', name: 'Tibet', count: papers.filter(p => p.category === 'tibet').length },
    { id: 'influence', name: 'Influence Operations', count: papers.filter(p => p.category === 'influence').length },
    { id: 'human-rights', name: 'Human Rights', count: papers.filter(p => p.category === 'human-rights').length }
  ];

  const filteredPapers = papers.filter(paper => {
    const matchesCategory = selectedCategory === 'all' || paper.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.authors.some(a => a.toLowerCase().includes(searchQuery.toLowerCase())) ||
      paper.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPapers = papers.filter(p => p.featured);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-[#0a0e14] border border-[#1c2a35] border-l-2 border-l-emerald-500 p-6">
        <div className="flex items-center mb-4">
          <BookOpen className="w-8 h-8 text-emerald-400" />
          <div>
            <h2 className="text-2xl font-bold text-white">Research Papers & Reports</h2>
            <p className="text-slate-400">Academic research, investigative reports, and legal analyses</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="bg-[#111820]/50 p-3 text-center">
            <div className="text-2xl font-bold text-emerald-400">{papers.length}</div>
            <div className="text-xs text-slate-400">Reports</div>
          </div>
          <div className="bg-[#111820]/50 p-3 text-center">
            <div className="text-2xl font-bold text-emerald-400">{new Set(papers.flatMap(p => p.authors)).size}</div>
            <div className="text-xs text-slate-400">Authors and organizations</div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <input
          aria-label="Search papers by title, author, or topic"
          type="text"
          placeholder="Search papers by title, author, or topic..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#111820] border border-[#1c2a35] pl-10 pr-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:border-[#4afa82]"
        />
        <Search className="absolute left-3 top-3.5 text-slate-500 w-5 h-5" />
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              selectedCategory === cat.id
                ? 'bg-emerald-600 text-white'
                : 'bg-[#111820] text-slate-300 hover:bg-[#1c2a35]'
            }`}
          >
            {cat.name} ({cat.count})
          </button>
        ))}
      </div>

      {/* Featured Papers */}
      {selectedCategory === 'all' && searchQuery === '' && (
        <div className="bg-[#111820]/50 p-6 border border-[#1c2a35]">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center">
            <span className="text-yellow-500 mr-2">⭐</span>
            Essential Reading
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {featuredPapers.slice(0, 4).map(paper => (
              <a 
                key={paper.id}
                href={paper.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#111820] p-4 border border-[#1c2a35] hover:border-emerald-500 transition-colors block"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="px-2 py-1 bg-emerald-900/50 text-emerald-400 text-xs rounded">{paper.type}</span>
                  <span className="text-xs text-slate-400">{paper.year}</span>
                </div>
                <h4 className="font-bold text-white text-sm mb-2">{paper.title}</h4>
                <p className="text-xs text-slate-400 mb-2">{paper.authors[0]}</p>
                {paper.pages && <p className="text-xs text-slate-400">{paper.pages} pages</p>}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Papers List */}
      <div className="space-y-4">
        {filteredPapers.map(paper => (
          <div key={paper.id} className="bg-[#111820]/50 border border-[#1c2a35] p-5 hover:border-emerald-500/50 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 bg-[#111820] text-slate-300 text-xs rounded">{paper.type}</span>
                  <span className="text-xs text-slate-400">{paper.year}</span>
                  {paper.featured && (
                    <span className="px-2 py-1 bg-yellow-900/50 text-yellow-400 text-xs rounded">⭐ Essential</span>
                  )}
                </div>
                <h4 className="font-bold text-white mb-2">{paper.title}</h4>
                <p className="text-sm text-emerald-400 mb-2">{paper.authors.join(', ')}</p>
                <p className="text-sm text-slate-400 mb-3">{paper.abstract}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {paper.tags.map((tag, idx) => (
                    <span key={idx} className="px-2 py-1 bg-[#111820] text-slate-400 text-xs rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#1c2a35]">
              <div className="flex items-center space-x-4 text-xs text-slate-400">
                {paper.pages && (
                  <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {paper.pages} pages</span>
                )}
              </div>
              <a 
                href={paper.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm transition-colors"
              >
                Read Paper →
              </a>
            </div>
          </div>
        ))}
      </div>

      {filteredPapers.length === 0 && (
        <div className="text-center py-12">
          <MailX className="w-10 h-10 text-slate-500 mx-auto mb-4" />
          <p className="text-slate-400">No papers found matching your criteria</p>
        </div>
      )}

      {/* Citation Guide */}
      <div className="bg-[#111820]/50 p-6 border border-[#1c2a35]">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><PenLine className="w-5 h-5" /> How to Use These Resources</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-300">
          <div className="space-y-2">
            <h4 className="font-medium text-white">For Advocacy:</h4>
            <ul className="space-y-1 text-slate-400">
              <li>• Cite specific findings when contacting representatives</li>
              <li>• Share key statistics on social media</li>
              <li>• Reference in letters to editors</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-white">For Research:</h4>
            <ul className="space-y-1 text-slate-400">
              <li>• Cross-reference multiple sources</li>
              <li>• Check methodology sections</li>
              <li>• Follow citation trails for deeper research</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResearchPapers;
