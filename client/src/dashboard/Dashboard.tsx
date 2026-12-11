import { useState } from 'react';
import { Calendar } from '../calendar/Calendar';
import { Dice } from '../dice/Dice';
import { useFun } from '../fun/useFun';
import { Fun } from '../fun/Fun';
import { Habits } from '../habits/Habits';
import { useHabits } from '../habits/useHabits';
import { News } from '../news/News';
import { toKey } from '../shared/date';

export function Dashboard({ zodiac, interests }: { zodiac: string; interests: string[] }) {
  const [day, setDay] = useState(() => toKey(new Date()));
  const habits = useHabits();
  const fun = useFun(day, zodiac);

  return (
    <div className="dashboard">
      <Calendar selected={day} onSelect={setDay} marked={new Set(habits.habits?.flatMap((h) => h.dates))} />
      <Habits day={day} {...habits} />
      <Dice rolls={fun.data?.rolls ?? []} disabled={fun.pending || fun.stale || !fun.data} roll={fun.roll} />
      <Fun day={day} zodiac={zodiac} {...fun} />
      <News interests={interests} />
    </div>
  );
}
