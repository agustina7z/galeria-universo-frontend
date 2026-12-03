import { useEffect, useId, useRef } from 'react';

export default function Modal({ title, children, onClose, fullscreen = false }) {
  const ref = useRef(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={ref} className={`galeria-dialog ${fullscreen ? 'galeria-dialog-fullscreen' : ''}`}
    aria-labelledby={titleId} onCancel={(event) => { event.preventDefault(); onClose(); }}>
    <div className="d-flex justify-content-between align-items-center gap-3 p-3 border-bottom border-secondary">
      <h2 id={titleId} className="h5 mb-0">{title}</h2>
      <button type="button" className="btn-close btn-close-white" aria-label="Cerrar" onClick={onClose} autoFocus />
    </div>
    <div className="p-3 dialog-content">{children}</div>
    <div className="p-3 border-top border-secondary text-end">
      <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>Cerrar</button>
    </div>
  </dialog>;
}
