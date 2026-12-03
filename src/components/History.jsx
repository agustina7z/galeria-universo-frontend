import { useEffect, useState } from 'react';
import { apiRequest } from '../lib/api.js';

export default function History({ refresh, onSearch }) {
  const [state, setState] = useState({ items: [], loading: true, error: '' });
  useEffect(() => {
    const controller = new AbortController();
    apiRequest('/api/historial', { signal: controller.signal }).then((items) => {
      if (!Array.isArray(items)) throw new Error('El historial recibido no es válido.');
      if (!controller.signal.aborted) setState({ items, loading: false, error: '' });
    }).catch((error) => {
      if (!controller.signal.aborted) setState({ items: [], loading: false, error: error.message });
    });
    return () => controller.abort();
  }, [refresh]);
  return <section className="galeria-panel rounded-3 p-3 mb-4" aria-labelledby="history-heading">
    <h2 id="history-heading" className="h5">Últimas búsquedas</h2>
    {state.loading && <p role="status">Cargando historial…</p>}
    {state.error && <p role="alert">{state.error}</p>}
    {!state.loading && !state.error && !state.items.length && <p className="text-secondary mb-0">Todavía no hay búsquedas.</p>}
    <ul className="list-unstyled mb-0">
      {state.items.map((item) => <li key={item._id || item.termino} className="d-flex flex-wrap justify-content-between align-items-center gap-2 py-2">
        <span>{item.termino} <small className="text-secondary ms-2">{new Date(item.updatedAt || item.createdAt).toLocaleString('es-AR')}</small></span>
        <button className="btn btn-outline-light btn-sm" type="button" onClick={() => onSearch(item.termino)}>Repetir búsqueda</button>
      </li>)}
    </ul>
  </section>;
}
