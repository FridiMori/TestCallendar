import { formatDay } from '../shared/date';
import { Tile } from '../shared/Tile';
import { TarotCard } from './TarotCard';
import type { useFun } from './useFun';

type Props = ReturnType<typeof useFun> & { day: string; zodiac: string };

export function Fun({ day, zodiac, data, stale, error, drawing, draw }: Props) {

  return (
    <Tile title={`Ваш день: ${formatDay(day)}`} area="fun" className="sky" loading={drawing || stale}>
      {error && <p role="alert">{error}</p>}
      {data && (
        <div className={`fun${stale ? ' stale' : ''}`}>
          <article className="glass">
            <span className="symbol" aria-hidden="true">☾</span>
            <h3>Гороскоп: {zodiac}</h3>
            <p>{data.horoscope}</p>
          </article>
          <article className="glass">
            <span className="symbol" aria-hidden="true">✦</span>
            <h3>Установка дня</h3>
            <p>{data.affirmation}</p>
          </article>
          <div className="stack glass">
            {data.card ? (
              <>
                <TarotCard key={`${data.date}-${data.card.name}`} name={data.card.name} />
                <div className="meaning">
                  <h3>{data.card.title}</h3>
                  <p>{data.card.meaning}</p>
                  <small className="note">{data.card.source}</small>
                </div>
              </>
            ) : (
              <>
                <button type="button" className="scene face back deck" disabled={drawing || stale} aria-label="Вытянуть карту Таро"
                  onClick={() => void draw()}>✧<br />☾<br />✧</button>
                <div className="meaning"><p>Нажмите на карту. Одна карта на день, она сохраняется.</p></div>
              </>
            )}
          </div>
        </div>
      )}
      <small className="note badge">✦ Гороскоп, установка и Таро — развлечение, а не прогноз.</small>
    </Tile>
  );
}
