/**
 * IPACMembers — Directory of Inter-Parliamentary Alliance on China
 * co-chairs in selected parliaments. Names and parties are as listed at
 * https://www.ipac.global/the-alliance, last read 2026-12-27.
 *
 * @module IPACMembers
 */
import { useState } from 'react';
import { Building2 } from 'lucide-react';

const IPACMembers = () => {
  const [selectedCountry, setSelectedCountry] = useState('all');

  const ipacData = {
    overview: {
      founded: '2020',
      members: '253',
      countries: '43',
      description: 'The Inter-Parliamentary Alliance on China (IPAC) is a cross-party group of legislators working to reform democratic countries\' approach to China.'
    },
    countries: [
      {
        country: '🇺🇸 United States',
        code: 'us',
        coChairs: [
          { name: 'Sen. Jeff Merkley', party: 'Democratic Party' },
          { name: 'Rep. John Moolenaar', party: 'Republican Party' }
        ]
      },
      {
        country: '🇬🇧 United Kingdom',
        code: 'uk',
        coChairs: [
          { name: 'Sir Iain Duncan Smith MP', party: 'Conservative Party' },
          { name: 'Baroness Kennedy of the Shaws', party: 'Labour Party' }
        ]
      },
      {
        country: '🇪🇺 European Parliament',
        code: 'eu',
        coChairs: [
          { name: 'Bernard Guetta MEP', party: 'Renew Europe' },
          { name: 'Miriam Lexmann MEP', party: 'European People\'s Party' }
        ]
      },
      {
        country: '🇹🇼 Taiwan',
        code: 'tw',
        coChairs: [
          { name: 'Rep. Chen Gau-tzu', party: 'Taiwan People\'s Party' },
          { name: 'Rep. Fan Yun', party: 'Democratic Progressive Party' }
        ]
      },
      {
        country: '🇯🇵 Japan',
        code: 'jp',
        coChairs: [
          { name: 'Rep. Gen Nakatani', party: 'Liberal Democratic Party' },
          { name: 'Cllr. Yasue Funayama', party: 'Democratic Party for the People' }
        ]
      },
      {
        country: '🇦🇺 Australia',
        code: 'au',
        coChairs: [
          { name: 'Sen. Deborah O\'Neill', party: 'Labor Party' },
          { name: 'Sen. Jess Collins', party: 'Liberal Party' }
        ]
      },
      {
        country: '🇨🇦 Canada',
        code: 'ca',
        coChairs: [
          { name: 'Garnett Genuis MP', party: 'Conservative Party' },
          { name: 'Hon. Irwin Cotler', party: 'Liberal Party' },
          { name: 'Sameer Zuberi MP', party: 'Liberal Party' }
        ]
      },
      {
        country: '🇩🇪 Germany',
        code: 'de',
        coChairs: [
          { name: 'Boris Mijatovic MdB', party: 'Alliance 90/The Greens' },
          { name: 'Johannes Volkmann MdB', party: 'Christian Democratic Union' }
        ]
      },
      {
        country: '🇱🇹 Lithuania',
        code: 'lt',
        coChairs: [
          { name: 'Žygimantas Pavilionis MP', party: 'Homeland Union' }
        ]
      },
      {
        country: '🇨🇿 Czechia',
        code: 'cz',
        coChairs: [
          { name: 'Rep. Eva Decroix', party: 'Civic Democratic Party' },
          { name: 'Sen. Pavel Fischer', party: 'Independent' }
        ]
      },
      {
        country: '🇳🇱 Netherlands',
        code: 'nl',
        coChairs: [
          { name: 'Jan Paternotte MP', party: 'Democrats 66' },
          { name: 'Tom van der Lee MP', party: 'GroenLinks' }
        ]
      }
    ],
    focus: [
      'Taiwan',
      'Hong Kong\'s freedoms and political prisoners',
      'The rights of Uyghurs and Tibetans',
      'Forced labour and economic dependence on China',
      'Beijing\'s foreign interference and its sanctions on lawmakers'
    ]
  };

  const allCountries = [{ code: 'all', name: 'All Countries' }, ...ipacData.countries.map(c => ({ code: c.code, name: c.country }))];
  
  const filteredCountries = selectedCountry === 'all' 
    ? ipacData.countries 
    : ipacData.countries.filter(c => c.code === selectedCountry);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-[#0a0e14] border border-[#1c2a35] border-l-2 border-l-[#22d3ee] p-6">
        <div className="flex items-center gap-3 mb-4">
          <Building2 className="w-10 h-10 text-slate-300" />
          <div>
            <h2 className="text-2xl font-bold text-white">Inter-Parliamentary Alliance on China (IPAC)</h2>
            <p className="text-slate-300">{ipacData.overview.description}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#22d3ee]">{ipacData.overview.members}</div>
            <div className="text-xs text-slate-400">Legislators</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#22d3ee]">{ipacData.overview.countries}</div>
            <div className="text-xs text-slate-400">Countries</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400">{ipacData.overview.founded}</div>
            <div className="text-xs text-slate-400">Founded</div>
          </div>
        </div>
      </div>

      <p className="text-sm text-slate-400">
        Current co-chairs in selected parliaments, as IPAC listed them on December 27, 2026.{' '}
        <a href="https://www.ipac.global/the-alliance" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">See all members on IPAC&apos;s website</a>
      </p>

      {/* Country Filter */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter IPAC members by country">
        {allCountries.map((country) => (
          <button
            key={country.code}
            type="button"
            onClick={() => setSelectedCountry(country.code)}
            aria-pressed={selectedCountry === country.code}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              selectedCountry === country.code
                ? 'bg-[#22d3ee] text-[#0a0e14]'
                : 'bg-[#111820] text-slate-300 hover:bg-[#1c2a35]'
            }`}
          >
            {country.name}
          </button>
        ))}
      </div>

      {/* Members by Country */}
      <div className="space-y-4">
        {filteredCountries.map((country, i) => (
          <div key={i} className="bg-[#111820] border border-[#1c2a35] p-6">
            <h3 className="text-xl font-bold text-white mb-4">{country.country}</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {country.coChairs.map((member, j) => (
                <div key={j} className="bg-[#111820] p-3 flex justify-between items-center">
                  <div>
                    <span className="text-white font-medium">{member.name}</span>
                    <span className="text-slate-400 text-sm ml-2">({member.party})</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#22d3ee] text-xs px-2 py-0.5">Co-Chair</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Focus */}
      <div className="bg-[#111820] border border-[#1c2a35] p-6">
        <h3 className="text-xl font-bold text-white mb-4">What IPAC works on</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {ipacData.focus.map((topic, i) => (
            <div key={i} className="flex items-center gap-2 text-slate-300">
              <span className="text-[#22d3ee]" aria-hidden="true">→</span>
              {topic}
            </div>
          ))}
        </div>
      </div>

      {/* Resources */}
      <div className="bg-[#111820] border border-[#1c2a35] p-6">
        <h3 className="text-lg font-bold text-white mb-4">Resources</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <a
            href="https://www.ipac.global/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#111820] hover:bg-[#1c2a35] p-4 transition-colors"
          >
            <h4 className="text-white font-semibold">IPAC Official Website</h4>
            <p className="text-slate-400 text-sm">Inter-Parliamentary Alliance on China</p>
          </a>
          <a
            href="https://www.cecc.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#111820] hover:bg-[#1c2a35] p-4 transition-colors"
          >
            <h4 className="text-white font-semibold">US CECC</h4>
            <p className="text-slate-400 text-sm">Congressional-Executive Commission on China</p>
          </a>
        </div>
      </div>
    </div>
  );
};

export default IPACMembers;
