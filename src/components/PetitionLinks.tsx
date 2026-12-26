/**
 * PetitionLinks — Curated directory of active petitions and campaigns
 * related to CCP human rights issues. Categorised by urgency and topic.
 *
 * @module PetitionLinks
 */
import { PenLine, Megaphone } from 'lucide-react';

const PetitionLinks = () => {

  // Each link was opened and read on 2026-12-26. No signature counts: they go
  // stale, and the ones shown before matched no real petition.
  const petitions = [
    {
      id: 1,
      title: 'Free Jimmy Lai',
      organization: 'Support Jimmy Lai campaign',
      urgency: 'CRITICAL',
      url: 'https://supportjimmylai.com/',
      cta: 'Open Campaign',
      description: 'Call for the release of Hong Kong publisher Jimmy Lai, sentenced to 20 years in prison in February 2026.',
      actions: ['Share his story', 'Write to your MP/Representative', 'Follow the case updates']
    },
    {
      id: 2,
      title: 'Free Rahile Dawut and Other Uyghur Scholars',
      organization: 'Change.org, listed by the Uyghur Human Rights Project',
      urgency: 'CRITICAL',
      url: 'https://www.change.org/p/xi-jinping-petition-for-the-immediate-release-of-professor-rahile-dawut-and-other-uyghur-scholars',
      cta: 'Sign Now',
      description: 'Petition for the immediate release of Uyghur folklore professor Rahile Dawut and other detained scholars.',
      actions: ['Sign petition', 'Share the petition']
    },
    {
      id: 3,
      title: 'Tell Shein: Stop Profiting from Uyghur Forced Labor',
      organization: 'Action Network, listed by the Uyghur Human Rights Project',
      urgency: 'HIGH',
      url: 'https://actionnetwork.org/petitions/tell-shein-stop-profiting-from-uyghur-forced-labor',
      cta: 'Sign Now',
      description: 'Petition calling on the fashion company Shein to stop profiting from Uyghur forced labor.',
      actions: ['Sign petition', 'Check brands before you buy']
    },
    {
      id: 4,
      title: 'End Uyghur Forced Labor',
      organization: 'Coalition to End Forced Labour in the Uyghur Region',
      urgency: 'HIGH',
      url: 'https://enduyghurforcedlabour.org/call-to-action/',
      cta: 'Read the Call to Action',
      description: 'Call on companies in every industry to remove the Uyghur Region from their supply chains.',
      actions: ['Ask your organization to endorse it', 'Send it to brands you buy from']
    },
    {
      id: 5,
      title: 'Sanction Hong Kong Rights Abusers',
      organization: 'Hong Kong Watch',
      urgency: 'HIGH',
      url: 'https://www.hongkongwatch.org/sanctions',
      cta: 'Open Campaign',
      description: 'Urge governments to impose targeted sanctions on people responsible for human rights violations in Hong Kong.',
      actions: ['Contact your foreign ministry', 'Support sanctions legislation']
    },
    {
      id: 6,
      title: 'Free Tibet',
      organization: 'Free Tibet',
      urgency: 'HIGH',
      url: 'https://freetibet.org/take-action/join-a-campaign/',
      cta: 'Choose a Campaign',
      description: 'Current campaigns on forced displacement, Tibetan children and the intimidation of Tibetans in exile.',
      actions: ['Join a campaign', 'Share it with others']
    }
  ];

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'CRITICAL': return 'bg-red-600 text-white';
      case 'HIGH': return 'bg-orange-500 text-white';
      case 'MEDIUM': return 'bg-yellow-500 text-black';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <PenLine className="w-5 h-5" /> Petitions and Campaigns
        </h2>
        <span className="text-sm text-slate-400">{petitions.length} campaigns</span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {petitions.map((petition) => (
          <div
            key={petition.id}
            className="bg-[#111820] border border-[#1c2a35] overflow-hidden hover:border-[#2a9a52] transition-colors"
          >
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-white">{petition.title}</h3>
                <span className={`px-2 py-0.5 rounded text-xs font-semibold ${getUrgencyColor(petition.urgency)}`}>
                  {petition.urgency}
                </span>
              </div>
              
              <p className="text-sm text-slate-400 mb-3">{petition.organization}</p>
              
              {/* Native, so the details open without JavaScript */}
              <details className="mb-3">
                <summary className="text-sm text-[#22d3ee] hover:text-white cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="summary-open:hidden">Details and actions +</span>
                  <span className="hidden summary-open:inline">Hide details −</span>
                  <span className="sr-only">: {petition.title}</span>
                </summary>
                <div className="mt-2 p-3 bg-[#0a0e14]/50">
                  <p className="text-sm text-slate-300 mb-2">{petition.description}</p>
                  <div className="space-y-1">
                    <p className="text-xs text-slate-400 font-semibold">Actions you can take:</p>
                    {petition.actions.map((action, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <span className="text-green-400">✓</span>
                        {action}
                      </div>
                    ))}
                  </div>
                </div>
              </details>

              <div className="flex gap-2">
                <a
                  href={petition.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white text-center py-2 px-4 text-sm font-semibold transition-colors"
                >
                  {petition.cta}
                  <span className="sr-only">: {petition.title}</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="bg-[#0a0e14] border border-[#1c2a35] border-l-2 border-l-red-500 p-4 mt-6">
        <div className="flex items-center gap-3">
          <Megaphone className="w-8 h-8 text-slate-300" />
          <div>
            <h3 className="font-bold text-white">Your Voice Matters</h3>
            <p className="text-sm text-slate-300">
              Every signature helps build pressure on governments and corporations to act against CCP human rights abuses.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PetitionLinks;
