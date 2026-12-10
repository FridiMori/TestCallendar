import { Router } from 'express';
import { z } from 'zod';
import { db } from './db';

const titleSchema = z.object({ title: z.string().trim().min(1, 'Введите название').max(60, 'Слишком длинное название') });
const markSchema = z.object({
  id: z.coerce.number().int().positive(),
  date: z.string().date('Неверная дата')
    .refine((v) => v <= new Date().toLocaleDateString('sv-SE'), 'Будущий день отметить нельзя'),
  done: z.boolean(),
});

function readHabits() {
  const habits = db.prepare('SELECT id, title FROM habit ORDER BY id').all() as { id: number; title: string }[];
  const marks = db.prepare('SELECT date FROM habit_mark WHERE habit_id = ? ORDER BY date DESC');
  return habits.map((h) => ({ ...h, dates: (marks.all(h.id) as { date: string }[]).map((m) => m.date) }));
}

export const habitsRouter = Router();

habitsRouter.get('/', (_req, res) => {
  res.json(readHabits());
});

habitsRouter.post('/', (req, res) => {
  const result = titleSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: result.error.issues[0].message });
    return;
  }
  db.prepare('INSERT INTO habit (title) VALUES (?)').run(result.data.title);
  res.json(readHabits());
});

habitsRouter.put('/:id/marks/:date', (req, res) => {
  const result = markSchema.safeParse({ ...req.params, done: req.body?.done });
  if (!result.success) {
    res.status(400).json({ error: result.error.issues[0].message });
    return;
  }
  const { id, date, done } = result.data;
  if (!db.prepare('SELECT 1 FROM habit WHERE id = ?').get(id)) {
    res.status(404).json({ error: 'Привычка не найдена' });
    return;
  }
  db.prepare(done
    ? 'INSERT OR IGNORE INTO habit_mark (habit_id, date) VALUES (?, ?)'
    : 'DELETE FROM habit_mark WHERE habit_id = ? AND date = ?').run(id, date);
  res.json(readHabits());
});

habitsRouter.delete('/:id', (req, res) => {
  db.prepare('DELETE FROM habit WHERE id = ?').run(Number(req.params.id));
  res.json(readHabits());
});
