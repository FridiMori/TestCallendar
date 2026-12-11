import { Router } from 'express';
import { z } from 'zod';
import { react, readNews, resetReactions } from './service';

const schema = z.object({ link: z.string().url(), value: z.union([z.literal(1), z.literal(-1)]) });

export const newsRouter = Router();

newsRouter.get('/', async (req, res) => {
  res.json(await readNews(req.query.fresh === '1'));
});
newsRouter.post('/reactions', async (req, res) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Неверная оценка' });
    return;
  }
  await react(result.data.link, result.data.value);
  res.json(await readNews());
});
newsRouter.delete('/reactions', async (_req, res) => {
  resetReactions();
  res.json(await readNews());
});
