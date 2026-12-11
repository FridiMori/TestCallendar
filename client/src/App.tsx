import { useState } from 'react';
import { Dashboard } from './dashboard/Dashboard';
import { ProfileForm } from './profile/ProfileForm';
import { Loader } from './shared/Loader';
import { Modal } from './shared/Modal';
import { useProfile } from './profile/useProfile';

export function App() {
  const { profile, loading, pending, error, reload, save, remove } = useProfile();
  const [editing, setEditing] = useState(false);

  if (loading) return <main><Loader text="Загружаем профиль…" /></main>;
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
        {profile && <button onClick={() => setEditing(true)}>Настроить профиль</button>}
      </header>
      {!profile && <ProfileForm profile={null} error={error} pending={pending} onSave={(data) => void save(data)} />}
      {profile && editing && (
        <Modal onClose={() => setEditing(false)}>
          <ProfileForm profile={profile} error={error} pending={pending}
            onDelete={async () => { if (await remove()) setEditing(false); }}
            onSave={async (data) => { if (await save(data)) setEditing(false); }} />
        </Modal>
      )}
      {profile && <Dashboard zodiac={profile.zodiac} interests={profile.interests} />}
    </main>
  );
}
