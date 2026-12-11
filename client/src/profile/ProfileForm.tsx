import { useState, type FormEvent } from 'react';
import { Tile } from '../shared/Tile';
import { INTERESTS, type Profile, type ProfileInput } from './types';

type Props = { profile: Profile | null; error: string; pending: boolean; onSave: (data: ProfileInput) => void; onDelete?: () => void };

export function ProfileForm({ profile, error, pending, onSave, onDelete }: Props) {
  const [confirming, setConfirming] = useState(false);
  const [form, setForm] = useState<ProfileInput>({
    name: profile?.name ?? '', birthDate: profile?.birthDate ?? '', interests: profile?.interests ?? [],
  });

  function submit(e: FormEvent) {
    e.preventDefault();
    onSave(form);
  }

  function toggle(id: string) {
    const has = form.interests.includes(id);
    setForm({ ...form, interests: has ? form.interests.filter((i) => i !== id) : [...form.interests, id] });
  }

  return (
    <Tile title="Профиль" loading={pending}>
      <form className="stack" onSubmit={submit}>
        <label className="stack">Имя
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label className="stack">Дата рождения
          <input type="date" value={form.birthDate} onChange={(e) => setForm({ ...form, birthDate: e.target.value })} />
        </label>
        <fieldset>
          <legend>Интересы</legend>
          {Object.entries(INTERESTS).map(([id, title]) => (
            <label key={id} className="check">
              <input type="checkbox" checked={form.interests.includes(id)} onChange={() => toggle(id)} />
              {title}
            </label>
          ))}
        </fieldset>
        {error && <p role="alert">{error}</p>}
        <button disabled={pending}>Сохранить профиль</button>
      </form>
      {onDelete && !confirming && (
        <button type="button" className="ghost" onClick={() => setConfirming(true)}>Удалить профиль</button>
      )}
      {onDelete && confirming && (
        <div className="stack">
          <p>Удалить профиль, привычки, карты, броски и оценки? Это нельзя отменить.</p>
          <div className="row">
            <button type="button" disabled={pending} onClick={onDelete}>Да, удалить всё</button>
            <button type="button" className="ghost" onClick={() => setConfirming(false)}>Отмена</button>
          </div>
        </div>
      )}
    </Tile>
  );
}
