import { createHash, randomInt } from 'node:crypto';
import { db } from '../db';
import { readProfile } from '../profile';
import { AFFIRMATIONS, HOROSCOPES, TAROT } from './content';

db.exec(`
  CREATE TABLE IF NOT EXISTS tarot_draw (date TEXT PRIMARY KEY, card INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS dice_roll (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT NOT NULL, value INTEGER NOT NULL);
`);

// один и тот же ключ всегда даёт один и тот же текст
const pick = (list: string[], key: string) => list[createHash('sha256').update(key).digest().readUInt32BE(0) % list.length];

export function readDay(date: string) {
  const zodiac = readProfile()?.zodiac ?? '';
  const draw = db.prepare('SELECT card FROM tarot_draw WHERE date = ?').get(date) as { card: number } | undefined;
  const rolls = db.prepare('SELECT value FROM dice_roll WHERE date = ? ORDER BY id DESC LIMIT 5').all(date) as { value: number }[];
  return {
    date,
    horoscope: pick(HOROSCOPES, `h:${date}:${zodiac}`),
    affirmation: pick(AFFIRMATIONS, `a:${date}`),
    card: draw ? { name: TAROT[draw.card][0], meaning: TAROT[draw.card][1] } : null,
    rolls: rolls.map((r) => r.value),
  };
}

// одна карта на день: повторный запрос не меняет результат
export const drawCard = (date: string) =>
  db.prepare('INSERT OR IGNORE INTO tarot_draw VALUES (?, ?)').run(date, randomInt(TAROT.length));

export const rollDice = (date: string) =>
  db.prepare('INSERT INTO dice_roll (date, value) VALUES (?, ?)').run(date, randomInt(1, 7));
