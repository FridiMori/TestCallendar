import { useState, type FormEvent } from 'react';
import { formatDay, toKey } from '../shared/date';
import { Tile } from '../shared/Tile';
import type { useHabits } from './useHabits';

type Props = ReturnType<typeof useHabits> & { day: string };

export function Habits({ day, habits, error, pending, add, mark, remove }: Props) {
  const [title, setTitle] = useState('');
  const future = day > toKey(new Date());

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (await add(title)) setTitle('');
  }

  return (
    <Tile title={`Привычки на ${formatDay(day)}`} area="habits" loading={pending}>
      {error && <p role="alert">{error}</p>}
      {habits?.length === 0 && <p>Привычек пока нет. Добавьте первую.</p>}
      {habits?.map((h) => (
        <div key={h.id}>
          <div className="row">
            <label className="check">
              <input type="checkbox" checked={h.dates.includes(day)} disabled={future || pending}
                onChange={(e) => void mark(h.id, day, e.target.checked)} />
              {h.title}
            </label>
            <button type="button" className="ghost" aria-label={`Удалить «${h.title}»`}
              onClick={() => void remove(h.id)}>✕</button>
          </div>
          <details className="history">
            <summary>Выполнено дней: {h.dates.length}</summary>
            {h.dates.length === 0
              ? <p>Отметок пока нет.</p>
              : <ul>{h.dates.map((d) => <li key={d}>{formatDay(d)}</li>)}</ul>}
          </details>
        </div>
      ))}
      <form className="row" onSubmit={submit}>
        <input aria-label="Новая привычка" placeholder="Например, зарядка" value={title}
          onChange={(e) => setTitle(e.target.value)} />
        <button disabled={pending}>Добавить</button>
      </form>
    </Tile>
  );
}
