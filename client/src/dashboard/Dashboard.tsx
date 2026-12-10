import { useState } from 'react';
import { Calendar } from '../calendar/Calendar';
import { Fun } from '../fun/Fun';
import { Habits } from '../habits/Habits';
import { useHabits } from '../habits/useHabits';
import { toKey } from '../shared/date';
import { Tile } from '../shared/Tile';

export function Dashboard({ zodiac }: { zodiac: string }) {
  const [day, setDay] = useState(() => toKey(new Date()));
  const habits = useHabits();

  return (
    <div className="dashboard">
      <Calendar selected={day} onSelect={setDay} marked={new Set(habits.habits?.flatMap((h) => h.dates))} />
      <Habits day={day} {...habits} />
      <Fun day={day} zodiac={zodiac} />
      <Tile title="Новости для вас" area="news"><p>Здесь будет подборка новостей.</p></Tile>
    </div>
  );
}
