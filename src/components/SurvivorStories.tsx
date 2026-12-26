/**
 * SurvivorStories — First-person testimonies from survivors of CCP
 * detention, surveillance, and repression. Categorised by region.
 *
 * @module SurvivorStories
 */
import React, { useState } from 'react';
import ShareButtons from './ShareButtons';
import { SITE_URL } from '../utils/site';
import { BookOpen, Landmark, Building2, Mountain, Megaphone, Users, MessageSquare, User } from 'lucide-react';

const SurvivorStories = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Stories', Icon: BookOpen },
    { id: 'uyghur', name: 'Uyghur', Icon: Landmark },
    { id: 'hongkong', name: 'Hong Kong', Icon: Building2 },
    { id: 'tibet', name: 'Tibet', Icon: Mountain },
    { id: 'dissident', name: 'Dissidents', Icon: Megaphone },
    { id: 'family', name: 'Family Members', Icon: Users },
  ];

  const stories = [
    {
      id: 1,
      name: 'Tursunay Ziawudun',
      category: 'uyghur',
      location: 'Xinjiang → United States',
      year: '2018-2019',
      ImageIcon: User,
      summary: 'Survived 9 months in Xinjiang detention camps',
      // Her quotes are omitted, not paraphrased. The two this entry carried had
      // had their words about sexual violence replaced with "China" before the
      // file entered this repository. Restore them word for word from the BBC
      // report (2 Feb 2021) or Hansard (4 Feb 2021): Q19 in
      // _agents/QUESTIONS_FOR_HUMANS.md.
      fullStory: `Tursunay Ziawudun was detained in Xinjiang's internment camps for nine months in 2018. She testified before the UK Parliament and US Congress about systematic rape and torture in the camps. Her testimony was crucial in documenting the sexual violence faced by Uyghur women.

She now lives in the United States and continues to advocate for Uyghur rights, despite threats to her family still in China.`,
      sources: ['BBC', 'US Congressional Testimony', 'Uyghur Tribunal'],
      verified: true,
    },
    {
      id: 2,
      name: 'Gulbahar Haitiwaji',
      category: 'uyghur',
      location: 'France → Xinjiang → France',
      year: '2017-2019',
      ImageIcon: User,
      summary: 'French citizen detained for 2 years in Xinjiang camps',
      fullStory: `Gulbahar Haitiwaji, a French citizen of Uyghur origin, was lured back to China in 2017 under the pretense of signing retirement papers. She was detained for over two years in the camps.

Her daughter Gulhumar campaigned tirelessly for her release, eventually securing French government intervention. Gulbahar wrote a book "How I Survived a Chinese 'Reeducation' Camp" documenting her experience.

She described forced political indoctrination, being forced to renounce her faith, and witnessing the suffering of thousands of other detainees.`,
      sources: ['The Guardian', 'France 24', 'Her book'],
      quote: '"They wanted to erase everything that made me Uyghur."',
      verified: true,
    },
    {
      id: 3,
      name: 'Nathan Law',
      category: 'hongkong',
      location: 'Hong Kong → United Kingdom',
      year: '2020-present',
      ImageIcon: User,
      summary: 'Former Hong Kong legislator in exile',
      fullStory: `Nathan Law was one of the leaders of the 2014 Umbrella Movement and became the youngest legislator in Hong Kong's history at age 23. After the National Security Law was imposed in 2020, he fled to the UK.

He continues to advocate for Hong Kong democracy from exile, meeting with world leaders and testifying before parliaments. He has been placed on China's wanted list and faces arrest if he returns.

Despite the personal cost, he remains committed to speaking out: "I cannot be silent while my friends are in prison."`,
      sources: ['Time Magazine', 'BBC', 'UK Parliament'],
      quote: '"Exile is not a choice. It is a consequence of fighting for freedom."',
      verified: true,
    },
    {
      id: 4,
      name: 'Glaciar Chow',
      category: 'hongkong',
      location: 'Hong Kong → Canada',
      year: '2021-present',
      ImageIcon: User,
      summary: 'Former district councillor forced into exile',
      fullStory: `Glaciar Chow was a pro-democracy district councillor in Hong Kong. After the National Security Law, she was forced to resign and flee to Canada.

She now works to support Hong Kong refugees and advocates for international action. Her story represents thousands of Hong Kongers who have had to leave their homes.

"I never imagined I would become a refugee from my own city."`,
      sources: ['HKFP', 'Globe and Mail'],
      quote: '"Hong Kong will always be my home, even if I can never return."',
      verified: true,
    },
    {
      id: 5,
      name: 'Lobsang Sangay',
      category: 'tibet',
      location: 'Tibet → India → United States',
      year: '1968-present',
      ImageIcon: User,
      summary: 'Former President of the Central Tibetan Administration',
      fullStory: `Lobsang Sangay was born in a Tibetan refugee settlement in India. He became the first elected Sikyong (President) of the Central Tibetan Administration, serving from 2011-2021.

A Harvard Law graduate, he has dedicated his life to the Tibetan cause through non-violent means. He continues to advocate for genuine autonomy for Tibet and the preservation of Tibetan culture.

His family fled Tibet after the 1959 uprising, and he has never been able to visit his ancestral homeland.`,
      sources: ['Harvard Law', 'CTA', 'BBC'],
      quote: '"We Tibetans have been refugees for over 60 years, but our spirit remains unbroken."',
      verified: true,
    },
    {
      id: 6,
      name: 'Ai Weiwei',
      category: 'dissident',
      location: 'China → Germany → UK → Portugal',
      year: '2011-present',
      ImageIcon: User,
      summary: 'World-renowned artist and activist',
      fullStory: `Ai Weiwei is one of China's most famous contemporary artists and a vocal critic of the CCP. In 2011, he was detained for 81 days without charge, an experience he later documented in his art.

His passport was confiscated for four years. After leaving China in 2015, he has lived in Germany, the UK, and Portugal, continuing to create art that challenges authoritarianism.

His work documents human rights abuses, including the refugee crisis and the Xinjiang camps. He uses his platform to amplify the voices of the oppressed.`,
      sources: ['The Guardian', 'New York Times', 'His documentaries'],
      quote: '"Everything is art. Everything is politics."',
      verified: true,
    },
    {
      id: 7,
      name: 'Chen Guangcheng',
      category: 'dissident',
      location: 'Shandong → United States',
      year: '2012-present',
      ImageIcon: User,
      summary: 'Blind activist who escaped house arrest',
      fullStory: `Chen Guangcheng, known as "the barefoot lawyer," is a self-taught legal advocate who exposed forced abortions under China's one-child policy. Despite being blind, he documented thousands of cases.

After years of imprisonment and house arrest, he made a dramatic escape in 2012, eventually reaching the US Embassy in Beijing. He now lives in the United States and continues his advocacy.

His escape, climbing walls and evading guards despite his blindness, became a symbol of resistance against CCP oppression.`,
      sources: ['CNN', 'New York Times', 'His memoir'],
      quote: '"The darkness I live in is nothing compared to the darkness of injustice."',
      verified: true,
    },
    {
      id: 8,
      name: 'Jewher Ilham',
      category: 'family',
      location: 'China → United States',
      year: '2013-present',
      ImageIcon: User,
      summary: 'Daughter of imprisoned Uyghur economist Ilham Tohti',
      fullStory: `Jewher Ilham is the daughter of Ilham Tohti, the Uyghur economist sentenced to life in prison in 2014 for "separatism." She last saw her father at the Beijing airport in February 2013, when he was stopped from flying to the United States with her.

She campaigns for his release. She told Amnesty International that Chinese authorities offered her conditional contact with him if she stopped speaking publicly about his case.`,
      sources: ['Amnesty International', 'Front Line Defenders'],
      quote: '"It should be a daughter\'s fundamental right to see her father, and as a human being it is my right to call out injustice anytime I see it."',
      verified: true,
    },
  ];

  const filteredStories = activeCategory === 'all' 
    ? stories 
    : stories.filter(s => s.category === activeCategory);

  const getCategoryInfo = (categoryId: string) => categories.find(c => c.id === categoryId);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-[#0a0e14] border border-[#1c2a35] border-l-2 border-l-[#22d3ee] p-6">
        <div className="flex items-center mb-4">
          <MessageSquare className="w-8 h-8 text-[#22d3ee] mr-3" />
          <div>
            <h2 className="text-2xl font-bold text-white">Survivor Stories</h2>
            <p className="text-slate-400">Voices of those who have experienced CCP repression</p>
          </div>
        </div>
        <p className="text-sm text-slate-300">
          These testimonies document the human cost of CCP authoritarianism. Each story represents 
          countless others who cannot speak. By sharing their experiences, survivors help the world 
          understand what is happening.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter survivor stories by category">
        {categories.map(cat => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            aria-pressed={activeCategory === cat.id}
            className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === cat.id
                ? 'bg-[#22d3ee] text-[#0a0e14]'
                : 'bg-[#111820] text-slate-300 hover:bg-[#111820]'
            }`}
          >
            <span>{cat.Icon && <cat.Icon className="w-4 h-4" />}</span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Stories Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filteredStories.map(story => {
          const categoryInfo = getCategoryInfo(story.category);
          
          return (
            <div 
              key={story.id}
              className="bg-[#111820]/50 border border-[#1c2a35] overflow-hidden"
            >
              <div className="p-4">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div className="flex items-center">
                    <span className="text-4xl mr-3"><story.ImageIcon className="w-10 h-10 text-slate-400" /></span>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-bold text-white">{story.name}</h3>
                        {story.verified && (
                          <span className="text-green-400 text-xs" title="Verified testimony">✓</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400">{story.location}</p>
                      <p className="text-xs text-slate-400">{story.year}</p>
                    </div>
                  </div>
                  <span className="text-xs px-2 py-1 bg-[#111820] rounded text-slate-300 inline-flex items-center gap-1">
                    {categoryInfo?.Icon && <categoryInfo.Icon className="w-3 h-3" />} {categoryInfo?.name}
                  </span>
                </div>

                <p className="text-sm text-slate-300 mb-3">{story.summary}</p>

                {/* Quote, only where the words are the person's own */}
                {story.quote && (
                  <blockquote className="border-l-2 border-[#1c2a35] pl-3 mb-3">
                    <p className="text-sm italic text-slate-400">{story.quote}</p>
                  </blockquote>
                )}

                {/* Full story: native, so it opens without JavaScript */}
                <details className="mt-3">
                  <summary className="inline-block text-sm text-[#22d3ee] hover:text-white cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="summary-open:hidden">
                      Read full story<span className="sr-only"> from {story.name}</span> →
                    </span>
                    <span className="hidden summary-open:inline">
                      Show less<span className="sr-only"> of {story.name}'s story</span> ↑
                    </span>
                  </summary>
                  <div className="mt-4 pt-4 border-t border-[#1c2a35]">
                    <p className="text-sm text-slate-300 whitespace-pre-line mb-4">
                      {story.fullStory}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs text-slate-400">Sources:</span>
                      {story.sources.map((source, idx) => (
                        <span key={idx} className="text-xs px-2 py-0.5 bg-[#111820] rounded text-slate-400">
                          {source}
                        </span>
                      ))}
                    </div>
                  </div>
                </details>
              </div>
            </div>
          );
        })}
      </div>

      {/* Call to Action */}
      <div className="bg-[#111820]/50 border border-[#1c2a35] p-6 text-center">
        <h3 className="text-lg font-bold text-white mb-2">Share Their Stories</h3>
        <p className="text-sm text-slate-400 mb-4">
          Help amplify these voices. Share survivor stories to raise awareness about CCP human rights abuses.
        </p>
        <div className="flex justify-center">
          <ShareButtons
            title="Survivor testimonies — Global Anti-CCP Resistance Hub"
            text="Survivors of CCP detention and repression, in their own words."
            url={`${SITE_URL}/education#survivor-testimonies`}
          />
        </div>
      </div>

      {/* Resources */}
      <div className="bg-[#111820] border border-[#1c2a35] p-4">
        <h3 className="font-medium text-white mb-2 flex items-center gap-2"><BookOpen className="w-5 h-5" /> More Testimonies</h3>
        <ul className="text-sm text-slate-300 space-y-1">
          <li>• <a href="https://xinjiangvictimsdb.org" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">Xinjiang Victims Database</a> - 35,000+ documented cases</li>
          <li>• <a href="https://www.uyghurtribunal.com" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">Uyghur Tribunal</a> - Legal testimonies and judgment</li>
          <li>• <a href="https://hongkongwatch.org" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">Hong Kong Watch</a> - Political prisoner profiles</li>
          <li>• <a href="https://savetibet.org" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">International Campaign for Tibet</a> - Tibetan stories</li>
        </ul>
      </div>
    </div>
  );
};

export default SurvivorStories;
