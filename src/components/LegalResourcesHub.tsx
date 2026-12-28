/**
 * LegalResourcesHub — Directory of legal resources, pro-bono contacts,
 * and asylum guidance for victims of CCP repression.
 *
 * @module LegalResourcesHub
 */
import React, { useState } from 'react';
import { Scale, Search, ExternalLink, AlertTriangle, CheckCircle, Phone, Mail } from 'lucide-react';

const LegalResourcesHub = () => {
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const legalResources = [
    // United States
    {
      country: 'United States',
      region: 'North America',
      topics: ['Asylum', 'Immigration', 'Transnational Repression'],
      resources: [
        {
          title: 'Find Free or Low-Cost Immigration Legal Help',
          type: 'Directory',
          topic: 'Asylum',
          description: 'Search by state, county or detention facility for nonprofit immigration legal services in the US.',
          organization: 'Immigration Advocates Network',
          url: 'https://www.immigrationadvocates.org/legaldirectory/',
          lastUpdated: '2026-12',
          language: 'English'
        },
        {
          title: 'Reporting CCP Transnational Repression to FBI',
          type: 'Guide',
          topic: 'Transnational Repression',
          description: 'How to report harassment, intimidation, or threats from CCP agents to US authorities. Includes FBI contact information and what evidence to gather.',
          organization: 'FBI',
          url: 'https://www.fbi.gov/investigate/counterintelligence/transnational-repression',
          lastUpdated: '2024-10',
          language: 'English'
        },
        {
          title: 'Pro Bono Legal Services Directory',
          type: 'Directory',
          topic: 'Immigration',
          description: 'The official US government list of lawyers and groups that offer free help to people in immigration court.',
          organization: 'US Department of Justice',
          url: 'https://www.justice.gov/eoir/list-pro-bono-legal-service-providers',
          lastUpdated: '2026-12',
          language: 'English, Spanish, Chinese'
        },
        {
          title: 'Uyghur Forced Labor Prevention Act Guidance',
          type: 'Legal Document',
          topic: 'Immigration',
          description: 'Information on how UFLPA affects immigration cases and asylum applications for Uyghurs.',
          organization: 'US Customs and Border Protection',
          url: 'https://www.cbp.gov/trade/forced-labor/UFLPA',
          lastUpdated: '2024-09',
          language: 'English'
        }
      ],
      emergencyContacts: [
        {
          name: 'FBI Transnational Repression Hotline',
          phone: '1-800-CALL-FBI',
          email: 'https://tips.fbi.gov',
          description: 'Report CCP harassment or intimidation'
        },
        {
          name: 'Human Rights First',
          phone: '(212) 845-5200',
          email: 'https://humanrightsfirst.org/contact/',
          description: 'Main office line. The group matches some asylum seekers with volunteer lawyers.'
        }
      ]
    },

    // Canada
    {
      country: 'Canada',
      region: 'North America',
      topics: ['Asylum', 'Immigration', 'Transnational Repression'],
      resources: [
        {
          title: 'Refugee Claim Process in Canada',
          type: 'Guide',
          topic: 'Asylum',
          description: 'Step-by-step guide to making a refugee claim in Canada, including eligibility and documentation.',
          organization: 'Immigration, Refugees and Citizenship Canada',
          url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/refugees.html',
          lastUpdated: '2024-11',
          language: 'English, French, Chinese'
        },
        {
          title: 'Reporting Foreign Interference to RCMP',
          type: 'Guide',
          topic: 'Transnational Repression',
          description: 'How to report threats to national security to the Royal Canadian Mounted Police, by phone or online form.',
          organization: 'RCMP National Security Information Network',
          url: 'https://rcmp.ca/en/federal-policing/national-security/national-security-information-network',
          lastUpdated: '2026-12',
          language: 'English, French'
        },
        {
          title: 'Refugee Support Organizations',
          type: 'Directory',
          topic: 'Immigration',
          description: 'Member organizations that help refugees and immigrants across Canada, including community legal clinics.',
          organization: 'Canadian Council for Refugees',
          url: 'https://ccrweb.ca/en/members',
          lastUpdated: '2026-12',
          language: 'English, French'
        }
      ],
      emergencyContacts: [
        {
          name: 'RCMP National Security Information Network',
          phone: '1-800-420-5805',
          email: 'https://rcmp.ca/en/federal-policing/national-security/national-security-information-network',
          description: 'Report threats to national security. In immediate danger, call 911.'
        }
      ]
    },

    // United Kingdom
    {
      country: 'United Kingdom',
      region: 'Europe',
      topics: ['Asylum', 'Immigration', 'Transnational Repression', 'BN(O) Visa'],
      resources: [
        {
          title: 'BN(O) Visa Route for Hong Kongers',
          type: 'Guide',
          topic: 'BN(O) Visa',
          description: 'Complete guide to British National (Overseas) visa pathway for Hong Kong residents. Includes eligibility, application process, and settlement rights.',
          organization: 'UK Home Office',
          url: 'https://www.gov.uk/british-national-overseas-bno-visa',
          lastUpdated: '2024-12',
          language: 'English, Chinese'
        },
        {
          title: 'Asylum Application Process',
          type: 'Guide',
          topic: 'Asylum',
          description: 'The official guide to claiming asylum in the UK, including the screening and the asylum interview.',
          organization: 'UK Home Office',
          url: 'https://www.gov.uk/claim-asylum',
          lastUpdated: '2026-12',
          language: 'English, Multiple'
        },
        {
          title: 'If You Are a Victim of Transnational Repression',
          type: 'Guide',
          topic: 'Transnational Repression',
          description: 'Official UK guidance on what to do, how to report it to the police, and how to protect yourself.',
          organization: 'UK Government',
          url: 'https://www.gov.uk/government/publications/transnational-repression/what-to-do-if-you-think-you-are-the-victim-of-transnational-repression',
          lastUpdated: '2026-12',
          language: 'English'
        },
        {
          title: 'Find a Registered Immigration Adviser',
          type: 'Directory',
          topic: 'Immigration',
          description: 'How to find a registered adviser and check whether they charge a fee.',
          organization: 'UK Government',
          url: 'https://www.gov.uk/find-an-immigration-adviser',
          lastUpdated: '2026-12',
          language: 'English'
        }
      ],
      emergencyContacts: [
        {
          name: 'MI5 Reporting Line',
          phone: '0800 111 4645',
          email: 'https://www.mi5.gov.uk/contact-us',
          description: 'Report foreign interference'
        },
        {
          name: 'Hong Kong Watch',
          phone: '+44 20 7488 1867',
          email: 'info@hongkongwatch.org',
          description: 'Advocacy charity, not a legal service. Questions about BNO policy: bno@hongkongwatch.org'
        }
      ]
    },

    // Australia
    {
      country: 'Australia',
      region: 'Asia-Pacific',
      topics: ['Asylum', 'Immigration', 'Transnational Repression', 'Protection Visa'],
      resources: [
        {
          title: 'Protection Visa Application Guide',
          type: 'Guide',
          topic: 'Protection Visa',
          description: 'Guide to applying for protection visa (refugee status) in Australia.',
          organization: 'Department of Home Affairs',
          url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/protection-866',
          lastUpdated: '2024-11',
          language: 'English, Chinese'
        },
        {
          title: 'Reporting Foreign Interference',
          type: 'Guide',
          topic: 'Transnational Repression',
          description: 'How to report intimidation or harassment linked to a foreign government to the National Security Hotline, by phone or online. You can stay anonymous.',
          organization: 'Australian Government',
          url: 'https://www.nationalsecurity.gov.au/what-can-i-do/report-suspicious-behaviour',
          lastUpdated: '2026-12',
          language: 'English'
        },
        {
          title: 'Finding Legal or Migration Advice',
          type: 'Guide',
          topic: 'Immigration',
          description: 'How to find a registered migration agent for a refugee application in Australia, and what to expect from one.',
          organization: 'Refugee Council of Australia',
          url: 'https://www.refugeecouncil.org.au/migration-advice/',
          lastUpdated: '2026-12',
          language: 'English'
        }
      ],
      emergencyContacts: [
        {
          name: 'National Security Hotline',
          phone: '1800 123 400',
          email: 'https://www.nationalsecurity.gov.au/what-can-i-do/report-suspicious-behaviour',
          description: 'Report foreign interference, 24 hours a day'
        }
      ]
    },

    // Germany
    {
      country: 'Germany',
      region: 'Europe',
      topics: ['Asylum', 'Immigration'],
      resources: [
        {
          title: 'Asylum Application in Germany',
          type: 'Guide',
          topic: 'Asylum',
          description: 'Complete guide to asylum process in Germany, including BAMF interview preparation.',
          organization: 'Pro Asyl',
          url: 'https://www.proasyl.de/en/',
          lastUpdated: '2024-11',
          language: 'German, English, Chinese'
        },
        {
          title: 'Free Legal Counseling for Refugees',
          type: 'Directory',
          topic: 'Immigration',
          description: 'Free legal advice from volunteer law students across Germany. The association has merged and is building a new website.',
          organization: 'Law Clinics Deutschland (formerly Refugee Law Clinics)',
          url: 'https://www.rlc-deutschland.de',
          lastUpdated: '2026-12',
          language: 'German, English'
        }
      ],
      emergencyContacts: [
        {
          name: 'Pro Asyl Hotline',
          phone: '+49 69 24 23 14 20',
          email: 'proasyl@proasyl.de',
          description: 'Refugee legal support'
        }
      ]
    },

    // International
    {
      country: 'International',
      region: 'Global',
      topics: ['Asylum', 'Transnational Repression', 'Human Rights'],
      resources: [
        {
          title: 'UNHCR Help for Refugees and Asylum Seekers',
          type: 'Guide',
          topic: 'Asylum',
          description: 'How to apply for refugee status and contact the UNHCR office in the country you are in.',
          organization: 'UNHCR',
          url: 'https://help.unhcr.org/',
          lastUpdated: '2026-12',
          language: 'Multiple'
        },
        {
          title: 'Reporting Transnational Repression',
          type: 'Guide',
          topic: 'Transnational Repression',
          description: 'International guide on documenting and reporting CCP transnational repression to authorities and human rights organizations.',
          organization: 'Freedom House',
          url: 'https://freedomhouse.org/report/transnational-repression',
          lastUpdated: '2024-10',
          language: 'English'
        },
        {
          title: 'International Human Rights Law Resources',
          type: 'Legal Document',
          topic: 'Human Rights',
          description: 'Collection of international human rights law documents relevant to CCP abuses.',
          organization: 'Office of the High Commissioner for Human Rights',
          url: 'https://www.ohchr.org/en/instruments-and-mechanisms',
          lastUpdated: '2024-09',
          language: 'Multiple'
        }
      ],
      emergencyContacts: [
        {
          name: 'UNHCR headquarters',
          phone: '+41 22 739 8111',
          email: 'https://help.unhcr.org/',
          description: 'Office switchboard in Geneva, not an emergency line. For help, contact the office in your country through the website.'
        }
      ]
    }
  ];

  const countries = ['all', ...new Set(legalResources.map(r => r.country))];
  const topics = ['all', 'Asylum', 'Immigration', 'Transnational Repression', 'BN(O) Visa', 'Protection Visa', 'Human Rights'];

  const filteredResources = legalResources.filter(countryResource => {
    const matchesCountry = selectedCountry === 'all' || countryResource.country === selectedCountry;
    const matchesTopic = selectedTopic === 'all' || countryResource.topics.includes(selectedTopic);
    const matchesSearch = searchTerm === '' ||
      countryResource.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      countryResource.resources.some(r =>
        r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesCountry && matchesTopic && matchesSearch;
  });

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'Guide': 'text-[#22d3ee] bg-[#22d3ee]/10 border-[#1c2a35]',
      'Directory': 'text-green-400 bg-green-500/10 border-green-500/30',
      'Legal Document': 'text-[#22d3ee] bg-[#22d3ee]/10 border-[#1c2a35]'
    };
    return colors[type] || 'text-slate-400 bg-[#1c2a35]/20 border-[#1c2a35]/50';
  };

  return (
    <div className="bg-[#111820]/50 backdrop-blur-sm border border-[#1c2a35]/50 p-6">
      <div className="flex items-center gap-3 mb-6">
        <Scale className="w-8 h-8 text-[#22d3ee]" />
        <div>
          <h2 className="text-2xl font-bold text-white">Legal Resources Hub</h2>
          <p className="text-slate-400 text-sm">Country-specific legal information for asylum, immigration, and protection</p>
        </div>
      </div>

      {/* Important Notice */}
      <div className="bg-amber-500/10 border border-amber-500/30 p-4 mb-6">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-amber-400 font-bold mb-2">Important Legal Disclaimer</h3>
            <p className="text-slate-300 text-sm mb-2">
              This information is for general guidance only and does not constitute legal advice. Immigration and asylum laws are complex and change frequently. 
              Always consult with a qualified immigration lawyer for your specific situation.
            </p>
            <p className="text-slate-300 text-sm">
              <strong>If you are in immediate danger,</strong> contact local police and emergency services first.
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            aria-label="Search legal resources by country, topic, or keyword"
            type="text"
            placeholder="Search legal resources by country, topic, or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#0a0e14]/50 border border-[#1c2a35]/50 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#22d3ee]/50"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-400 mb-2">Country/Region</label>
            <div className="flex flex-wrap gap-2">
              {countries.slice(0, 7).map(country => (
                <button
                  key={country}
                  onClick={() => setSelectedCountry(country)}
                  className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                    selectedCountry === country
                      ? 'bg-[#22d3ee] text-[#0a0e14]'
                      : 'bg-[#0a0e14]/50 text-slate-400 hover:bg-[#0a0e14] hover:text-white border border-[#1c2a35]/50'
                  }`}
                >
                  {country === 'all' ? 'All Countries' : country}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-2">Legal Topic</label>
            <div className="flex flex-wrap gap-2">
              {topics.slice(0, 5).map(topic => (
                <button
                  key={topic}
                  onClick={() => setSelectedTopic(topic)}
                  className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                    selectedTopic === topic
                      ? 'bg-[#22d3ee] text-[#0a0e14]'
                      : 'bg-[#0a0e14]/50 text-slate-400 hover:bg-[#0a0e14] hover:text-white border border-[#1c2a35]/50'
                  }`}
                >
                  {topic === 'all' ? 'All Topics' : topic}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-[#0a0e14]/50 p-4 border border-[#1c2a35]/50">
          <div className="text-3xl font-bold text-[#22d3ee] mb-1">{legalResources.length}</div>
          <div className="text-sm text-slate-400">Countries</div>
        </div>
        <div className="bg-[#0a0e14]/50 p-4 border border-[#1c2a35]/50">
          <div className="text-3xl font-bold text-[#22d3ee] mb-1">{legalResources.reduce((acc, c) => acc + c.resources.length, 0)}</div>
          <div className="text-sm text-slate-400">Resources</div>
        </div>
        <div className="bg-[#0a0e14]/50 p-4 border border-[#1c2a35]/50">
          <div className="text-3xl font-bold text-green-400 mb-1">{legalResources.reduce((acc, c) => acc + c.emergencyContacts.length, 0)}</div>
          <div className="text-sm text-slate-400">Emergency Contacts</div>
        </div>
        <div className="bg-[#0a0e14]/50 p-4 border border-[#1c2a35]/50">
          <div className="text-3xl font-bold text-[#22d3ee] mb-1">{topics.length - 1}</div>
          <div className="text-sm text-slate-400">Topics</div>
        </div>
      </div>

      {/* Country Resources */}
      <div className="space-y-6">
        {filteredResources.map((countryResource, index) => (
          <div key={index} className="bg-[#0a0e14]/50 border border-[#1c2a35]/50 p-5">
            <div className="flex items-center gap-3 mb-4">
              <h3 className="text-2xl font-bold text-white">{countryResource.country}</h3>
              <span className="px-3 py-1 bg-[#111820] border border-[#1c2a35] rounded-full text-xs text-slate-300">
                {countryResource.region}
              </span>
            </div>

            {/* Resources */}
            <div className="space-y-3 mb-4">
              {countryResource.resources.map((resource, rIndex) => (
                <div key={rIndex} className="bg-[#111820]/50 p-4 border border-[#1c2a35]/50">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="text-lg font-semibold text-white">{resource.title}</h4>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getTypeColor(resource.type)}`}>
                          {resource.type}
                        </span>
                        <span className="px-2 py-1 rounded-full text-xs font-medium border text-slate-400 bg-[#111820] border-[#1c2a35]">
                          {resource.topic}
                        </span>
                        <span className="px-2 py-1 rounded-full text-xs font-medium border text-slate-400 bg-[#111820] border-[#1c2a35]">
                          {resource.language}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm mb-3">{resource.description}</p>

                  <div className="flex items-center justify-between pt-3 border-t border-[#1c2a35]/50">
                    <div className="text-xs text-slate-400">
                      <span className="font-medium">{resource.organization}</span>
                      <span className="mx-2">•</span>
                      <span>Updated {resource.lastUpdated}</span>
                    </div>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-1.5 bg-[#22d3ee] hover:bg-[#22d3ee]/80 text-[#0a0e14] transition-colors text-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Resource
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency Contacts */}
            {countryResource.emergencyContacts.length > 0 && (
              <div className="bg-red-500/10 border border-red-500/30 p-4">
                <h4 className="text-red-400 font-bold mb-3 flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Help and Reporting Contacts
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {countryResource.emergencyContacts.map((contact, cIndex) => (
                    <div key={cIndex} className="bg-[#111820]/50 rounded p-3">
                      <div className="font-medium text-white text-sm mb-1">{contact.name}</div>
                      <div className="text-xs text-slate-400 mb-2">{contact.description}</div>
                      {contact.phone && (
                        <a href={`tel:${contact.phone}`} className="block text-red-400 text-sm font-mono mb-1">
                          <span className="flex items-center gap-1"><Phone className="w-3 h-3 flex-shrink-0" /> {contact.phone}</span>
                        </a>
                      )}
                      {contact.email && (
                        <a
                          href={contact.email.includes('@') ? `mailto:${contact.email}` : contact.email}
                          className="block text-[#22d3ee] text-sm font-mono break-all hover:underline"
                          {...(contact.email.includes('@') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                        >
                          <span className="flex items-center gap-1"><Mail className="w-3 h-3 flex-shrink-0" /> {contact.email.replace(/^https:\/\/(www\.)?/, '')}</span>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <Scale className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400">No legal resources match your search criteria</p>
        </div>
      )}

      {/* General Advice */}
      <div className="mt-6 bg-[#0a0e14]/50 border border-[#1c2a35]/50 p-5">
        <h3 className="text-white font-bold mb-3 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-400" />
          General Legal Advice
        </h3>
        <div className="space-y-2 text-sm text-slate-300">
          <p>• <strong>Document everything:</strong> Keep records of all harassment, threats, or persecution you've experienced.</p>
          <p>• <strong>Seek professional help early:</strong> Immigration law is complex. Consult a qualified lawyer as soon as possible.</p>
          <p>• <strong>Be truthful:</strong> Always provide accurate information in asylum or immigration applications.</p>
          <p>• <strong>Preserve evidence:</strong> Save emails, messages, photos, and any other evidence of persecution.</p>
          <p>• <strong>Know your rights:</strong> Understand your legal rights in your host country.</p>
          <p>• <strong>Report threats:</strong> Always report CCP harassment or intimidation to local authorities.</p>
        </div>
      </div>
    </div>
  );
};

export default LegalResourcesHub;
