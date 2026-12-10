export const toKey = (d: Date) => d.toLocaleDateString('sv-SE'); // YYYY-MM-DD по местному времени
export const fromKey = (key: string) => new Date(`${key}T00:00:00`);
export const formatDay = (key: string) =>
  fromKey(key).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
