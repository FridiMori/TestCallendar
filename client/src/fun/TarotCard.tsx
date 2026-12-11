import { getTarotImage } from './tarotImage';

export function TarotCard({ name }: { name: string }) {
  const image = getTarotImage(name);

  return (
    <div className="scene">
      <div className="flip">
        <div className="face back" aria-hidden="true">✧<br />☾<br />✧</div>
        <div className="face front">{image ? <img src={image} alt={name} /> : <span>{name}</span>}</div>
      </div>
    </div>
  );
}
