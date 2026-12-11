import { useEffect, useState } from 'react';
import { api } from '../shared/api';
import { usePending } from '../shared/usePending';

export type Habit = { id: number; title: string; dates: string[] };

export function useHabits() {
  const [habits, setHabits] = useState<Habit[] | null>(null);
  const [error, setError] = useState('');
  const { pending, track } = usePending();

  async function run(path = '', method = 'GET', body?: object) {
    setError('');
    try {
      setHabits(await track(api<Habit[]>(`/api/habits${path}`, method, body)));
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    }
  }

  useEffect(() => { void run(); }, []);

  return { pending,
    habits,
    error,
    add: (title: string) => run('', 'POST', { title }),
    mark: (id: number, day: string, done: boolean) => run(`/${id}/marks/${day}`, 'PUT', { done }),
    remove: (id: number) => run(`/${id}`, 'DELETE'),
  };
}
