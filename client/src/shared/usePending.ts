import { useState } from 'react';

// считает незавершённые запросы, чтобы лоудер не пропадал раньше времени
export function usePending() {
  const [count, setCount] = useState(0);

  async function track<T>(request: Promise<T>) {
    setCount((c) => c + 1);
    try {
      return await request;
    } finally {
      setCount((c) => c - 1);
    }
  }

  return { pending: count > 0, track };
}
