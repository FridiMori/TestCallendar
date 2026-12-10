import { formatDay } from '../shared/date';
import { Tile } from '../shared/Tile';
import { useFun } from './useFun';

export function Fun({ day, zodiac }: { day: string; zodiac: string }) {
  const { data, error, draw, roll } = useFun(day, zodiac);

  return (
    <Tile title={`✦ ${formatDay(day)}`} area="fun">
      <small className="note">Только для развлечения, это не прогноз.</small>
      {error && <p role="alert">{error}</p>}
      {!data && !error && <p>Звёзды загружаются…</p>}
      {data && (
        <>
          <h3>Гороскоп: {zodiac}</h3>
          <p>{data.horoscope}</p>
          <h3>Установка дня</h3>
          <p>{data.affirmation}</p>
          {data.card
            ? <div className="tarot"><h3>{data.card.name}</h3><p>{data.card.meaning}</p></div>
            : <button onClick={() => void draw()}>Вытянуть карту Таро</button>}
          <small className="note">Одна карта на день, она сохраняется.</small>
          <button onClick={() => void roll()}>Бросить кубик</button>
          <p>{data.rolls.length ? `Выпало: ${data.rolls[0]}. Последние броски: ${data.rolls.join(', ')}` : 'Кубик ещё не брошен.'}</p>
        </>
      )}
    </Tile>
  );
}
