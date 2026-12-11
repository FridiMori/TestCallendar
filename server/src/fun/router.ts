import { Router } from 'express';
import { z } from 'zod';
import { drawCard, readDay, rollDice } from './service';

export const funRouter = Router();

funRouter.param('date', (_req, res, next, value) => {
  if (z.string().date().safeParse(value).success) next();
  else res.status(400).json({ error: 'Неверная дата' });
});

funRouter.get('/:date', (req, res) => {
  res.json(readDay(req.params.date));
});
funRouter.post('/:date/tarot', async (req, res) => {
  await drawCard(req.params.date);
  res.json(readDay(req.params.date));
});
funRouter.post('/:date/dice', (req, res) => {
  rollDice(req.params.date);
  res.json(readDay(req.params.date));
});
