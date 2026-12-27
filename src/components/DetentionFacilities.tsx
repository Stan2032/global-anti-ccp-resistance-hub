

/**
 * DetentionFacilities — Database of detention facilities used for political
 * imprisonment. Filterable by region with satellite evidence and capacity data.
 *
 * @module DetentionFacilities
 */
import React, { useState } from 'react';
import { Building2, MapPin, ExternalLink, AlertTriangle, Search, Eye, ChevronDown } from 'lucide-react';
import { SourcesList } from './ui/SourceAttribution';
import detentionResearchData from '../data/detention_facilities_research.json';

interface SourceLink {
  name: string;
  url: string;
}

// Import facility data from JSON — previously hardcoded in this component
const facilities = (detentionResearchData.facilities || []).map(f => ({
  id: f.id,
  name: f.name,
  chineseName: f.chinese_name,
  type: f.type,
  region: f.region,
  city: f.city,
  coordinates: f.coordinates,
  estimatedCapacity: f.estimated_capacity,
  status: f.status,
  firstDocumented: f.first_documented,
  description: f.description,
  evidence: f.evidence,
  sources: f.sources,
  sourceLinks: ('source_links' in f ? f.source_links : []) as SourceLink[],
  lastVerified: ('last_verified' in f ? f.last_verified : null) as string | null,
  satelliteImage: f.satellite_image_url || null,
}));

const regions = ['All Regions', 'Xinjiang', 'Tibet', 'Hong Kong', 'Mainland China'];
const types = ['All Types', 'Internment Camp', 'Prison', 'Detention Center', 'Maximum Security Prison', 'Secret Detention'];

// Process research data into source attribution format
const MAX_DESCRIPTION_LENGTH = 100;

interface TrustedSource {
  type: string;
  org: string;
  name?: string;
  nameTemplate?: string;
}

// Trusted source domain mappings for categorisation
const TRUSTED_SOURCES: Record<string, TrustedSource> = {
  'xjdp.aspi.org.au': { type: 'NGO Report', org: 'Australian Strategic Policy Institute (ASPI)', name: 'ASPI Xinjiang Data Project' },
  'www.rand.org': { type: 'Academic Research', org: 'RAND Corporation', name: 'Tibet Prison Analysis' },
  'www.ap.org': { type: 'News Report', org: 'Associated Press', nameTemplate: 'AP Investigation: {region}' },
  'savetibet.org': { type: 'NGO Report', org: 'International Campaign for Tibet', nameTemplate: 'Tibet Report: {region}' },
  'en.wikipedia.org': { type: 'Reference', org: 'Wikipedia', nameTemplate: '{region}' },
  'www.hrw.org': { type: 'Human Rights Report', org: 'Human Rights Watch', nameTemplate: 'HRW Report: {region}' },
  'bitterwinter.org': { type: 'News Report', org: 'Bitter Winter', nameTemplate: '{region}' },
  'www.csd.gov.hk': { type: 'Government Document', org: 'Hong Kong Correctional Services Department', name: 'Hong Kong Prison Facilities' },
  'www.amnesty.org': { type: 'Human Rights Report', org: 'Amnesty International', name: 'Hong Kong Prison Conditions' },
  'www.aninews.in': { type: 'News Report', org: 'ANI News', nameTemplate: '{region}' },
  'faluninfo.net': { type: 'News Report', org: 'Falun Dafa Info Center', nameTemplate: '{region}' }
};

const truncateDescription = (text: string | undefined, maxLength: number): string => {
  if (!text) return 'See source';
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
};

const categorizeDomain = (domain: string, region: string) => {
  // Check exact domain match first
  if (TRUSTED_SOURCES[domain]) {
    const source = TRUSTED_SOURCES[domain];
    return {
      type: source.type,
      organization: source.org,
      name: source.name || (source.nameTemplate ? source.nameTemplate.replace('{region}', region) : region),
      verified: source.type === 'Government Document' || source.type === 'Academic Research' || 
               source.org.includes('ASPI') || source.org.includes('RAND')
    };
  }
  
  // Fallback for generic sources
  return {
    type: 'Research Report',
    organization: '',
    name: region,
    verified: false
  };
};

interface ResearchSource {
  name: string;
  url: string;
  type: string;
  organization: string;
  verified: boolean;
  description: string;
}

const processResearchSources = (): ResearchSource[] => {
  const sources: ResearchSource[] = [];
  const seen = new Set();
  
  (detentionResearchData?.results || []).forEach(result => {
    const data = result.output;
    if (data.source_url && !seen.has(data.source_url)) {
      seen.add(data.source_url);
      
      // Parse URL to extract domain (trusted data source, not user input)
      let domain: string;
      try {
        domain = new URL(data.source_url).hostname;
      } catch {
        // If URL parsing fails, skip this entry
        return;
      }
      
      // Categorize using exact domain matching
      const category = categorizeDomain(domain, data.region);
      
      sources.push({
        name: category.name,
        url: data.source_url,
        type: category.type,
        organization: category.organization,
        verified: category.verified,
        description: `Facility count: ${data.facility_count || 'Unknown'}. Key facilities: ${truncateDescription(data.key_facilities, MAX_DESCRIPTION_LENGTH)}`
      });
    }
  });
  
  return sources;
};

