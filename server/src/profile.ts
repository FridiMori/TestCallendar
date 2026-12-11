import { Router } from 'express';
import { z } from 'zod';
import { db } from './db';

const INTERESTS = ['technology', 'science', 'sport', 'culture', 'economy', 'world'] as const;

// [month, day] — последний день каждого знака
const ZODIAC: [number, number, string][] = [
  [1, 19, 'Козерог'], [2, 18, 'Водолей'], [3, 20, 'Рыбы'], [4, 19, 'Овен'],
  [5, 20, 'Телец'], [6, 20, 'Близнецы'], [7, 22, 'Рак'], [8, 22, 'Лев'],
  [9, 22, 'Дева'], [10, 22, 'Весы'], [11, 21, 'Скорпион'], [12, 21, 'Стрелец'],
  [12, 31, 'Козерог'],
];

const parts = (date: string) => date.split('-').map(Number) as [number, number, number];

function getAge(birth: string, now = new Date()) {
  const [y, m, d] = parts(birth);
  const hadBirthday = now.getMonth() + 1 > m || (now.getMonth() + 1 === m && now.getDate() >= d);
  return now.getFullYear() - y - (hadBirthday ? 0 : 1);
}

function getZodiac(birth: string) {
  const [, m, d] = parts(birth);
  return ZODIAC.find(([zm, zd]) => m < zm || (m === zm && d <= zd))![2];
}

// z.string().date() отсекает несуществующие даты вроде 2025-02-30
const profileSchema = z.object({
  name: z.string().trim().min(1, 'Введите имя').max(50, 'Имя слишком длинное'),
  birthDate: z.string()
    .date('Введите существующую дату')
    .refine((v) => new Date(`${v}T00:00:00`) <= new Date(), 'Дата рождения не может быть в будущем')
    .refine((v) => getAge(v) <= 120, 'Проверьте год рождения'),
  interests: z.array(z.enum(INTERESTS)).min(1, 'Выберите хотя бы один интерес'),
});

type Row = { name: string; birth_date: string; interests: string };

export function readProfile() {
  const row = db.prepare('SELECT * FROM profile WHERE id = 1').get() as Row | undefined;
  if (!row) return null;
  return {
    name: row.name,
    birthDate: row.birth_date,
    interests: JSON.parse(row.interests) as string[],
    age: getAge(row.birth_date),
    zodiac: getZodiac(row.birth_date),
  };
}

export const profileRouter = Router();

profileRouter.get('/', (_req, res) => {
  res.json(readProfile());
});

profileRouter.put('/', (req, res) => {
  const result = profileSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: result.error.issues[0].message });
    return;
  }
  const { name, birthDate, interests } = result.data;
  db.prepare('INSERT OR REPLACE INTO profile VALUES (1, ?, ?, ?)')
    .run(name, birthDate, JSON.stringify(interests));
  res.json(readProfile());
});

// профиль один, поэтому вместе с ним удаляются все данные пользователя
profileRouter.delete('/', (_req, res) => {
  db.transaction(() => {
    for (const table of ['profile', 'habit', 'tarot_card', 'dice_roll', 'reaction']) {
      db.prepare(`DELETE FROM ${table}`).run();
    }
  })();
  res.json(null);
});
