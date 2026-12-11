import { useEffect, useRef, type ReactNode } from 'react';

export function Modal({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); }, []);

  return (
    <dialog ref={ref} className="modal" onClose={onClose}>
      <button type="button" className="ghost close" aria-label="Закрыть" onClick={onClose}>✕</button>
      {children}
    </dialog>
  );
}
