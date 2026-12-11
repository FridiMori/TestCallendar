import { Tile } from '../shared/Tile';
import { useShake } from './useShake';

// номера занятых клеток в сетке 3×3
const PIPS: Record<number, number[]> = {
  1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8],
};

type Props = { rolls: number[]; disabled: boolean; roll: () => Promise<void> };

export function Dice({ rolls, disabled, roll }: Props) {
  const { face, shaking, shake } = useShake(roll);
  const value = face ?? rolls[0] ?? 0;

  return (
    <Tile title="Кубик" area="dice">
      <div className={`die${shaking ? ' shaking' : ''}`} role="img"
        aria-label={shaking ? 'Кубик бросается' : value ? `Выпало ${value}` : 'Кубик ещё не брошен'}>
        {Array.from({ length: 9 }, (_, i) => <i key={i} className={PIPS[value]?.includes(i) ? 'pip' : ''} />)}
      </div>
      <button disabled={disabled || shaking} onClick={() => void shake()}>Бросить кубик</button>
      <small className="note">
        {shaking ? 'Кубик летит…' : rolls.length ? `Последние броски: ${rolls.join(', ')}` : 'Кубик ещё не брошен.'}
      </small>
    </Tile>
  );
}
