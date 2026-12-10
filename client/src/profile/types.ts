export type ProfileInput = { name: string; birthDate: string; interests: string[] };
export type Profile = ProfileInput & { age: number; zodiac: string };

export const INTERESTS = {
  technology: 'Технологии', science: 'Наука', sport: 'Спорт',
  culture: 'Культура', economy: 'Экономика', world: 'В мире',
};
