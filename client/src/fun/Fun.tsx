import { formatDay } from '../shared/date';
import { Tile } from '../shared/Tile';
import { TarotCard } from './TarotCard';
import { useFun } from './useFun';

export function Fun({ day, zodiac }: { day: string; zodiac: string }) {
  const { data, stale, error, pending, draw, roll } = useFun(day, zodiac);
  const busy = pending || stale;

  return (
    <Tile title={`Ваш день: ${formatDay(day)}`} area="fun" loading={pending}>
      {error && <p role="alert">{error}</p>}
      {data && (
        <div className={`fun${stale ? ' stale' : ''}`}>
          <div className="stack">
            <h3>Гороскоп: {zodiac}</h3>
            <p>{data.horoscope}</p>
            <h3>Установка дня</h3>
            <p>{data.affirmation}</p>
          </div>
          <div className="stack tarot">
            {data.card ? (
              <>
                <TarotCard key={`${data.date}-${data.card.name}`} name={data.card.name} />
                <div className="meaning">
                  <h3>{data.card.name}</h3>
                  <p>{data.card.meaning}</p>
                  <small className="note">{data.card.source}</small>
                </div>
              </>
            ) : (
              <>
                <button type="button" className="scene face back deck" disabled={busy} aria-label="Вытянуть карту Таро"
                  onClick={() => void draw()}>✧<br />☾<br />✧</button>
                <div className="meaning"><p>Нажмите на карту. Одна карта на день, она сохраняется.</p></div>
              </>
            )}
          </div>
          <div className="stack">
            <h3>Кубик</h3>
            <div className="dice">{data.rolls[0] ?? '?'}</div>
            <button disabled={busy} onClick={() => void roll()}>Бросить кубик</button>
            <small className="note">
              {data.rolls.length ? `Последние броски: ${data.rolls.join(', ')}` : 'Кубик ещё не брошен.'}
            </small>
          </div>
        </div>
      )}
      <small className="note badge">✦ Гороскоп, установка и Таро — развлечение, а не прогноз.</small>
    </Tile>
  );
}
