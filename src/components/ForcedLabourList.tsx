/**
 * ForcedLabourList — Documented list of entities involved in forced labour
 * practices. Includes company profiles, evidence links, and compliance status.
 *
 * @module ForcedLabourList
 */
import React, { useState } from 'react';
import GlobalDisclaimer from './ui/GlobalDisclaimer';

const ForcedLabourList = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { key: 'all', label: 'All', count: 0 },
    { key: 'apparel', label: 'Apparel & Fashion', count: 0 },
    { key: 'tech', label: 'Technology', count: 0 },
    { key: 'automotive', label: 'Automotive', count: 0 },
  ];

  // Companies with DOCUMENTED evidence of forced labor links
  // Sources: ASPI "Uyghurs for Sale", HRW reports, US Customs actions, court cases
  const companies = [
    // === APPAREL & FASHION ===
    {
      name: 'Nike',
      category: 'apparel',
      issue: 'Linked to factories using transferred Uyghur workers in forced labor programs',
      evidence: 'Named in ASPI\'s "Uyghurs for Sale" report (2020) as one of 82 brands linked to factories that used transferred Uyghur workers',
      sourceUrl: 'https://ad-aspi.s3.ap-southeast-2.amazonaws.com/2022-10/Uyghurs_for_sale-11OCT2022.pdf?VersionId=N2JQOako7S4OTiSb6L7kKE5nY2d_LD25',
      status: 'IMPLICATED',
      alternatives: [
        'New Balance (USA-made 990 series)',
        'Mizuno (Japan)',
        'Onitsuka Tiger (Japan)',
        'Moonstar (Japan)',
      ],
    },
    {
      name: 'Adidas',
      category: 'apparel',
      issue: 'Supply chain links to Xinjiang cotton and factories using transferred Uyghur workers',
      evidence: 'Named in ASPI\'s "Uyghurs for Sale" report (2020) as one of 82 brands linked to factories that used transferred Uyghur workers',
      sourceUrl: 'https://ad-aspi.s3.ap-southeast-2.amazonaws.com/2022-10/Uyghurs_for_sale-11OCT2022.pdf?VersionId=N2JQOako7S4OTiSb6L7kKE5nY2d_LD25',
      status: 'IMPLICATED',
      alternatives: [
        'New Balance (USA-made lines)',
        'Mizuno (Japan)',
        'Sessile (France)',
        'Komrads (Portugal)',
      ],
      response: 'Told ASPI it had no direct contractual relationship with the suppliers in the report, and had recently stopped using the yarn maker Huafu'
    },
    {
      name: 'H&M',
      category: 'apparel',
      issue: 'Indirect link to the yarn maker Huafu, which took in transferred workers from Xinjiang',
      evidence: 'Named in ASPI\'s "Uyghurs for Sale" report (2020) as one of 82 brands linked to factories that used transferred Uyghur workers',
      sourceUrl: 'https://ad-aspi.s3.ap-southeast-2.amazonaws.com/2022-10/Uyghurs_for_sale-11OCT2022.pdf?VersionId=N2JQOako7S4OTiSb6L7kKE5nY2d_LD25',
      status: 'IMPROVED',
      alternatives: [
        'American Giant (USA)',
        'Nudie Jeans (Sweden/Italy)',
        'Organic Basics (Denmark/Portugal)',
        'Saint James (France)',
      ],
      response: 'Said in September 2020 that it would phase out its indirect link to Huafu, and disputed part of the ASPI report'
    },
    {
      name: 'Zara (Inditex)',
      category: 'apparel',
      issue: 'Accused of benefiting from forced labour in Xinjiang; linked to the yarn maker Huafu',
      evidence: 'Named in ASPI\'s "Uyghurs for Sale" report, and in the legal complaint that led French prosecutors to open an investigation in 2021',
      sourceUrl: 'https://www.euronews.com/2021/07/02/france-probes-claims-that-retailers-used-forced-uyghur-labour',
      status: 'IMPLICATED',
      alternatives: [
        'Raleigh Denim (North Carolina, USA)',
        'Nudie Jeans (Sweden/Italy)',
        'Mud Jeans (Netherlands/Tunisia)',
        'OrSlow (Japan)',
      ],
    },
    {
      name: 'Uniqlo',
      category: 'apparel',
      issue: 'A shipment of shirts was blocked at the US border over suspected Xinjiang cotton',
      evidence: 'US Customs stopped the shipment in Los Angeles in January 2021 and rejected Uniqlo\'s protest that May',
      sourceUrl: 'https://japantimes.co.jp/news/2021/05/19/business/us-customs-uniqlo',
      status: 'IMPLICATED',
      alternatives: [
        'American Giant (USA)',
        'Le Slip Français (France)',
        'Trigema (Germany)',
      ],
      response: 'Said it uses only cotton from sustainable sources'
    },
    {
      name: 'Gap Inc.',
      category: 'apparel',
      issue: 'Linked to suppliers using transferred Uyghur workers',
      evidence: 'Named in ASPI\'s "Uyghurs for Sale" report (2020) as one of 82 brands linked to factories that used transferred Uyghur workers',
      sourceUrl: 'https://ad-aspi.s3.ap-southeast-2.amazonaws.com/2022-10/Uyghurs_for_sale-11OCT2022.pdf?VersionId=N2JQOako7S4OTiSb6L7kKE5nY2d_LD25',
      status: 'IMPLICATED',
      alternatives: [
        'Buck Mason (USA)',
        'Carhartt (USA-made lines)',
        'Barbour (UK)',
        'Finisterre (UK)',
      ],
    },
    {
      name: 'Shein',
      category: 'apparel',
      issue: 'Clothes shipped to the US were found to contain Xinjiang cotton; suppliers\' workers reported 75-hour weeks',
      evidence: 'Laboratory tests for Bloomberg News (2022); interviews with factory workers by Public Eye (2024)',
      sourceUrl: 'https://publiceye.ch/en/topics/fashion/interviews-with-factory-employees-refute-sheins-promises-to-make-improvements',
      status: 'CRITICAL',
      alternatives: [
        'ThredUp (secondhand)',
        'Poshmark (secondhand)',
        'Local thrift stores',
      ],
      response: 'Declined to tell UK lawmakers in January 2025 whether its products contain Xinjiang cotton'
    },

    // === TECHNOLOGY ===
    {
      name: 'Apple',
      category: 'tech',
      issue: 'Suppliers linked to Uyghur forced labor transfer programs',
      evidence: 'Named in ASPI\'s "Uyghurs for Sale" report (2020) as one of 82 brands linked to factories that used transferred Uyghur workers',
      sourceUrl: 'https://ad-aspi.s3.ap-southeast-2.amazonaws.com/2022-10/Uyghurs_for_sale-11OCT2022.pdf?VersionId=N2JQOako7S4OTiSb6L7kKE5nY2d_LD25',
      status: 'IMPLICATED',
      alternatives: [
        'Framework Laptop (USA-designed, Taiwan assembly)',
        'System76 (Colorado, USA)',
        'Fujitsu (Japan - some models)',
      ],
    },
    {
      name: 'Samsung',
      category: 'tech',
      issue: 'Supply chain links to factories using transferred Uyghur workers',
      evidence: 'Named in ASPI\'s "Uyghurs for Sale" report (2020) as one of 82 brands linked to factories that used transferred Uyghur workers',
      sourceUrl: 'https://ad-aspi.s3.ap-southeast-2.amazonaws.com/2022-10/Uyghurs_for_sale-11OCT2022.pdf?VersionId=N2JQOako7S4OTiSb6L7kKE5nY2d_LD25',
      status: 'IMPLICATED',
      alternatives: [
        'Framework Laptop (modular, repairable)',
      ],
    },
    {
      name: 'Dell',
      category: 'tech',
      issue: 'Supplier exposure to forced labor in Xinjiang',
      evidence: 'Named in ASPI\'s "Uyghurs for Sale" report (2020) as one of 82 brands linked to factories that used transferred Uyghur workers',
      sourceUrl: 'https://ad-aspi.s3.ap-southeast-2.amazonaws.com/2022-10/Uyghurs_for_sale-11OCT2022.pdf?VersionId=N2JQOako7S4OTiSb6L7kKE5nY2d_LD25',
      status: 'IMPLICATED',
      alternatives: [
        'Framework Laptop (USA-designed)',
        'System76 (USA)',
        'Fujitsu (Japan)',
      ],
    },
    {
      name: 'HP',
      category: 'tech',
      issue: 'Supplier links to Uyghur forced labor transfer programs',
      evidence: 'Named in ASPI\'s "Uyghurs for Sale" report (2020) as one of 82 brands linked to factories that used transferred Uyghur workers',
      sourceUrl: 'https://ad-aspi.s3.ap-southeast-2.amazonaws.com/2022-10/Uyghurs_for_sale-11OCT2022.pdf?VersionId=N2JQOako7S4OTiSb6L7kKE5nY2d_LD25',
      status: 'IMPLICATED',
      alternatives: [
        'Framework Laptop (USA)',
        'System76 (USA)',
      ],
    },
    {
      name: 'Huawei',
      category: 'tech',
      issue: 'Tested face recognition that could flag Uyghurs to police; also linked to factories using transferred Uyghur workers',
      evidence: 'A Huawei test report found by IPVM (2020); ASPI "Uyghurs for Sale" report',
      sourceUrl: 'https://ipvm.com/reports/8045',
      status: 'CRITICAL',
      alternatives: [
        'Framework Laptop (modular, repairable)',
      ],
      response: 'Said it was only a test that had not been used in the real world'
    },
    {
      name: 'Hikvision',
      category: 'tech',
      issue: 'Won contracts for surveillance systems in Xinjiang, including at a re-education camp and mosques',
      evidence: 'IPVM investigation; added to the US Entity List in October 2019 over abuses in Xinjiang',
      sourceUrl: 'https://ipvm.com/reports/hikvision-xinjiang',
      status: 'CRITICAL',
      alternatives: [
        'Axis Communications (Sweden)',
        'Hanwha (South Korea)',
      ],
    },
    {
      name: 'DJI',
      category: 'tech',
      issue: 'Accused by the US government of enabling abuses through high-technology surveillance',
      evidence: 'Added to the US Entity List in December 2020 for having "enabled wide-scale human rights abuses within China"',
      sourceUrl: 'https://business-standard.com/amp/article/international/us-adds-chinese-drone-company-dji-dozen-others-to-economic-blacklist-120121900127_1.html',
      status: 'HIGH RISK',
      alternatives: [
        'Skydio (USA)',
      ],
    },

    // === AUTOMOTIVE ===
    {
      name: 'Volkswagen',
      category: 'automotive',
      issue: 'Its joint venture ran a plant in Xinjiang until November 2024; aluminum supply chain at risk of exposure to forced labour',
      evidence: 'Human Rights Watch, "Asleep at the Wheel" (2024) and its report on the plant sale',
      sourceUrl: 'https://www.hrw.org/news/2024/12/02/volkswagens-china-joint-venture-exit-xinjiang',
      status: 'IMPLICATED',
      alternatives: [
        'Mazda (Japan)',
        'Subaru (Japan/USA)',
      ],
      response: 'Denied any risk of forced labour at the plant and cited economic reasons for selling it'
    },
    {
      name: 'BMW',
      category: 'automotive',
      issue: 'Imported at least 8,000 Mini Coopers to the US with parts from a supplier banned over Uyghur forced labour',
      evidence: 'US Senate Finance Committee report (May 2024)',
      sourceUrl: 'https://www.rfa.org/english/news/uyghur/bmw-volkswagen-jaguar-land-rover-forced-labor-05202024123253.html',
      status: 'IMPLICATED',
      alternatives: [
        'Mazda (Japan)',
        'Subaru (Japan/USA)',
        'Hyundai (South Korea)',
        'Renault (France)',
      ],
      response: 'Said it did not know the banned company was one of its suppliers until after the ban'
    },
    {
      name: 'Mercedes-Benz',
      category: 'automotive',
      issue: 'Linked to factories that used transferred Uyghur workers',
      evidence: 'Named in ASPI\'s "Uyghurs for Sale" report (2020) as one of 82 brands linked to factories that used transferred Uyghur workers',
      sourceUrl: 'https://ad-aspi.s3.ap-southeast-2.amazonaws.com/2022-10/Uyghurs_for_sale-11OCT2022.pdf?VersionId=N2JQOako7S4OTiSb6L7kKE5nY2d_LD25',
      status: 'IMPLICATED',
      alternatives: [
        'Mazda (Japan)',
        'Genesis (South Korea)',
        'Alfa Romeo (Italy)',
      ],
    },
    {
      name: 'Tesla',
      category: 'automotive',
      issue: 'Opened a showroom in Xinjiang in December 2021; some of its aluminum is of unknown origin',
      evidence: 'Al Jazeera (2022); Human Rights Watch, "Asleep at the Wheel" (2024)',
      sourceUrl: 'https://www.aljazeera.com/economy/2022/1/4/tesla-criticised-for-opening-showroom-in-chinas-xinjiang-region',
      status: 'HIGH RISK',
      alternatives: [
        'Rivian (USA)',
        'Lucid (USA)',
        'Hyundai Ioniq (South Korea)',
      ],
      response: 'Told Human Rights Watch it had traced several aluminum supply chains back to the mine and found no forced labour'
    },
    {
      name: 'General Motors',
      category: 'automotive',
      issue: 'Aluminum supply chain at risk of exposure to Xinjiang forced labour',
      evidence: 'Human Rights Watch "Asleep at the Wheel" report (2024)',
      sourceUrl: 'https://www.hrw.org/report/2024/02/01/asleep-wheel/car-companies-complicity-forced-labor-china',
      status: 'IMPLICATED',
      alternatives: [
        'Ford (USA)',
        'Mazda (Japan)',
        'Kia (South Korea)',
        'Fiat (Italy)',
      ],
      response: 'Told Human Rights Watch it is committed to due diligence, but did not answer questions about where its aluminum comes from'
    },
  ];

  const filteredCompanies = companies.filter(company => {
    const matchesCategory = selectedCategory === 'all' || company.category === selectedCategory;
    const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         company.issue.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'CRITICAL': return 'bg-red-900/30 text-red-400 border-red-800';
      case 'HIGH RISK': return 'bg-orange-900/30 text-orange-400 border-orange-800';
      case 'IMPLICATED': return 'bg-yellow-900/30 text-yellow-400 border-yellow-800';
      case 'IMPROVED': return 'bg-[#111820] text-[#22d3ee] border-[#1c2a35]';
      default: return 'bg-gray-900/30 text-slate-400 border-gray-800';
    }
  };

  return (
    <div className="bg-[#0a0e14] text-white p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-2">Companies Implicated in Forced Labour</h2>
        <p className="text-slate-400 mb-4">
          Companies that researchers, journalists or governments have linked to forced labour or surveillance in Xinjiang.
          A link in the supply chain does not mean the company knew about it. ASPI's report dates from 2020, and some
          companies have changed suppliers since.
        </p>
        
        <div className="bg-yellow-900/20 border border-yellow-800 p-4 mb-4">
          <h3 className="font-bold text-yellow-400 mb-2">Important Disclaimer</h3>
          <p className="text-sm text-slate-300">
            <strong>Complete avoidance of China-made products is extremely difficult</strong>, especially for electronics 
            where Chinese components are ubiquitous. The alternatives listed prioritize brands with:
          </p>
          <ul className="text-sm text-slate-300 ml-4 mt-2 space-y-1">
            <li>• <strong>Zero or minimal China manufacturing</strong></li>
            <li>• <strong>Production in democratic countries</strong> (USA, EU, Japan, S. Korea, Taiwan)</li>
            <li>• <strong>Transparent supply chains</strong></li>
            <li>• <strong>Ethical labor practices</strong></li>
          </ul>
          <p className="text-sm text-slate-300 mt-2">
            However, even "Made in USA" products may contain Chinese components. The goal is to <strong>minimize</strong> 
            support for the CCP-controlled economy where possible.
          </p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 space-y-4">
        <input
          aria-label="Search implicated companies"
          type="text"
          placeholder="Search implicated companies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 bg-[#111820] border border-[#1c2a35] focus:outline-none focus:border-[#4afa82]"
        />
        
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-4 py-2 transition-colors ${
                selectedCategory === cat.key
                  ? 'bg-[#22d3ee] text-[#0a0e14]'
                  : 'bg-[#111820] text-slate-400 hover:bg-[#111820]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Companies List */}
      <div className="space-y-4">
        {filteredCompanies.map((company, index) => (
          <div key={index} className="bg-[#111820] border border-[#1c2a35] p-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-xl font-bold">{company.name}</h3>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border mt-2 ${getStatusColor(company.status)}`}>
                  {company.status}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <h4 className="font-semibold text-red-400 mb-1">Issue:</h4>
                <p className="text-slate-300">{company.issue}</p>
              </div>

              <div>
                <h4 className="font-semibold text-[#22d3ee] mb-1">Evidence:</h4>
                <p className="text-slate-300">{company.evidence}</p>
                <a 
                  href={company.sourceUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#22d3ee] hover:text-white text-sm underline"
                >
                  View Source →
                </a>
              </div>

              {company.response && (
              <div>
                <h4 className="font-semibold text-slate-400 mb-1">Company Response:</h4>
                <p className="text-slate-300 text-sm italic">{company.response}</p>
              </div>
              )}

              {/* In the page and folded: this opens without JavaScript */}
              <details>
                <summary
                  className="text-green-400 hover:text-green-300 font-semibold text-sm cursor-pointer list-none
                             focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4afa82]
                             [&::-webkit-details-marker]:hidden"
                >
                  <span className="summary-open:hidden">▶</span>
                  <span className="hidden summary-open:inline">▼ Hide</span> Ethical Alternatives (Democratic Countries Only)
                  <span className="sr-only"> to {company.name}</span>
                </summary>
                  <div className="mt-2 pl-4 border-l-2 border-green-600">
                    <ul className="space-y-1">
                      {company.alternatives.map((alt, i) => (
                        <li key={i} className="text-green-400 text-sm">
                          ✓ {alt}
                        </li>
                      ))}
                    </ul>
                    <GlobalDisclaimer type="verify" compact />
                  </div>
              </details>
            </div>
          </div>
        ))}
      </div>

      {filteredCompanies.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          <p>No companies found matching your search.</p>
        </div>
      )}

      <div className="mt-8 p-4 bg-[#111820] border border-[#1c2a35]">
        <h3 className="font-bold mb-2">Data Sources:</h3>
        <ul className="text-sm text-slate-400 space-y-1">
          <li>• <a href="https://ad-aspi.s3.ap-southeast-2.amazonaws.com/2022-10/Uyghurs_for_sale-11OCT2022.pdf?VersionId=N2JQOako7S4OTiSb6L7kKE5nY2d_LD25" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">ASPI - "Uyghurs for Sale" (2020)</a></li>
          <li>• <a href="https://www.hrw.org/report/2024/02/01/asleep-wheel/car-companies-complicity-forced-labor-china" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">Human Rights Watch - "Asleep at the Wheel" (2024)</a></li>
          <li>• <a href="https://www.cbp.gov/" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">US Customs and Border Protection - Detention Orders</a></li>
          <li>• <a href="https://ipvm.com/" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">IPVM - Surveillance Technology Investigations</a></li>
          <li>• <a href="https://enduyghurforcedlabour.org/" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">Coalition to End Forced Labour in the Uyghur Region</a></li>
        </ul>
      </div>
    </div>
  );
};

export default ForcedLabourList;
