/**
 * ChinaTechThreats — Documents surveillance technologies and digital
 * threats originating from Chinese state-linked entities. Covers apps,
 * hardware, and infrastructure risks.
 *
 * @module ChinaTechThreats
 */ 
import { Monitor, AlertTriangle, BookOpen } from 'lucide-react';
import { DisclosureSection } from './DisclosureSection';

const ChinaTechThreats = () => {

  // Each action names what a government did and links the page it was checked
  // against. An export blacklist, a purchasing ban and a 5G ban are different things.
  const ENTITY_LIST_2019 = {
    flag: '🇺🇸',
    text: 'On the US export blacklist (Entity List) since October 2019 over abuses in Xinjiang',
    url: 'https://www.govinfo.gov/content/pkg/FR-2019-10-09/html/2019-22210.htm',
  };
  const FCC_LIST_2021 = {
    flag: '🇺🇸',
    text: 'On the US telecom regulator\'s list of security risks since March 2021',
    url: 'https://docs.fcc.gov/public/attachments/DA-21-309A1.txt',
  };

  const surveillanceCompanies = [
    {
      name: 'Huawei',
      type: 'Telecom/Surveillance',
      status: 'EXPORT BLACKLIST',
      threat: 'CRITICAL',
      details: '5G infrastructure, Safe City surveillance systems',
      actions: [
        { flag: '🇺🇸', text: 'On the US export blacklist (Entity List) since May 2019', url: 'https://www.govinfo.gov/content/pkg/FR-2019-05-21/html/2019-10616.htm' },
        FCC_LIST_2021,
        { flag: '🇬🇧', text: 'To be removed from UK 5G networks by the end of 2027', url: 'https://www.gov.uk/government/news/huawei-to-be-removed-from-uk-5g-networks-by-2027' },
        { flag: '🇦🇺', text: 'Barred from Australia\'s 5G networks in August 2018', url: 'https://www.abc.net.au/news/2018-08-23/huawei-banned-from-providing-5g-mobile-technology-australia/10155438' },
        { flag: '🇸🇪', text: 'Barred from Sweden\'s 5G networks in 2020; upheld on appeal in June 2022', url: 'https://www.euronews.com/2022/06/22/sweden-huawei-tech' },
        { flag: '🇨🇦', text: 'Canada announced a ban from its telecom networks in May 2022', url: 'https://www.pbs.org/newshour/world/canada-bans-chinas-huawei-technologies-from-5g-networks' },
      ],
    },
    {
      name: 'Hikvision',
      type: 'Surveillance Cameras',
      status: 'EXPORT BLACKLIST',
      threat: 'CRITICAL',
      details: 'Video surveillance maker, blacklisted by the US over its role in Xinjiang',
      actions: [
        ENTITY_LIST_2019,
        FCC_LIST_2021,
        { flag: '🇨🇦', text: 'Ordered to close its Canadian business in June 2025; banned from federal government use', url: 'https://www.securityweek.com/canada-gives-hikvision-the-boot-on-national-security-grounds/' },
        { flag: '🇬🇧', text: 'Not sanctioned. In November 2022 the UK told departments to stop installing cameras from companies subject to China\'s intelligence law at sensitive sites', url: 'https://www.rnz.co.nz/news/world/479489/uk-restricts-chinese-cameras-in-government-buildings-over-security-fears' },
      ],
    },
    {
      name: 'Dahua Technology',
      type: 'Surveillance Cameras',
      status: 'EXPORT BLACKLIST',
      threat: 'HIGH',
      details: 'Video surveillance maker, blacklisted by the US over its role in Xinjiang',
      actions: [ENTITY_LIST_2019, FCC_LIST_2021],
    },
    {
      name: 'ZTE',
      type: 'Telecom',
      status: 'RESTRICTED',
      threat: 'HIGH',
      details: 'Telecom equipment; admitted 380 violations of US export rules',
      actions: [
        FCC_LIST_2021,
        { flag: '🇺🇸', text: 'A US export ban imposed in April 2018 was lifted in July 2018 after a settlement', url: 'https://www.govinfo.gov/content/pkg/FR-2018-07-23/html/2018-15633.htm' },
        { flag: '🇦🇺', text: 'Barred from Australia\'s 5G networks in August 2018', url: 'https://techcrunch.com/2018/08/22/australia-bans-huawei-and-zte-from-supplying-technology-for-its-5g-network/' },
        { flag: '🇨🇦', text: 'Canada announced a ban from its telecom networks in May 2022', url: 'https://www.pbs.org/newshour/world/canada-bans-chinas-huawei-technologies-from-5g-networks' },
      ],
    },
    {
      name: 'SenseTime',
      type: 'AI/Facial Recognition',
      status: 'EXPORT BLACKLIST',
      threat: 'CRITICAL',
      details: 'Facial recognition software able to identify Uyghurs, according to the US Treasury',
      actions: [
        ENTITY_LIST_2019,
        { flag: '🇺🇸', text: 'US investors barred from its shares since December 2021', url: 'https://home.treasury.gov/news/press-releases/jy0526' },
      ],
    },
    {
      name: 'Megvii (Face++)',
      type: 'AI/Facial Recognition',
      status: 'EXPORT BLACKLIST',
      threat: 'HIGH',
      details: 'Facial recognition software that could flag Uyghurs to the authorities, according to the US Treasury',
      actions: [
        ENTITY_LIST_2019,
        { flag: '🇺🇸', text: 'US investors barred from its shares since December 2021', url: 'https://home.treasury.gov/news/press-releases/jy0538' },
      ],
    },
    {
      name: 'iFlytek',
      type: 'Voice Recognition',
      status: 'EXPORT BLACKLIST',
      threat: 'HIGH',
      details: 'Voice recognition, blacklisted by the US over its role in Xinjiang',
      actions: [ENTITY_LIST_2019],
    },
    {
      name: 'DJI',
      type: 'Drones',
      status: 'EXPORT BLACKLIST',
      threat: 'MEDIUM',
      details: 'Drone maker; supplied drones to the Xinjiang police, according to the US Treasury',
      actions: [
        { flag: '🇺🇸', text: 'On the US export blacklist (Entity List) since December 2020 for enabling human rights abuses in China', url: 'https://www.govinfo.gov/content/pkg/FR-2020-12-22/html/2020-28031.htm' },
        { flag: '🇺🇸', text: 'US investors barred from its shares since December 2021', url: 'https://home.treasury.gov/news/press-releases/jy0538' },
        { flag: '🇺🇸', text: 'New models refused US approval since December 2025. DJI is challenging this in court', url: 'https://dronexl.co/2026/12/24/dji-ninth-circuit-stays-lawsuit-expedites-mandamus-february-2027/' },
      ],
    },
  ];

  const criticalInfrastructure = [
    {
      sector: '5G Networks',
      companies: 'Huawei, ZTE',
      risk: 'CRITICAL',
      concern: 'Backdoor access, data interception, network control',
      affected: '170+ countries with Huawei equipment'
    },
    {
      sector: 'Ports & Shipping',
      companies: 'COSCO, China Merchants',
      risk: 'HIGH',
      concern: 'Strategic chokepoints, intelligence gathering',
      affected: '100+ ports globally'
    },
    {
      sector: 'Power Grids',
      companies: 'State Grid, CGN',
      risk: 'HIGH',
      concern: 'Critical infrastructure control, potential sabotage',
      affected: 'Multiple countries including Philippines, Australia'
    },
    {
      sector: 'Undersea Cables',
      companies: 'HMN Technologies (Huawei Marine)',
      risk: 'CRITICAL',
      concern: 'Internet traffic interception, data surveillance',
      affected: '25% of global undersea cables'
    },
    {
      sector: 'Smart Cities',
      companies: 'Huawei Safe City, Hikvision',
      risk: 'CRITICAL',
      concern: 'Mass surveillance infrastructure export',
      affected: '100+ Safe City projects globally'
    }
  ];

  const dataCollection = [
    {
      app: 'TikTok',
      company: 'ByteDance',
      users: '1B+',
      risk: 'HIGH',
      concerns: 'Data harvesting, algorithm manipulation, CCP access'
    },
    {
      app: 'WeChat',
      company: 'Tencent',
      users: '1.2B+',
      risk: 'CRITICAL',
      concerns: 'Surveillance of diaspora, censorship, data sharing with CCP'
    },
    {
      app: 'BGI Genomics',
      company: 'BGI Group',
      users: 'Millions',
      risk: 'CRITICAL',
      concerns: 'Genetic data collection via prenatal tests'
    },
    {
      app: 'Temu/Pinduoduo',
      company: 'PDD Holdings',
      users: '100M+',
      risk: 'HIGH',
      concerns: 'Aggressive data collection, malware concerns'
    },
    {
      app: 'Shein',
      company: 'Roadget Business',
      users: '150M+',
      risk: 'MEDIUM',
      concerns: 'Supply chain opacity, data collection'
    }
  ];

  const globalResponse = [
    { country: '🇺🇸 USA', actions: 'Export blacklist (Entity List), CHIPS Act, Huawei and ZTE equipment restrictions. TikTok\'s US business moved to a joint venture in January 2026; ByteDance kept 19.9%', url: 'https://www.datacenterdynamics.com/en/news/tiktok-us-spin-off-finalized-led-by-oracle-silver-lake-and-mgx/' },
    { country: '🇬🇧 UK', actions: 'Huawei out of 5G networks by the end of 2027; Chinese cameras restricted at sensitive government sites', url: 'https://www.gov.uk/government/news/huawei-to-be-removed-from-uk-5g-networks-by-2027' },
    { country: '🇦🇺 Australia', actions: 'Huawei and ZTE 5G ban, foreign investment screening', url: 'https://techcrunch.com/2018/08/22/australia-bans-huawei-and-zte-from-supplying-technology-for-its-5g-network/' },
    { country: '🇯🇵 Japan', actions: 'Huawei/ZTE restrictions, economic security law' },
    { country: '🇸🇪 Sweden', actions: 'Huawei 5G ban, upheld on appeal in 2022', url: 'https://www.euronews.com/2022/06/22/sweden-huawei-tech' },
    { country: '🇮🇳 India', actions: 'Blocked 59 apps including TikTok in June 2020, and 161 more by that November', url: 'https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=1635206' },
    { country: '🇪🇺 EU', actions: 'In 2023 the Commission backed member states that restrict Huawei and ZTE; in January 2026 it proposed a mandatory phase-out of high-risk suppliers', url: 'https://www.securityweek.com/eu-plans-phase-out-of-high-risk-telecom-suppliers-in-proposals-seen-as-targeting-china/' },
    { country: '🇨🇦 Canada', actions: 'Huawei/ZTE 5G ban announced in 2022, Hikvision ordered to close in 2025, TikTok government device ban', url: 'https://www.securityweek.com/canada-gives-hikvision-the-boot-on-national-security-grounds/' }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-[#0a0e14] border border-[#1c2a35] border-l-2 border-l-[#22d3ee] p-6">
        <div className="flex items-center gap-3 mb-4">
          <Monitor className="w-10 h-10 text-[#22d3ee]" />
          <div>
            <h2 className="text-2xl font-bold text-white">China Tech Threats</h2>
            <p className="text-slate-300">Surveillance technology and critical infrastructure risks</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-400">8</div>
            <div className="text-xs text-slate-400">Restricted Companies</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-400">170+</div>
            <div className="text-xs text-slate-400">Countries Affected</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">100+</div>
            <div className="text-xs text-slate-400">Safe City Projects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#22d3ee]">2B+</div>
            <div className="text-xs text-slate-400">App Users at Risk</div>
          </div>
        </div>
      </div>

      {/* Tabs */}

      {/* Surveillance Tech Tab */}
      <DisclosureSection title="Surveillance Tech">
          <div className="space-y-4">
            <div className="bg-[#111820] border border-[#1c2a35] p-6">
              <h3 className="text-xl font-bold text-white mb-4">Restricted Surveillance Companies</h3>
              <div className="space-y-3">
                {surveillanceCompanies.map((company, i) => (
                  <div key={i} className="bg-[#111820] p-4">
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                      <div>
                        <span className="text-white font-semibold text-lg">{company.name}</span>
                        <span className="text-slate-400 text-sm ml-2">({company.type})</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className={`text-xs px-2 py-1 rounded ${
                          company.threat === 'CRITICAL' ? 'bg-red-900/50 text-red-300' :
                          company.threat === 'HIGH' ? 'bg-orange-900/50 text-orange-300' :
                          'bg-yellow-900/50 text-yellow-300'
                        }`}>{company.threat}</span>
                        <span className="text-xs px-2 py-1 rounded bg-[#111820]/50 text-[#22d3ee]">{company.status}</span>
                      </div>
                    </div>
                    <p className="text-slate-300 text-sm">{company.details}</p>
                    <ul className="mt-2 space-y-1">
                      {company.actions.map((action) => (
                        <li key={action.url} className="text-sm">
                          <span className="mr-2">{action.flag}</span>
                          <a href={action.url} target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">{action.text}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
      </DisclosureSection>

      {/* Critical Infrastructure Tab */}
      <DisclosureSection title="Critical Infrastructure">
          <div className="space-y-4">
            <div className="bg-[#111820] border border-[#1c2a35] p-6">
              <h3 className="text-xl font-bold text-white mb-4">Critical Infrastructure Risks</h3>
              <div className="space-y-4">
                {criticalInfrastructure.map((item, i) => (
                  <div key={i} className="bg-[#111820] p-4">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-white font-semibold">{item.sector}</span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        item.risk === 'CRITICAL' ? 'bg-red-900/50 text-red-300' :
                        'bg-orange-900/50 text-orange-300'
                      }`}>{item.risk} RISK</span>
                    </div>
                    <p className="text-slate-400 text-sm mb-1">Companies: {item.companies}</p>
                    <p className="text-slate-300 text-sm mb-1">Concern: {item.concern}</p>
                    <p className="text-slate-400 text-xs">Affected: {item.affected}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
      </DisclosureSection>

      {/* Data Collection Tab */}
      <DisclosureSection title="Data Collection">
          <div className="space-y-4">
            <div className="bg-[#111820] border border-[#1c2a35] p-6">
              <h3 className="text-xl font-bold text-white mb-4">Data Collection Risks</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-400 border-b border-[#1c2a35]">
                      <th className="pb-2">App/Service</th>
                      <th className="pb-2">Company</th>
                      <th className="pb-2">Users</th>
                      <th className="pb-2">Risk</th>
                      <th className="pb-2">Concerns</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dataCollection.map((item, i) => (
                      <tr key={i} className="border-b border-[#1c2a35]">
                        <td className="py-3 text-white font-semibold">{item.app}</td>
                        <td className="py-3 text-slate-300">{item.company}</td>
                        <td className="py-3 text-slate-300">{item.users}</td>
                        <td className="py-3">
                          <span className={`text-xs px-2 py-1 rounded ${
                            item.risk === 'CRITICAL' ? 'bg-red-900/50 text-red-300' :
                            item.risk === 'HIGH' ? 'bg-orange-900/50 text-orange-300' :
                            'bg-yellow-900/50 text-yellow-300'
                          }`}>{item.risk}</span>
                        </td>
                        <td className="py-3 text-slate-400 text-xs">{item.concerns}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          
            <div className="bg-red-900/30 border border-red-700 p-4">
              <h4 className="text-red-300 font-semibold mb-2"><AlertTriangle className="w-4 h-4 inline mr-1" /> BGI Genomics Warning</h4>
              <p className="text-slate-300 text-sm">
                BGI has collected genetic data from millions of women through its prenatal tests and has worked with
                the Chinese military on genetic research,{' '}
                <a href="https://globalnews.ca/news/8009175/china-company-harvests-data-millions-of-women" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">Reuters found in 2021</a>.
                The US put BGI units on its export blacklist in 2020 over the repression of Muslim minorities, and{' '}
                <a href="https://www.govinfo.gov/content/pkg/FR-2023-03-06/html/2023-04558.htm" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">three more in 2023</a>{' '}
                over the risk that their genetic data feeds state surveillance.
              </p>
            </div>
          </div>
      </DisclosureSection>

      {/* Global Response Tab */}
      <DisclosureSection title="Global Response">
          <div className="space-y-4">
            <div className="bg-[#111820] border border-[#1c2a35] p-6">
              <h3 className="text-xl font-bold text-white mb-4">Global Response to China Tech</h3>
              <div className="space-y-3">
                {globalResponse.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 bg-[#111820] p-3">
                    <span className="text-xl">{item.country.split(' ')[0]}</span>
                    <div>
                      <span className="text-white font-semibold">{item.country.split(' ').slice(1).join(' ')}</span>
                      <p className="text-slate-400 text-sm">{item.actions}</p>
                      {item.url && (
                        <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline text-xs">
                          Source<span className="sr-only">: {item.country.split(' ').slice(1).join(' ')}</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          
            <div className="bg-green-900/30 border border-green-700 p-4">
              <h4 className="text-green-300 font-semibold mb-2">✅ What You Can Do</h4>
              <ul className="text-slate-300 text-sm space-y-1">
                <li>• Avoid Chinese-made surveillance cameras (Hikvision, Dahua)</li>
                <li>• Use non-Chinese alternatives for smart home devices</li>
                <li>• Be cautious with TikTok, WeChat, and other Chinese apps</li>
                <li>• Support legislation restricting Chinese tech in critical infrastructure</li>
                <li>• Check if your local government uses Chinese surveillance tech</li>
              </ul>
            </div>
          </div>
      </DisclosureSection>

      {/* Resources */}
      <div className="bg-[#111820] border border-[#1c2a35] p-6">
        <h3 className="text-lg font-bold text-white mb-4"><BookOpen className="w-5 h-5 inline mr-1" /> Resources</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <a href="https://www.aspi.org.au/report/mapping-chinas-tech-giants" target="_blank" rel="noopener noreferrer" className="bg-[#111820] hover:bg-[#1c2a35] p-4">
            <h4 className="text-white font-semibold">ASPI Tech Tracker</h4>
            <p className="text-slate-400 text-sm">Mapping China's tech giants</p>
          </a>
          <a href="https://www.csis.org/analysis/chinas-digital-silk-road" target="_blank" rel="noopener noreferrer" className="bg-[#111820] hover:bg-[#1c2a35] p-4">
            <h4 className="text-white font-semibold">CSIS Digital Silk Road</h4>
            <p className="text-slate-400 text-sm">Analysis of tech expansion</p>
          </a>
          <a href="https://www.bis.doc.gov/index.php/policy-guidance/lists-of-parties-of-concern/entity-list" target="_blank" rel="noopener noreferrer" className="bg-[#111820] hover:bg-[#1c2a35] p-4">
            <h4 className="text-white font-semibold">US Entity List</h4>
            <p className="text-slate-400 text-sm">Official export blacklist</p>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ChinaTechThreats;
