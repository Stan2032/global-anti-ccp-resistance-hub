/**
 * ConfuciusInstitutes — Tracks Confucius Institutes worldwide and
 * documents concerns about academic freedom, surveillance, and
 * CCP soft-power influence on campuses.
 *
 * @module ConfuciusInstitutes
 */
import { useState } from 'react';
import { Globe, GraduationCap, Megaphone, AlertTriangle } from 'lucide-react';

// The National Association of Scholars report "After Confucius Institutes" (2022).
const NAS_REPORT = 'https://texasscorecard.com/wp-content/uploads/2023/08/after-confucius-institutes.pdf';
const ABC_AUSTRALIA = 'https://www.abc.net.au/news/2025-04-01/six-australian-universities-close-confucius-institutes/105107638';

const ConfuciusInstitutes = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [showClosed, setShowClosed] = useState(true);

  // Each row needs a source that confirms the closure, or that it is still open.
  const institutes = [
    { country: 'United States', region: 'north_america', university: 'University of Chicago', status: 'closed', closedYear: 2014, reason: 'Talks on renewal ended after a faculty petition and a dispute with Beijing', source: 'https://chinadigitaltimes.net/2014/09/chicago-close-confucius-institute/' },
    { country: 'United States', region: 'north_america', university: 'Penn State University', status: 'closed', closedYear: 2014, reason: 'The university said several of its goals were not shared by its Chinese partner', source: NAS_REPORT },
    { country: 'United States', region: 'north_america', university: 'University of Michigan', status: 'closed', closedYear: 2019, reason: 'Contract not renewed; the university moved the arts programme in-house', source: 'https://www.insidehighered.com/news/2019/01/09/colleges-move-close-chinese-government-funded-confucius-institutes-amid-increasing' },
    { country: 'United States', region: 'north_america', university: 'Arizona State University', status: 'closed', closedYear: 2019, reason: 'Defense Department funding rules', source: NAS_REPORT },
    { country: 'United States', region: 'north_america', university: 'University of Maryland', status: 'closed', closedYear: 2020, reason: 'Defense Department funding rules', source: 'https://www.hrw.org/news/2020/01/27/us-universities-close-confucius-institutes-whats-next' },
    { country: 'United States', region: 'north_america', university: 'University of Kansas', status: 'closed', closedYear: 2020, reason: 'Closed in January 2020', source: NAS_REPORT },
    { country: 'United States', region: 'north_america', university: 'Tufts University', status: 'closed', closedYear: 2021, reason: 'Closed after a review and pressure from a member of Congress', source: 'https://moulton.house.gov/news/press-releases/after-years-pressure-moulton-tufts-closes-confucius-institutes' },
    { country: 'Canada', region: 'north_america', university: 'McMaster University', status: 'closed', closedYear: 2013, reason: 'Hiring rules that shut out Falun Gong practitioners', source: 'https://www.caut.ca/bulletin/canadian-campuses-urged-to-end-ties-with-confucius-institutes/' },
    { country: 'Canada', region: 'north_america', university: 'Toronto District School Board', status: 'closed', closedYear: 2014, reason: 'Trustees cancelled the planned partnership', source: 'https://amp.cbc.ca/news/canada/toronto/tdsb-votes-to-end-confucius-institute-partnership-1.2817805' },
    { country: 'France', region: 'europe', university: 'Universities of Lyon 2 and Lyon 3', status: 'closed', closedYear: 2013, reason: 'Dispute with the headquarters in Beijing', source: 'https://www.gregorylee.net/uploads/1/1/4/7/11477410/confucius_lyon_closure.pdf' },
    { country: 'Sweden', region: 'europe', university: 'Stockholm University', status: 'closed', closedYear: 2015, reason: 'Beijing wanted more control over how it was run', source: 'https://www.rfa.org/english/news/china/sweden-confucius-04232020132659.html' },
    { country: 'Netherlands', region: 'europe', university: 'Leiden University', status: 'closed', closedYear: 2019, reason: 'No longer fitted the university’s China strategy', source: 'https://www.universiteitleiden.nl/en/news/2019/02/confusius-instituut-en' },
    { country: 'Belgium', region: 'europe', university: 'VUB Brussels', status: 'closed', closedYear: 2020, reason: '“Not in line with” its principles of free research, the university said', source: 'https://www.universityworldnews.com/post.php?story=20191214101035453' },
    { country: 'Germany', region: 'europe', university: 'University of Hamburg', status: 'closed', closedYear: 2020, reason: 'University withdrew, citing changes in China’s science policy', source: 'https://www.forschung-und-lehre.de/management/uni-hamburg-zieht-sich-aus-konfuzius-institut-zurueck-2978' },
    { country: 'United Kingdom', region: 'europe', university: 'University of Sheffield', status: 'active', concerns: 'Its web page was still online in December 2026', source: 'https://www.sheffield.ac.uk/confucius' },
    { country: 'United Kingdom', region: 'europe', university: 'University of Liverpool', status: 'active', concerns: 'Its web page was still online in December 2026', source: 'https://www.liverpool.ac.uk/confucius-institute/' },
    { country: 'United Kingdom', region: 'europe', university: 'University of Nottingham', status: 'active', concerns: 'Its web page was still online in December 2026', source: 'https://www.nottingham.ac.uk/confucius/' },
    { country: 'United Kingdom', region: 'europe', university: 'LSE', status: 'active', concerns: 'Its web page was still online in December 2026', source: 'https://www.lse.ac.uk/cibl' },
    { country: 'Australia', region: 'asia_pacific', university: 'University of Melbourne', status: 'closed', closedYear: 2024, reason: 'Agreement with Nanjing University not renewed', source: ABC_AUSTRALIA },
    { country: 'Australia', region: 'asia_pacific', university: 'University of Queensland', status: 'closed', closedYear: 2024, reason: 'Agreement with Tianjin University ended', source: ABC_AUSTRALIA },
    { country: 'Australia', region: 'asia_pacific', university: 'UNSW', status: 'closed', closedYear: 2022, reason: 'Agreement lapsed; the university cited COVID-19', source: ABC_AUSTRALIA },
    { country: 'Australia', region: 'asia_pacific', university: 'University of Sydney', status: 'active', concerns: 'Open as of April 2025; the university says it gets no money from China', source: ABC_AUSTRALIA },
    { country: 'Japan', region: 'asia_pacific', university: 'Ritsumeikan University', status: 'active', concerns: 'Was advertising December 2026 language tests', source: 'https://www.ritsumei.ac.jp/confucius/' },
  ];

  const regions = [
    { id: 'all', name: 'All Regions', Icon: Globe },
    { id: 'north_america', name: 'North America', icon: '🇺🇸' },
    { id: 'europe', name: 'Europe', icon: '🇪🇺' },
    { id: 'asia_pacific', name: 'Asia Pacific', Icon: Globe },
  ];

  const filteredInstitutes = institutes.filter(inst => {
    const matchesRegion = selectedRegion === 'all' || inst.region === selectedRegion;
    const matchesStatus = showClosed || inst.status === 'active';
    return matchesRegion && matchesStatus;
  });

  const activeCount = institutes.filter(i => i.status === 'active').length;
  const closedCount = institutes.filter(i => i.status === 'closed').length;
  const totalCountries = [...new Set(institutes.map(i => i.country))].length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-[#0a0e14] border border-[#1c2a35] border-l-2 border-l-yellow-500 p-6">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2"><GraduationCap className="w-6 h-6" /> Confucius Institute Tracker</h2>
        <p className="text-slate-300">
          Confucius Institutes are Chinese government-funded cultural centers at universities worldwide. 
          Many have closed over academic freedom, funding rules or security concerns. This is a selection, not a full list.
        </p>
        <div className="mt-4 p-4 bg-yellow-900/30">
          <p className="text-yellow-400 text-sm">
            <span className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" /><span><strong>Why it matters:</strong> Academics have told Human Rights Watch that Confucius Institutes
            censor course topics and weigh political loyalty when hiring.</span></span>
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#111820] border border-[#1c2a35] p-4 text-center">
          <p className="text-3xl font-bold text-green-400">{closedCount}</p>
          <p className="text-sm text-slate-400">Closed</p>
        </div>
        <div className="bg-[#111820] border border-[#1c2a35] p-4 text-center">
          <p className="text-3xl font-bold text-red-400">{activeCount}</p>
          <p className="text-sm text-slate-400">Still Active</p>
        </div>
        <div className="bg-[#111820] border border-[#1c2a35] p-4 text-center">
          <p className="text-3xl font-bold text-white">{totalCountries}</p>
          <p className="text-sm text-slate-400">Countries</p>
        </div>
        <div className="bg-[#111820] border border-[#1c2a35] p-4 text-center">
          <p className="text-3xl font-bold text-yellow-400">548</p>
          <p className="text-sm text-slate-400">Worldwide, end of 2018</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter institutes by region">
          {regions.map((region) => (
            <button
              key={region.id}
              type="button"
              onClick={() => setSelectedRegion(region.id)}
              aria-pressed={selectedRegion === region.id}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
                selectedRegion === region.id
                  ? 'bg-red-600 text-white'
                  : 'bg-[#111820] text-slate-300 hover:bg-[#1c2a35]'
              }`}
            >
              {region.Icon ? <region.Icon className="w-4 h-4" /> : <span>{region.icon}</span>}
              {region.name}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={showClosed}
            onChange={(e) => setShowClosed(e.target.checked)}
            className="w-4 h-4 rounded"
          />
          Show closed institutes
        </label>
      </div>

      {/* Institute List: scrolls sideways on a phone, where the table is
          wider than the screen. overflow-hidden cut the last columns off. */}
      <div className="bg-[#111820] border border-[#1c2a35] overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#0a0e14]">
            <tr>
              <th className="px-3 sm:px-4 py-3 text-left text-sm font-semibold text-slate-300">University</th>
              <th className="px-3 sm:px-4 py-3 text-left text-sm font-semibold text-slate-300">Country</th>
              <th className="px-3 sm:px-4 py-3 text-left text-sm font-semibold text-slate-300">Status</th>
              <th className="px-3 sm:px-4 py-3 text-left text-sm font-semibold text-slate-300">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {filteredInstitutes.map((inst, i) => (
              <tr key={i} className="hover:bg-[#111820]/50">
                <td className="px-3 sm:px-4 py-3 text-white">{inst.university}</td>
                <td className="px-3 sm:px-4 py-3 text-slate-300">{inst.country}</td>
                <td className="px-3 sm:px-4 py-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ${
                    inst.status === 'closed' 
                      ? 'bg-green-600 text-white' 
                      : 'bg-red-600 text-white'
                  }`}>
                    {inst.status === 'closed' ? `CLOSED ${inst.closedYear}` : 'ACTIVE'}
                  </span>
                </td>
                <td className="px-3 sm:px-4 py-3 text-sm text-slate-400">
                  {inst.status === 'closed' ? inst.reason : inst.concerns}{' '}
                  <a href={inst.source} target="_blank" rel="noopener noreferrer" aria-label={`Source for ${inst.university}`} className="text-red-400 hover:underline">
                    Source
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Take Action */}
      <div className="bg-[#111820] border border-[#1c2a35] p-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><Megaphone className="w-5 h-5" /> Take Action</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-white mb-2">If Your University Has One:</h4>
            <ul className="text-slate-300 text-sm space-y-2">
              <li>• Contact your student government</li>
              <li>• Write to university administration</li>
              <li>• Organize awareness campaigns</li>
              <li>• Connect with diaspora student groups</li>
              <li>• Document any censorship incidents</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-2">Resources:</h4>
            <ul className="text-slate-300 text-sm space-y-2">
              <li>
                <a href="https://www.nas.org/reports/outsourced-to-china" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:underline">
                  NAS Report: Outsourced to China →
                </a>
              </li>
              <li>
                <a href="https://www.gao.gov/products/gao-24-105981" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:underline">
                  GAO: Nearly All US Institutes Closed (2023) →
                </a>
              </li>
              <li>
                <a href="https://www.hrw.org/news/2020/01/27/us-universities-close-confucius-institutes-whats-next" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:underline">
                  Human Rights Watch: What’s Next? →
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfuciusInstitutes;
