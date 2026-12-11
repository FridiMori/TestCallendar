import type { ReactNode } from 'react';
import { Loader } from './Loader';

export function Tile({ title, area, loading, children }: { title: string; area?: string; loading?: boolean; children: ReactNode }) {
  return (
    <section className="tile" style={{ gridArea: area }}>
      <div className="row"><h2>{title}</h2>{loading && <Loader />}</div>
      {children}
    </section>
  );
}
