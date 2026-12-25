import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { readdirSync, readFileSync } from 'fs';
import { resolve } from 'path';

// Import all 15 profile pages
import AgnesChowProfile from '../pages/profiles/AgnesChowProfile';
import BennyTaiProfile from '../pages/profiles/BennyTaiProfile';
import CardinalZenProfile from '../pages/profiles/CardinalZenProfile';
import GaoZhishengProfile from '../pages/profiles/GaoZhishengProfile';
import GuiMinhaiProfile from '../pages/profiles/GuiMinhaiProfile';
import IlhamTohtiProfile from '../pages/profiles/IlhamTohtiProfile';
import JimmyLaiProfile from '../pages/profiles/JimmyLaiProfile';
import JoshuaWongProfile from '../pages/profiles/JoshuaWongProfile';
import LiuXiaoboProfile from '../pages/profiles/LiuXiaoboProfile';
import NathanLawProfile from '../pages/profiles/NathanLawProfile';
import PanchenLamaProfile from '../pages/profiles/PanchenLamaProfile';
import RenZhiqiangProfile from '../pages/profiles/RenZhiqiangProfile';
import TashiWangchukProfile from '../pages/profiles/TashiWangchukProfile';
import XuZhiyongProfile from '../pages/profiles/XuZhiyongProfile';
import ZhangZhanProfile from '../pages/profiles/ZhangZhanProfile';
import ChowHangTungProfile from '../pages/profiles/ChowHangTungProfile';

const renderWithRouter = (ui: React.ReactNode) => render(<MemoryRouter>{ui}</MemoryRouter>);

// All 16 profiles with expected data
// statusText: what to search for in rendered output (some profiles render status differently)
// backLink: the "Back to..." text varies by profile
const PROFILES = [
  { Component: AgnesChowProfile, name: 'Agnes Chow', chinese: '周庭', statusText: 'EXILED', backLink: 'Back to Profiles' },
  { Component: BennyTaiProfile, name: 'Benny Tai', chinese: '戴耀廷', statusText: 'IMPRISONED', backLink: 'Back to Profiles' },
  { Component: CardinalZenProfile, name: 'Cardinal Joseph Zen', chinese: '陳日君', statusText: 'AT RISK', backLink: 'Back to Profiles' },
  { Component: GaoZhishengProfile, name: 'Gao Zhisheng', chinese: '高智晟', statusText: 'DISAPPEARED', backLink: 'Back to Profiles' },
  { Component: GuiMinhaiProfile, name: 'Gui Minhai', chinese: '桂民海', statusText: 'IMPRISONED', backLink: 'Back to Profiles' },
  { Component: IlhamTohtiProfile, name: 'Ilham Tohti', chinese: '伊力哈木·土赫提', statusText: 'IMPRISONED', backLink: 'Back to Political Prisoners' },
  { Component: JimmyLaiProfile, name: 'Jimmy Lai', chinese: '黎智英', statusText: 'IMPRISONED', backLink: 'Back to Political Prisoners' },
  { Component: JoshuaWongProfile, name: 'Joshua Wong', chinese: '黃之鋒', statusText: 'IMPRISONED', backLink: 'Back to Political Prisoners' },
  { Component: LiuXiaoboProfile, name: 'Liu Xiaobo', chinese: '刘晓波', statusText: 'DECEASED', backLink: 'Back to Take Action' },
  { Component: NathanLawProfile, name: 'Nathan Law', chinese: '羅冠聰', statusText: 'EXILED', backLink: 'Back to Profiles' },
  { Component: PanchenLamaProfile, name: 'Gedhun Choekyi Nyima', chinese: null, statusText: 'ENFORCED DISAPPEARANCE', backLink: 'Back to Take Action' },
  { Component: RenZhiqiangProfile, name: 'Ren Zhiqiang', chinese: '任志强', statusText: 'IMPRISONED', backLink: 'Back to Profiles' },
  { Component: TashiWangchukProfile, name: 'Tashi Wangchuk', chinese: '扎西文色', statusText: 'RELEASED', backLink: 'Back to Profiles' },
  { Component: XuZhiyongProfile, name: 'Xu Zhiyong', chinese: '许志永', statusText: 'IMPRISONED', backLink: 'Back to Profiles' },
  { Component: ZhangZhanProfile, name: 'Zhang Zhan', chinese: '张展', statusText: 'IMPRISONED', backLink: 'Back to Profiles' },
  { Component: ChowHangTungProfile, name: 'Chow Hang-Tung', chinese: '鄒幸彤', statusText: 'DETAINED', backLink: 'Back to Profiles' },
];

