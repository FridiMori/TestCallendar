import { Tile } from '../shared/Tile';
import { useCalendar } from './useCalendar';

type Props = { selected: string; onSelect: (day: string) => void; marked: Set<string> };

export function Calendar({ selected, onSelect, marked }: Props) {
  const { title, offset, days, shift } = useCalendar(selected);

  return (
    <Tile title="Календарь" area="calendar">
      <div className="row">
        <button type="button" className="ghost" aria-label="Предыдущий месяц" onClick={() => shift(-1)}>‹</button>
        <strong>{title}</strong>
        <button type="button" className="ghost" aria-label="Следующий месяц" onClick={() => shift(1)}>›</button>
      </div>
      <div className="month">
        {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((d) => <span key={d}>{d}</span>)}
        {Array.from({ length: offset }, (_, i) => <span key={i} />)}
        {days.map((key) => (
          <button type="button" key={key} aria-pressed={key === selected}
            className={`day${marked.has(key) ? ' marked' : ''}`} onClick={() => onSelect(key)}>
            {Number(key.slice(8))}
          </button>
        ))}
      </div>
    </Tile>
  );
}
