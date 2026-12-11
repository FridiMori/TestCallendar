const MAJOR = ['TheFool', 'TheMagician', 'TheHighPriestess', 'TheEmpress', 'TheEmperor', 'TheHierophant', 'TheLovers',
  'TheChariot', 'Strength', 'TheHermit', 'WheelOfFortune', 'Justice', 'TheHangedMan', 'Death', 'Temperance',
  'TheDevil', 'TheTower', 'TheStar', 'TheMoon', 'TheSun', 'Judgement', 'TheWorld'];
const RANKS = ['ace', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'page', 'knight', 'queen', 'king'];

// названия, которые отличаются от имён файлов: tarotapi.dev и локальная русская колода
const ALIASES: Record<string, string> = {
  'fortitude': 'Strength', 'the last judgment': 'Judgement', 'the last judgement': 'Judgement',
  'шут': 'TheFool', 'маг': 'TheMagician', 'верховная жрица': 'TheHighPriestess', 'императрица': 'TheEmpress',
  'император': 'TheEmperor', 'колесница': 'TheChariot', 'сила': 'Strength', 'отшельник': 'TheHermit',
  'колесо фортуны': 'WheelOfFortune', 'звезда': 'TheStar', 'луна': 'TheMoon', 'солнце': 'TheSun',
};

const file = (id: string) => `/tarot/${id}.webp`;

export function getTarotImage(name: string) {
  const key = name.trim().toLowerCase();
  const minor = key.match(/^(\w+) of (wands|cups|swords|pentacles)$/);
  if (minor) {
    const rank = RANKS.indexOf(minor[1]) + 1;
    const suit = minor[2][0].toUpperCase() + minor[2].slice(1);
    return rank ? file(`${suit}${String(rank).padStart(2, '0')}`) : null;
  }
  const compact = (s: string) => s.toLowerCase().replace(/^the\s*|\s/g, '');
  const index = MAJOR.findIndex((m) => compact(m) === compact(ALIASES[key] ?? key));
  return index < 0 ? null : file(`${String(index).padStart(2, '0')}-${MAJOR[index]}`);
}
