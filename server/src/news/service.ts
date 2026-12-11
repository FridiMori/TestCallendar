import Parser from 'rss-parser';
import { db } from '../db';
import { readProfile } from '../profile';
import { SOURCES } from './sources';

db.exec('CREATE TABLE IF NOT EXISTS reaction (link TEXT PRIMARY KEY, topic TEXT, source TEXT, value INTEGER NOT NULL)');

type Article = { title: string; link: string; topic: string; source: string; time: number };
type Reaction = { link: string; topic: string; source: string; value: number };

const parser = new Parser({ timeout: 7000 });
let cache: { at: number; articles: Article[]; failed: string[] } | null = null;

async function load(fresh = false) {
  if (!fresh && cache && Date.now() - cache.at < 10 * 60_000) return cache;
  const results = await Promise.allSettled(SOURCES.map(async (s) =>
    (await parser.parseURL(s.url)).items.slice(0, 15).map((i) => ({
      title: i.title ?? '', link: i.link ?? '', topic: s.topic, source: s.name, time: Date.parse(i.isoDate ?? '') || 0,
    }))));
  const articles = results.flatMap((r) => (r.status === 'fulfilled' ? r.value : [])).filter((a) => a.title && a.link);
  const failed = SOURCES.filter((_, i) => results[i].status === 'rejected').map((s) => s.name);
  const next = { at: Date.now(), articles, failed };
  if (!failed.length) cache = next; // при сбое повторим на следующем запросе
  return next;
}

function score(a: Article, interests: string[], reactions: Reaction[]) {
  const sum = (list: Reaction[]) => list.reduce((n, r) => n + r.value, 0);
  const own = reactions.find((r) => r.link === a.link)?.value ?? 0;
  const age = (Date.now() - a.time) / 3_600_000;
  const parts: [string, number][] = [
    ['тема из ваших интересов', interests.includes(a.topic) ? 3 : 0],
    ['ваши оценки этой темы', sum(reactions.filter((r) => r.topic === a.topic))],
    ['ваши оценки источника', sum(reactions.filter((r) => r.source === a.source)) * 0.5],
    ['свежесть', age < 6 ? 2 : age < 24 ? 1 : 0],
    ['вы отметили «не интересно»', own < 0 ? -10 : 0],
  ];
  const used = parts.filter(([, n]) => n !== 0);
  return {
    ...a, reaction: own,
    score: used.reduce((n, [, v]) => n + v, 0),
    reasons: used.map(([label, n]) => `${label}: ${n > 0 ? '+' : ''}${n}`),
  };
}

export async function readNews(fresh = false) {
  const { articles, failed } = await load(fresh);
  const interests = readProfile()?.interests ?? [];
  const reactions = db.prepare('SELECT * FROM reaction').all() as Reaction[];
  const items = articles.map((a) => score(a, interests, reactions))
    .sort((a, b) => b.score - a.score || b.time - a.time).slice(0, 12);
  return { items, failed };
}

export async function react(link: string, value: 1 | -1) {
  const a = (await load()).articles.find((x) => x.link === link);
  if (a) db.prepare('INSERT OR REPLACE INTO reaction VALUES (?, ?, ?, ?)').run(link, a.topic, a.source, value);
}

export const resetReactions = () => db.prepare('DELETE FROM reaction').run();
