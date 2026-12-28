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
      year: '2017-2018',
      ImageIcon: User,
      summary: 'Survived nine months in a Xinjiang internment camp',
      // Quotes copied word for word from the BBC report of 2 February 2021
      // (https://www.bbc.co.uk/news/world-asia-china-55794071), read 2026-12-26.
      fullStory: `Tursunay Ziawudun and her husband returned to Xinjiang in late 2016 after five years in Kazakhstan. She was first detained for about a month, then sent back to a camp in Kunes county in March 2018 and held until December that year.

She told the BBC that she was tortured, and gang-raped on three occasions. Of one night she said: "They had an electric stick, I didn't know what it was, and it was pushed inside my genital tract, torturing me with an electric shock."

The BBC could not verify her whole account, but her travel documents, satellite images and other former detainees' accounts matched it. China says the camps were vocational training centres. After her release she fled to Kazakhstan and then to the United States.`,
      sources: ['BBC News'],
      quote: '"Their goal is to destroy everyone. And everybody knows it."',
      verified: true,
    },
    {
      id: 2,
      name: 'Gulbahar Haitiwaji',
      category: 'uyghur',
      location: 'France → Xinjiang → France',
      year: '2017-2019',
      ImageIcon: User,
      summary: 'Uyghur resident of France detained for more than two years in Xinjiang',
      fullStory: `Gulbahar Haitiwaji, a Uyghur who had lived in France since 2006, was asked to return to China in November 2016 to sign retirement papers. Her passport was confiscated, and in January 2017 she was detained. She was allowed to return to France in August 2019.

Her daughter campaigned for her release, and the French government took up her case. She then wrote a book about her experience.

She described daily indoctrination, shackles, bitter cold, and being chained to her bed for 20 days.`,
      sources: ['Radio Free Asia', 'ABC News', 'Kulturaustausch'],
      quote: '"I would never want the Chinese to get the impression they won."',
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

He continues to advocate for Hong Kong democracy from exile, meeting with world leaders and testifying before parliaments. He has been placed on China's wanted list and faces arrest if he returns.`,
      sources: ['The Independent', 'Al Jazeera'],
      quote: '"I am a political refugee in the UK."',
      verified: true,
    },
    {
      id: 4,
      name: 'Lobsang Sangay',
      category: 'tibet',
      location: 'India → United States',
      year: '1968-present',
      ImageIcon: User,
      summary: 'Former President of the Central Tibetan Administration',
      fullStory: `Lobsang Sangay was born in a Tibetan refugee settlement in India. He became the first elected Sikyong (President) of the Central Tibetan Administration, serving from 2011-2021.

A Harvard Law graduate, he has dedicated his life to the Tibetan cause through non-violent means. He continues to advocate for genuine autonomy for Tibet and the preservation of Tibetan culture.

His family fled Tibet after the 1959 uprising, and he has never been able to visit his ancestral homeland.`,
      sources: ['Council on Foreign Relations'],
      quote: '"India has done the most for Tibetans... So we always say India is our host; we are their guest."',
      verified: true,
    },
    {
      id: 5,
      name: 'Ai Weiwei',
      category: 'dissident',
      location: 'China → Germany → UK → Portugal',
      year: '2011-present',
      ImageIcon: User,
      summary: 'World-renowned artist and activist',
      fullStory: `Ai Weiwei is one of China's most famous contemporary artists and a vocal critic of the CCP. In 2011, he was detained for 81 days without charge, an experience he later documented in his art.

His passport was confiscated for four years. After leaving China in 2015, he has lived in Germany, the UK, and Portugal, continuing to create art that challenges authoritarianism.

His work documents human rights abuses, including the refugee crisis. He uses his platform to amplify the voices of the oppressed.`,
      sources: ['Royal Academy of Arts', 'The Art Story'],
      quote: '"Everything is art. Everything is politics."',
      verified: true,
    },
    {
      id: 6,
      name: 'Chen Guangcheng',
      category: 'dissident',
      location: 'Shandong → United States',
      year: '2012-present',
      ImageIcon: User,
      summary: 'Blind activist who escaped house arrest',
      fullStory: `Chen Guangcheng, known as "the barefoot lawyer," is a self-taught legal advocate who exposed forced abortions under China's one-child policy.

After years of imprisonment and house arrest, he made a dramatic escape in 2012, eventually reaching the US Embassy in Beijing. He now lives in the United States and continues his advocacy.

His escape, climbing walls and evading guards despite his blindness, became a symbol of resistance against CCP oppression.`,
      sources: ['PBS NewsHour', 'CECC'],
      quote: '"I was cut off from everything. I was isolated from the rest of the world."',
      verified: true,
    },
    {
      id: 7,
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
          <li>• <a href="https://shahit.biz/eng/" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">Xinjiang Victims Database</a> - Records of people detained in Xinjiang</li>
          <li>• <a href="https://www.uyghurtribunal.com" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">Uyghur Tribunal</a> - Legal testimonies and judgment</li>
          <li>• <a href="https://hongkongwatch.org" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">Hong Kong Watch</a> - Political prisoner profiles</li>
          <li>• <a href="https://savetibet.org" target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">International Campaign for Tibet</a> - Tibetan stories</li>
        </ul>
      </div>
    </div>
  );
};

export default SurvivorStories;
