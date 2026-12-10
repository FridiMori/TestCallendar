import { useState } from 'react';
import { Dashboard } from './dashboard/Dashboard';
import { ProfileForm } from './profile/ProfileForm';
import { useProfile } from './profile/useProfile';

export function App() {
  const { profile, loading, error, reload, save } = useProfile();
  const [editing, setEditing] = useState(false);

  if (loading) return <main>Загружаем профиль…</main>;
  if (profile === undefined) {
    return <main><p role="alert">{error}</p><button onClick={() => void reload()}>Повторить</button></main>;
  }

  return (
    <main>
      <header className="row page-header">
        <div>
          <h1>{profile ? `Привет, ${profile.name}` : 'Создайте профиль'}</h1>
          {profile && <p>Возраст: {profile.age} · {profile.zodiac}</p>}
        </div>
        {profile && <button onClick={() => setEditing(!editing)}>{editing ? 'Закрыть' : 'Настроить профиль'}</button>}
      </header>
      {(!profile || editing) && (
        <ProfileForm profile={profile} error={error}
          onSave={async (data) => { if (await save(data)) setEditing(false); }} />
      )}
      {profile && <Dashboard zodiac={profile.zodiac} />}
    </main>
  );
}
