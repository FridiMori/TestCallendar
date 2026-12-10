import { useEffect, useState, type FormEvent } from 'react';

type Profile = { name: string; birthDate: string; interests: string[]; age: number; zodiac: string };

const INTERESTS = {
  technology: 'Технологии', science: 'Наука', sport: 'Спорт',
  culture: 'Культура', economy: 'Экономика', world: 'В мире',
};

export function App() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [form, setForm] = useState({ name: '', birthDate: '', interests: [] as string[] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function request(init?: RequestInit) {
    setError('');
    try {
      const res = await fetch('/api/profile', init);
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error ?? 'Сервер недоступен');
      setProfile(data);
      if (data) setForm({ name: data.name, birthDate: data.birthDate, interests: data.interests });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Сервер недоступен');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void request(); }, []);

  function save(e: FormEvent) {
    e.preventDefault();
    void request({ method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
  }

  function toggle(id: string) {
    const has = form.interests.includes(id);
    setForm({ ...form, interests: has ? form.interests.filter((i) => i !== id) : [...form.interests, id] });
  }

  if (loading) return <main>Загружаем профиль…</main>;

  return (
    <main>
      <h1>{profile ? `Привет, ${profile.name}` : 'Создайте профиль'}</h1>
      {profile && <p>Возраст: {profile.age}. Знак зодиака: {profile.zodiac}.</p>}

      <form className="tile" onSubmit={save}>
        <label>Имя
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label>Дата рождения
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
        <button>Сохранить профиль</button>
      </form>
    </main>
  );
}
