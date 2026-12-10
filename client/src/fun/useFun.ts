import { useEffect, useRef, useState } from 'react';
import { api } from '../shared/api';

type DayFun = {
  date: string; horoscope: string; affirmation: string;
  card: { name: string; meaning: string } | null; rolls: number[];
};

export function useFun(day: string, zodiac: string) {
  const [data, setData] = useState<DayFun | null>(null);
  const [error, setError] = useState('');
  const current = useRef(day);
  current.current = day;

  async function run(path = '', method = 'GET') {
    setError('');
    try {
      const next = await api<DayFun>(`/api/fun/${day}${path}`, method);
      if (next.date === current.current) setData(next); // ответ для уже сменённого дня пропускаем
    } catch (e) {
      setError((e as Error).message);
    }
  }

  useEffect(() => { void run(); }, [day, zodiac]);

  return {
    data: data?.date === day ? data : null,
    error,
    draw: () => run('/tarot', 'POST'),
    roll: () => run('/dice', 'POST'),
  };
}
