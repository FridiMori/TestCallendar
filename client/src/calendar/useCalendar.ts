import { useState } from 'react';
import { fromKey, toKey } from '../shared/date';

export function useCalendar(selected: string) {
  const [month, setMonth] = useState(() => fromKey(selected));
  const y = month.getFullYear();
  const m = month.getMonth();

  return {
    title: month.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' }),
    offset: (new Date(y, m, 1).getDay() + 6) % 7, // неделя с понедельника
    days: Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => toKey(new Date(y, m, i + 1))),
    shift: (step: number) => setMonth(new Date(y, m + step, 1)),
  };
}
