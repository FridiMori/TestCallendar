import { useState } from 'react';

// пока кубик трясётся, мелькают случайные грани, настоящий результат приходит с сервера
export function useShake(roll: () => Promise<void>) {
  const [face, setFace] = useState<number | null>(null);

  async function shake() {
    const timer = window.setInterval(() => setFace(1 + Math.floor(Math.random() * 6)), 90);
    await Promise.all([roll(), new Promise((done) => setTimeout(done, 800))]);
    window.clearInterval(timer);
    setFace(null);
  }

  return { face, shaking: face !== null, shake };
}