describe('Profile Pages — All 16', () => {
  // ─── RENDER & HEADER ────────────────────────────────────────
  describe.each(PROFILES)('$name', ({ Component, name, chinese, statusText, backLink }) => {
    it('renders without crashing', () => {
      const { container } = renderWithRouter(<Component />);
      expect(container.querySelector('div')).toBeTruthy();
    });

    it('displays the person\'s name', () => {
      renderWithRouter(<Component />);
      const nameElements = screen.getAllByText(name);
      expect(nameElements.length).toBeGreaterThanOrEqual(1);
    });

    if (chinese) {
      it('displays Chinese name', () => {
        renderWithRouter(<Component />);
        expect(screen.getByText(chinese)).toBeTruthy();
      });
    }

    // Two pages subtracted a date from itself, so "Days Imprisoned" read "0+".
    it('shows no counter stuck at zero', () => {
      renderWithRouter(<Component />);
      expect(screen.queryAllByText(/^(0|-\d+|NaN)\+$/)).toEqual([]);
    });

    it('shows a status indicator', () => {
      renderWithRouter(<Component />);
      expect(screen.getByText((content) => content.includes(statusText))).toBeTruthy();
    });

    it('has a back navigation link', () => {
      renderWithRouter(<Component />);
      expect(screen.getByText(backLink)).toBeTruthy();
    });

    /*
     * These sections used to be JavaScript tabs, and only the active one was
     * ever rendered. Four of the five — the charges and verdict, the CCP
     * narrative analysis, the international response, and the SOURCES — were
     * absent from the pre-rendered HTML and unreachable for a reader with
     * JavaScript disabled. On a site whose credibility rests on its sourcing,
     * the source list required JavaScript to see.
     *
     * So these assert presence, not clicking. Nothing below clicks anything.
     */

    it('has its sources present without any interaction', () => {
      renderWithRouter(<Component />);
      const ccpElements = screen.getAllByText((content) =>
        content.includes('CCP state media') || content.includes('CCP state outlets') || content.includes('non-CCP media')
      );
      expect(ccpElements.length).toBeGreaterThanOrEqual(1);
    });

    it('opens on the timeline and has substantial content', () => {
      const { container } = renderWithRouter(<Component />);
      expect(container.textContent.length).toBeGreaterThan(200);
      const open = container.querySelectorAll('details[open]');
      expect(open.length, 'exactly one section should start open').toBe(1);
      expect(open[0].querySelector('summary')?.textContent).toMatch(/timeline/i);
    });

    it('has at least 4 sections, all as native <details>', () => {
      const { container } = renderWithRouter(<Component />);
      const details = container.querySelectorAll('details');
      expect(details.length).toBeGreaterThanOrEqual(4);
      // A <summary> per section: the browser's own control, which works with
      // JavaScript disabled. A React-state tab bar would not.
      expect(container.querySelectorAll('details > summary').length).toBe(details.length);
      // And no tab machinery left behind.
      expect(container.querySelectorAll('[role="tab"]').length).toBe(0);
    });

    it('contains no activist hashtags in rendered content', () => {
      const { container } = renderWithRouter(<Component />);
      const text = container.textContent;
      expect(text).not.toMatch(/#(?:Free|Stand|Save|Stop|Support|Resist|Boycott|End|Protect|Justice)[A-Z]/);
    });
  });
});

describe('Profile Pages — Accessibility', () => {
  it('every profile exposes its sections as native disclosures', () => {
    PROFILES.forEach(({ Component, name }) => {
      const { container, unmount } = renderWithRouter(<Component />);
      const details = container.querySelectorAll('details');
      expect(details.length, `${name}: no <details> sections`).toBeGreaterThanOrEqual(4);
      details.forEach(d => {
        expect(d.firstElementChild?.tagName.toLowerCase(), `${name}: <details> without a leading <summary>`).toBe('summary');
      });
      unmount();
    });
  });

  it('no profile hides content behind a JavaScript-only tab', () => {
    // The whole point. role="tab" here would mean the other panels are not
    // rendered, which is how four of five sections went missing for readers
    // with JavaScript disabled.
    PROFILES.forEach(({ Component, name }) => {
      const { container, unmount } = renderWithRouter(<Component />);
      expect(container.querySelectorAll('[role="tab"]').length, `${name}: still has ARIA tabs`).toBe(0);
      expect(container.querySelectorAll('[role="tabpanel"]').length, `${name}: still has a tabpanel`).toBe(0);
      unmount();
    });
  });

  it('no profile hides content behind a JavaScript-only expander', () => {
    // The same failure one level down: a button with aria-expanded renders its
    // panel only after a click, so timeline details, their sources and extra
    // narratives never reached a reader with JavaScript off. Everything on a
    // profile opens natively now.
    PROFILES.forEach(({ Component, name }) => {
      const { container, unmount } = renderWithRouter(<Component />);
      expect(container.querySelectorAll('[aria-expanded]').length, `${name}: still has a JS-only expander`).toBe(0);
      unmount();
    });
  });

  it('every timeline event carries its detail and source without a click', () => {
    PROFILES.forEach(({ Component, name }) => {
      const { container, unmount } = renderWithRouter(<Component />);
      const events = container.querySelectorAll('ol > li > details');
      expect(events.length, `${name}: no timeline events`).toBeGreaterThanOrEqual(8);
      const sourced = [...events].filter(d => d.querySelector('a[href^="http"]'));
      expect(sourced.length, `${name}: timeline events carry no sources`).toBeGreaterThan(0);
      unmount();
    });
  });

  it('all profiles include a GlobalDisclaimer', () => {
    PROFILES.forEach(({ Component, name }) => {
      const { unmount } = renderWithRouter(<Component />);
      // getAllBy: with every section rendered rather than just the active
      // tab, the verification wording can legitimately appear more than once.
      expect(screen.getAllByText(/verification notice/i).length, `${name}: missing GlobalDisclaimer`).toBeGreaterThanOrEqual(1);
      unmount();
    });
  });
});

describe('Profile Pages — Sections', () => {
  it('Agnes Chow shows source content without clicking', () => {
    renderWithRouter(<AgnesChowProfile />);
    expect(screen.getAllByText(/zero ccp state media/i).length).toBeGreaterThanOrEqual(1);
  });

  it('Joshua Wong opens on the timeline with the rest collapsed', () => {
    const { container } = renderWithRouter(<JoshuaWongProfile />);
    const details = [...container.querySelectorAll('details')];
    expect(details.filter(d => d.hasAttribute('open')).length).toBe(1);
    expect(details.length).toBeGreaterThanOrEqual(4);
  });

  it('Benny Tai has every section in the document at once', () => {
    const { container } = renderWithRouter(<BennyTaiProfile />);
    const summaries = [...container.querySelectorAll('details > summary')].map(s => s.textContent ?? '');
    expect(summaries.length).toBeGreaterThanOrEqual(4);
    expect(summaries.some(t => /timeline/i.test(t))).toBe(true);
    expect(summaries.some(t => /charge/i.test(t))).toBe(true);
    expect(summaries.some(t => /source/i.test(t))).toBe(true);
  });
});

describe('Profile Pages — Data Integrity', () => {
  it('all 16 profiles are tested', () => {
    expect(PROFILES.length).toBe(16);
  });

  it('no two profiles share the same name', () => {
    const names = PROFILES.map(p => p.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('no two profiles share the same Chinese name', () => {
    const chineseNames = PROFILES.filter(p => p.chinese).map(p => p.chinese);
    expect(new Set(chineseNames).size).toBe(chineseNames.length);
  });

  it('all profile statuses are recognized values', () => {
    const validStatuses = ['IMPRISONED', 'EXILED', 'DISAPPEARED', 'AT RISK', 'RELEASED', 'DECEASED', 'ENFORCED DISAPPEARANCE', 'DETAINED'];
    PROFILES.forEach(({ name, statusText }) => {
      expect(
        validStatuses.some(v => statusText.includes(v)),
        `${name}: statusText "${statusText}" not in valid list`
      ).toBe(true);
    });
  });
});

// These pages retell facts that were re-verified in September 2026 while the
// pages kept the old story. data-profile-review.test.ts makes the next
// re-verification come back to the page; these pin what each says now.
describe('Profile Pages — agree with the verified prisoner records', () => {
  const text = (ui: React.ReactElement) => renderWithRouter(ui).container.textContent!;

  it('Chow Hang-Tung: convicted and sentenced, no longer "on trial"', () => {
    const page = text(<ChowHangTungProfile />);
    expect(page).toContain('7 years 3 months for inciting subversion under the National Security Law, sentenced September 11, 2026');
    expect(page).toContain('CONVICTED — August 21, 2026');
    expect(page).toContain('appeal filed October 5, 2026');
    expect(page).not.toMatch(/On trial|ON TRIAL|If Chow is convicted|The court is considering/);
  });

  it('Joshua Wong: sentenced to 10 more years for collusion, appeal filed', () => {
    const page = text(<JoshuaWongProfile />);
    expect(page).toContain('On November 5, 2026 Wong was sentenced to 10 years for conspiracy to collude with foreign forces');
    expect(page).toContain('He filed an appeal on December 3, 2026.');
    expect(page).not.toMatch(/He has not entered a plea|PENDING|simultaneously facing new|no date set|FACES LIFE/);
    // He was not among the Hong Kong 47 defendants who appealed.
    expect(page).not.toMatch(/Appeal dismissed/i);
  });

  it('Jimmy Lai: the hospital report is not stated as confirmed', () => {
    const page = text(<JimmyLaiProfile />);
    expect(page).toContain('In December 2026 he was reported to be in hospital; his condition is not confirmed.');
  });

  it('Gao Zhisheng: seized by police, not "last seen"', () => {
    const page = text(<GaoZhishengProfile />);
    expect(page).toContain('Seized while attempting to escape house arrest');
    expect(page).not.toMatch(/last seen August 13, 2017|Last seen — disappeared/i);
  });

  it('Zhang Zhan: Amnesty says her condition is life threatening', () => {
    expect(text(<ZhangZhanProfile />)).toContain('describing her condition as life threatening');
  });

  it('Zhang Zhan: the second conviction was for 2024 posts, not the Wuhan reporting', () => {
    const page = text(<ZhangZhanProfile />);
    expect(page).toContain('posts on X and YouTube between June and August 2024');
    expect(page).not.toMatch(/for the same (journalism|reporting)/);
  });

  it('Benny Tai: pleaded guilty, dismissed in 2020, in custody since February 28, 2021', () => {
    const { container } = renderWithRouter(<BennyTaiProfile />);
    const text = container.textContent ?? '';
    expect(text).toContain('pleaded guilty in 2022');
    expect(text).not.toMatch(/Found guilty of conspiracy/);
    expect(text).toContain('Jailed for 10 months over 2016 election advertisements');
    const source = readFileSync(resolve(__dirname, '../pages/profiles/BennyTaiProfile.tsx'), 'utf-8');
    expect(source).toContain("date: '2020-07-28'");
    expect(source).toContain("new Date('2021-02-28')");
  });

  it('Ren Zhiqiang: the sums and the Human Rights Watch quote match the sources', () => {
    const { container } = renderWithRouter(<RenZhiqiangProfile />);
    const page = container.textContent ?? '';
    expect(page).toContain('more than 110 million yuan');
    expect(page).toContain('Yaqiu Wang');
    expect(page).not.toMatch(/16\.3 million|Sophie Richardson/);
  });

  it('Xu Zhiyong: born in Henan, detained after Ding Jiaxi, and the hunger strike is over', () => {
    const { container } = renderWithRouter(<XuZhiyongProfile />);
    const page = container.textContent ?? '';
    expect(page).toContain('Born in Henan Province');
    expect(page).toContain('Ding Jiaxi was taken on December 26');
    expect(page).toContain('He stopped on October 29');
    expect(page).not.toMatch(/Minyi|travesty of justice/);
  });

  it('Gao Zhisheng: China answered UN experts by denying it holds him', () => {
    const page = text(<GaoZhishengProfile />);
    expect(page).toContain('China had denied holding him in replies to UN experts');
    expect(page).not.toContain('refused all requests for information');
  });
});

/**
 * Every field a page's PROFILE object holds is shown on the page. Twelve
 * pages defined sentence and currentLocation (and more) without rendering
 * them, so a fact corrected only there changed nothing a reader saw: Gao
 * Zhisheng's location was one, and Joshua Wong's page never said where he
 * is held.
 */
describe('Profile Pages — every PROFILE field is shown', () => {
  const dir = resolve(__dirname, '../pages/profiles');
  const pages = readdirSync(dir).filter(f => f.endsWith('Profile.tsx'));
  const components = import.meta.glob<{ default: React.ComponentType }>('../pages/profiles/*Profile.tsx', { eager: true });

  const profileOf = (file: string) => {
    const source = readFileSync(resolve(dir, file), 'utf8');
    const object = source.match(/^const PROFILE = \{\n([\s\S]*?)\n\};/m);
    expect(object, `${file} has no PROFILE object`).toBeTruthy();
    return { source, body: object![1], rest: source.replace(object![0], '') };
  };

  it('finds every profile page', () => {
    expect(pages.length).toBeGreaterThanOrEqual(16);
    expect(Object.keys(components).length).toBe(pages.length);
  });

  it.each(pages)('%s uses every field it defines', file => {
    const { body, rest } = profileOf(file);
    const keys = [...body.matchAll(/^ {2}(\w+):/gm)].map(m => m[1]);
    const unused = keys.filter(key => !new RegExp(`PROFILE\\.${key}\\b`).test(rest));
    expect(unused).toEqual([]);
  });

  it.each(pages)('%s shows its status, location and sentence as written', file => {
    const { body } = profileOf(file);
    const Page = components[`../pages/profiles/${file}`].default;
    const text = renderWithRouter(<Page />).container.textContent!;
    for (const key of ['status', 'currentLocation', 'sentence']) {
      const value = body.match(new RegExp(`^ {2}${key}: '((?:[^'\\\\]|\\\\.)*)'`, 'm'))?.[1]?.replace(/\\'/g, "'");
      if (value) expect(text, `${file}: ${key}`).toContain(value);
    }
  });
});
