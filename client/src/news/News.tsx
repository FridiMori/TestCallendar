import { Loader } from '../shared/Loader';
import { Tile } from '../shared/Tile';
import { useNews } from './useNews';

export function News({ interests }: { interests: string[] }) {
  const { data, error, pending, reload, react, reset } = useNews(interests);

  return (
    <Tile title="Новости для вас" area="news">
      <div className="row">
        <button disabled={pending} onClick={() => void reload()}>{pending ? 'Обновляем…' : 'Обновить'}</button>
        <button className="ghost" disabled={pending} onClick={() => void reset()}>Сбросить мои оценки</button>
      </div>
      {error && <p role="alert">{error}</p>}
      {data && data.failed.length > 0 && <p role="alert">Источники недоступны: {data.failed.join(', ')}</p>}
      {data?.items.length === 0 && <p>Новостей пока нет.</p>}
      <div className={`news-body${pending ? ' busy' : ''}`} aria-busy={pending}>
        {pending && <div className="overlay"><Loader text="Обновляем подборку…" /></div>}
      <div className="cards">
        {data?.items.map((n) => (
          <article key={n.link} className="card">
            <span className="tag">{n.source}</span>
            <a href={n.link} target="_blank" rel="noreferrer">{n.title}</a>
            <details className="note">
              <summary>Почему здесь · баллы: {n.score}</summary>
              {n.reasons.join('; ') || 'без совпадений'}
            </details>
            <div className="row">
              <button className="ghost" disabled={pending} aria-pressed={n.reaction === 1}
                onClick={() => void react(n.link, 1)}>{n.reaction === 1 ? '★' : '☆'} Интересно</button>
              <button className="ghost" disabled={pending} onClick={() => void react(n.link, -1)}>Не интересно</button>
            </div>
          </article>
        ))}
      </div>
      </div>
    </Tile>
  );
}
