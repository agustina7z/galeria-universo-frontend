import { useEffect, useState } from 'react';
import { apiRequest } from '../lib/api.js';
import Modal from './Modal.jsx';

export default function SelectedWork({ work, saved, onToggleFavorite, favoritesAvailable }) {
  const [zoom, setZoom] = useState(false);
  const [modal, setModal] = useState(null);
  const [imageUrl, setImageUrl] = useState(work.originalUrl || work.url);
  const [imageError, setImageError] = useState('');

  useEffect(() => {
    if (work.originalUrl || !work.id) return;
    const controller = new AbortController();
    apiRequest(`/api/imagen?${new URLSearchParams({ id: work.id })}`, { signal: controller.signal })
      .then((data) => {
        if (!controller.signal.aborted) {
          if (typeof data.url !== 'string' || !data.url) throw new Error('No se recibió la imagen original');
          setImageUrl(data.url);
        }
      })
      .catch(() => { if (!controller.signal.aborted) setImageError('No se pudo abrir la imagen completa; se muestra la vista previa.'); });
    return () => controller.abort();
  }, [work.id, work.originalUrl]);

  return <>
    {imageError && <p className="alert alert-warning" role="status">{imageError}</p>}
    <article className="card galeria-card shadow-lg">
      <div className="card-header d-flex flex-wrap justify-content-between align-items-center gap-2 py-3 px-4 border-secondary-subtle">
        <div>
          <span className="font-monospace small text-uppercase text-info d-block">CATÁLOGO // {String(work.date || '').slice(0, 10)}</span>
          <h1 className="h4 mb-0 fw-bold text-white">{work.title || 'Sin título'}</h1>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <button className="btn btn-outline-light btn-sm" type="button" aria-pressed={zoom}
            onClick={() => setZoom(!zoom)}>{zoom ? 'Quitar zoom' : 'Zoom'}</button>
          <button className="btn btn-outline-info btn-sm" type="button" onClick={() => setModal('details')}>Ficha técnica</button>
          <button className={`btn btn-sm fw-semibold ${saved ? 'btn-success' : 'btn-warning'}`} type="button"
            aria-pressed={saved} disabled={!favoritesAvailable} onClick={() => onToggleFavorite(work)}>
            {saved ? '★ Quitar de favoritos' : '☆ Guardar obra'}
          </button>
        </div>
      </div>
      <div className="card-body p-0 bg-black position-relative overflow-hidden d-flex justify-content-center align-items-center marco-obra">
        <img id="apod-image" src={imageUrl} alt={work.title || 'Imagen astronómica'}
          className={`img-fluid ${zoom ? 'zoomed' : ''}`} />
      </div>
      <div className="card-footer d-flex justify-content-between align-items-center px-4 py-2 font-monospace small text-secondary border-secondary-subtle">
        <span>Fuente: NASA</span>
        <button className="btn btn-outline-info btn-sm" type="button" onClick={() => setModal('image')}>Abrir imagen completa</button>
      </div>
    </article>
    {modal === 'details' && <Modal title={`Ficha técnica: ${work.title || 'Sin título'}`} onClose={() => setModal(null)}>
      <p className="font-monospace small text-secondary">Fecha: {String(work.date || '').slice(0, 10)} · Fuente: NASA</p>
      <p className="lh-lg text-light">{work.description || 'Sin descripción disponible.'}</p>
    </Modal>}
    {modal === 'image' && <Modal title={work.title || 'Imagen astronómica'} fullscreen onClose={() => setModal(null)}>
      <img id="imageViewerImage" src={imageUrl} alt={work.title || 'Imagen astronómica'} className="img-fluid" />
    </Modal>}
  </>;
}
