import { createHash, randomInt } from 'node:crypto';
import { db } from '../db';
import { readProfile } from '../profile';
import { translateCard } from './translate';
import { AFFIRMATIONS, HOROSCOPES, TAROT } from './content';

db.exec(`
  CREATE TABLE IF NOT EXISTS tarot_card (date TEXT PRIMARY KEY, name TEXT, meaning TEXT, source TEXT);
  CREATE TABLE IF NOT EXISTS dice_roll (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT NOT NULL, value INTEGER NOT NULL);
`);

// один и тот же ключ всегда даёт один и тот же текст
const pick = (list: string[], key: string) => list[createHash('sha256').update(key).digest().readUInt32BE(0) % list.length];

export function readDay(date: string) {
  const zodiac = readProfile()?.zodiac ?? '';
  const draw = db.prepare('SELECT name, meaning, source FROM tarot_card WHERE date = ?').get(date) as
    { name: string; meaning: string; source: string } | undefined;
  const rolls = db.prepare('SELECT value FROM dice_roll WHERE date = ? ORDER BY id DESC LIMIT 5').all(date) as { value: number }[];
  return {
    date,
    horoscope: pick(HOROSCOPES, `h:${date}:${zodiac}`),
    affirmation: pick(AFFIRMATIONS, `a:${date}`),
    card: draw ? { ...draw, ...translateCard(draw.name, draw.meaning) } : null,
    rolls: rolls.map((r) => r.value),
  };
}

async function fetchCard() {
  try {
    const res = await fetch('https://tarotapi.dev/api/v1/cards/random?n=1', { signal: AbortSignal.timeout(5000) });
    const card = ((await res.json()) as { cards: { name: string; meaning_up: string }[] }).cards[0];
    return [card.name, card.meaning_up, 'tarotapi.dev'];
  } catch {
    return [...TAROT[randomInt(TAROT.length)], 'локальная колода: сервис недоступен'];
  }
}

// одна карта на день: повторный запрос не меняет результат
export async function drawCard(date: string) {
  if (db.prepare('SELECT 1 FROM tarot_card WHERE date = ?').get(date)) return;
  db.prepare('INSERT OR IGNORE INTO tarot_card VALUES (?, ?, ?, ?)').run(date, ...(await fetchCard()));
}

export const rollDice = (date: string) =>
  db.prepare('INSERT INTO dice_roll (date, value) VALUES (?, ?)').run(date, randomInt(1, 7));
