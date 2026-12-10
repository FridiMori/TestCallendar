import type { ReactNode } from 'react';

export function Tile({ title, area, children }: { title: string; area?: string; children: ReactNode }) {
  return (
    <section className="tile" style={{ gridArea: area }}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
