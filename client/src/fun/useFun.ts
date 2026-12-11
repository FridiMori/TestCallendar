import { useEffect, useRef, useState } from 'react';
import { api } from '../shared/api';
import { usePending } from '../shared/usePending';

type DayFun = {
  date: string; horoscope: string; affirmation: string;
  card: { name: string; title: string; meaning: string; source: string } | null; rolls: number[];
};

export function useFun(day: string, zodiac: string) {
  const [data, setData] = useState<DayFun | null>(null);
  const [error, setError] = useState('');
  const [drawing, setDrawing] = useState(false);
  const { pending, track } = usePending();
  const current = useRef(day);
  current.current = day;

  async function run(path = '', method = 'GET') {
    setError('');
    try {
      const next = await track(api<DayFun>(`/api/fun/${day}${path}`, method));
      if (next.date === current.current) setData(next); // ответ для уже сменённого дня пропускаем
    } catch (e) {
      setError((e as Error).message);
    }
  }

  useEffect(() => { void run(); }, [day, zodiac]);

  return { pending,
    data,
    stale: data !== null && data.date !== day,
    error,
    drawing,
    draw: async () => {
      setDrawing(true);
      await run('/tarot', 'POST');
      setDrawing(false);
    },
    roll: () => run('/dice', 'POST'),
  };
}
