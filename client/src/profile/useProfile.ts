import { useEffect, useState } from 'react';
import { api } from '../shared/api';
import { usePending } from '../shared/usePending';
import type { Profile, ProfileInput } from './types';

export function useProfile() {
  // undefined: не загружен, null: ещё не создан
  const [profile, setProfile] = useState<Profile | null | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { pending, track } = usePending();

  async function run(request: Promise<Profile | null>) {
    setError('');
    try {
      setProfile(await track(request));
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    } finally {
      setLoading(false);
    }
  }

  const reload = () => run(api('/api/profile'));
  const save = (data: ProfileInput) => run(api('/api/profile', 'PUT', data));

  const remove = () => run(api('/api/profile', 'DELETE'));

  useEffect(() => { void reload(); }, []);

  return { pending, profile, loading, error, reload, save, remove };
}