const researchSources = processResearchSources();

export default function DetentionFacilities() {
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [selectedType, setSelectedType] = useState('All Types');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFacilities = facilities.filter(facility => {
    if (selectedRegion !== 'All Regions' && facility.region !== selectedRegion) return false;
    if (selectedType !== 'All Types' && facility.type !== selectedType) return false;
    if (searchQuery && !facility.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !facility.city.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const getTypeColor = (type: string): string => {
    const colors: Record<string, string> = {
      'Internment Camp': 'bg-red-600',
      'Prison': 'bg-orange-600',
      'Detention Center': 'bg-yellow-600',
      'Maximum Security Prison': 'bg-[#22d3ee]',
      'Secret Detention': 'bg-gray-600',
    };
    return colors[type] || 'bg-gray-600';
  };

  const totalCapacity = facilities.reduce((sum, f) => {
    const num = parseInt(f.estimatedCapacity.replace(/[^0-9]/g, '')) || 0;
    return sum + num;
  }, 0);

  /** Everything the drill-down view held, shown inside each facility's <details>. */
  const renderDetails = (facility: (typeof facilities)[number]) => (
      <div className="border-t border-[#1c2a35]">
        {/* Quick Facts */}
        <div className="p-6 border-b border-[#1c2a35] grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#0a0e14]/50 p-3">
            <p className="text-xs text-slate-400 mb-1">Estimated Capacity</p>
            <p className="text-white font-medium">{facility.estimatedCapacity}</p>
          </div>
          <div className="bg-[#0a0e14]/50 p-3">
            <p className="text-xs text-slate-400 mb-1">First Documented</p>
            <p className="text-white font-medium">{facility.firstDocumented}</p>
          </div>
          <div className="bg-[#0a0e14]/50 p-3">
            <p className="text-xs text-slate-400 mb-1">Region</p>
            <p className="text-white font-medium">{facility.region}</p>
          </div>
          <div className="bg-[#0a0e14]/50 p-3">
            <p className="text-xs text-slate-400 mb-1">Status</p>
            <p className={`font-medium ${facility.status === 'Active' ? 'text-red-400' : 'text-slate-400'}`}>
              {facility.status}
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="p-6 border-b border-[#1c2a35]">
          <h4 className="text-lg font-semibold text-white mb-3">Description</h4>
          <p className="text-slate-300">{facility.description}</p>
        </div>

        {/* Evidence */}
        <div className="p-6 border-b border-[#1c2a35]">
          <h4 className="text-lg font-semibold text-white flex items-center gap-2">
            <Eye className="w-5 h-5 text-[#22d3ee]" />
            Documented Evidence
          </h4>
          <ul className="mt-4 space-y-2">
            {facility.evidence.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-300">
                <span className="text-[#22d3ee] mt-1">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Sources */}
        <div className="p-6 border-b border-[#1c2a35]">
          <h4 className="text-sm font-semibold text-slate-400 mb-2">Sources</h4>
          <div className="flex flex-wrap gap-2">
            {facility.sourceLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 bg-[#111820] rounded text-sm text-[#22d3ee] underline hover:text-white"
              >
                {link.name}
              </a>
            ))}
            {facility.sourceLinks.length === 0 && facility.sources.map((source, i) => (
              <span key={i} className="px-2 py-1 bg-[#111820] rounded text-sm text-slate-300">
                {source}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-400">
            {facility.lastVerified ? `Last checked ${facility.lastVerified}` : 'Not yet checked against its sources'}
          </p>
        </div>

        {/* Satellite Imagery Link */}
        {facility.satelliteImage && (
          <div className="p-6">
            <a
              href={facility.satelliteImage}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-3 bg-[#22d3ee] hover:bg-[#22d3ee]/80 text-[#0a0e14] transition-colors"
            >
              <ExternalLink className="w-5 h-5" />
              View Satellite Imagery (ASPI Xinjiang Data Project)
            </a>
          </div>
        )}

        {/* Coordinates */}
        {facility.coordinates && (
          <div className="px-6 pb-6">
            <p className="text-xs text-slate-400">
              Coordinates: {facility.coordinates.lat.toFixed(4)}°N, {facility.coordinates.lng.toFixed(4)}°E
            </p>
          </div>
        )}
      </div>
  );

  return (
    <div className="bg-[#111820]/50 p-6 border border-[#1c2a35]">
      <div className="flex items-center gap-3 mb-6">
        <Building2 className="w-6 h-6 text-red-400" />
        <div>
          <h2 className="text-xl font-bold text-white">Detention Facility Database</h2>
          <p className="text-sm text-slate-400">Documented detention centers, prisons, and internment camps</p>
        </div>
      </div>

      {/* Warning */}
      <div className="mb-6 p-4 bg-red-900/20 border border-red-700">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-red-300 font-medium">Sensitive Content Warning</p>
            <p className="text-sm text-slate-400 mt-1">
              This database documents facilities where severe human rights abuses have been reported, 
              including torture, forced labor, and deaths in custody.
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-[#0a0e14]/50 p-4 text-center">
          <p className="text-2xl font-bold text-white">{facilities.length}</p>
          <p className="text-xs text-slate-400">Facilities Documented</p>
        </div>
        <div className="bg-[#0a0e14]/50 p-4 text-center">
          <p className="text-2xl font-bold text-red-400">{totalCapacity.toLocaleString()}+</p>
          <p className="text-xs text-slate-400">Est. Total Capacity</p>
        </div>
        <div className="bg-[#0a0e14]/50 p-4 text-center">
          <p className="text-2xl font-bold text-white">{new Set(facilities.map(f => f.region)).size}</p>
          <p className="text-xs text-slate-400">Regions</p>
        </div>
        <div className="bg-[#0a0e14]/50 p-4 text-center">
          <p className="text-2xl font-bold text-white">{facilities.filter(f => f.status === 'Active').length}</p>
          <p className="text-xs text-slate-400">Listed as Active</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            aria-label="Search detention facilities"
            type="text"
            placeholder="Search detention facilities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#111820] border border-[#1c2a35] text-white placeholder:text-slate-400"
          />
        </div>
        <select
          aria-label="Filter facilities by region"
          value={selectedRegion}
          onChange={(e) => setSelectedRegion(e.target.value)}
          className="bg-[#111820] text-white text-sm px-3 py-2 border border-[#1c2a35]"
        >
          {regions.map(region => (
            <option key={region} value={region}>{region}</option>
          ))}
        </select>
        <select
          aria-label="Filter facilities by type"
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="bg-[#111820] text-white text-sm px-3 py-2 border border-[#1c2a35]"
        >
          {types.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      {/* Facilities Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filteredFacilities.map(facility => (
          <details
            key={facility.id}
            className="bg-[#0a0e14]/50 border border-[#1c2a35] hover:border-[#2a9a52] transition-colors self-start"
          >
            <summary
              className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 p-4 cursor-pointer list-none
                         hover:bg-[#0a0e14]/70 focus-visible:outline focus-visible:outline-2
                         focus-visible:outline-[#4afa82] [&::-webkit-details-marker]:hidden"
            >
              <span className="row-span-2 w-10 h-10 bg-[#111820] flex items-center justify-center">
                <Building2 className="w-5 h-5 text-red-400" />
              </span>
              <h3 className="text-white font-semibold break-words self-end">{facility.name}</h3>
              <ChevronDown
                className="row-span-2 w-4 h-4 text-slate-400 transition-transform summary-open:rotate-180"
                aria-hidden="true"
              />
              <span className="text-xs text-slate-400 self-start">{facility.chineseName}</span>
              <span className="col-span-3 flex flex-wrap items-center gap-2 mt-3">
                <span className={`px-1.5 py-0.5 rounded text-xs font-medium text-white ${getTypeColor(facility.type)}`}>
                  {facility.type}
                </span>
                {facility.status === 'Active' && (
                  <span className="px-1.5 py-0.5 rounded text-xs bg-red-900 text-red-300">Active</span>
                )}
              </span>
              <span className="col-span-3 flex flex-wrap items-center justify-between gap-2 mt-2 text-xs text-slate-400">
                <span className="flex items-center gap-2">
                  <MapPin className="w-3 h-3" />
                  {facility.city}, {facility.region}
                </span>
                <span>Cap: {facility.estimatedCapacity}</span>
              </span>
            </summary>
            {renderDetails(facility)}
          </details>
        ))}
      </div>

      {filteredFacilities.length === 0 && (
        <div className="text-center py-8 text-slate-400">
          <Building2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No facilities match your search</p>
        </div>
      )}

      {/* Resources */}
      <div className="mt-6 p-4 bg-[#0a0e14]/50 border border-[#1c2a35]">
        <h3 className="text-sm font-semibold text-white mb-3">Research Resources</h3>
        <div className="grid md:grid-cols-3 gap-3">
          <a
            href="https://xjdp.aspi.org.au/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-3 bg-[#111820] hover:bg-[#1c2a35] transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-[#22d3ee]" />
            <div>
              <p className="text-sm text-white">ASPI Xinjiang Data Project</p>
              <p className="text-xs text-slate-400">Satellite imagery database</p>
            </div>
          </a>
          <a
            href="https://www.xinjiangpolicefiles.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-3 bg-[#111820] hover:bg-[#1c2a35] transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-[#22d3ee]" />
            <div>
              <p className="text-sm text-white">Xinjiang Police Files</p>
              <p className="text-xs text-slate-400">Leaked internal documents</p>
            </div>
          </a>
          <a
            href="https://shahit.biz/eng/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-3 bg-[#111820] hover:bg-[#1c2a35] transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-[#22d3ee]" />
            <div>
              <p className="text-sm text-white">Xinjiang Victims Database</p>
              <p className="text-xs text-slate-400">35,000+ documented victims</p>
            </div>
          </a>
        </div>
      </div>

      {/* Research Sources */}
      <div className="mt-6">
        <SourcesList 
          sources={researchSources} 
          title="Research & Data Sources"
          compact={false}
        />
      </div>
    </div>
  );
}
