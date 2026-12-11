import { useEffect, useState } from 'react';
import { api } from '../shared/api';
import { usePending } from '../shared/usePending';

type Item = { title: string; link: string; source: string; reaction: number; score: number; reasons: string[] };
type News = { items: Item[]; failed: string[] };

export function useNews(interests: string[]) {
  const [data, setData] = useState<News | null>(null);
  const [error, setError] = useState('');
  const { pending, track } = usePending();

  async function run(path = '', method = 'GET', body?: object) {
    setError('');
    try {
      setData(await track(api<News>(`/api/news${path}`, method, body)));
    } catch (e) {
      setError((e as Error).message);
    }
  }

  useEffect(() => { void run(); }, [interests.join()]);

  return { pending,
    data, error,
    reload: () => run('?fresh=1'),
    react: (link: string, value: 1 | -1) => run('/reactions', 'POST', { link, value }),
    reset: () => run('/reactions', 'DELETE'),
  };
}
