import { useLayoutEffect, useRef, type ReactNode } from 'react';

/** A native dialog: Escape closes it, focus stays inside and returns afterwards. */
export function Modal({ label, onClose, locked = false, children }: { label: string; onClose: () => void; locked?: boolean; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  // A layout effect closes the dialog while it is still in the page, so the browser can return the focus.
  useLayoutEffect(() => {
    const el = dialog.current!;
    if (!el.open) el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog ref={dialog} className="modal" aria-label={label}
      onCancel={(e) => { e.preventDefault(); if (!locked) onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget && !locked) onClose(); }}>
      <div className="modal-body">{children}</div>
    </dialog>
  );
}
