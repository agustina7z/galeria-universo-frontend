import { localDate } from '../lib/gallery.js';

export default function SearchForm({ keyword, date, onKeywordChange, onDateChange, onSearch, busy }) {
  return <form className="row g-2 align-items-end p-3 rounded-3 galeria-panel" aria-label="Buscar imágenes"
    onSubmit={(event) => { event.preventDefault(); onSearch({ keyword, date }); }}>
    <div className="col-12 col-md-4">
      <label htmlFor="date-input" className="form-label small font-monospace text-secondary">FECHA DE EXHIBICIÓN</label>
      <input type="date" id="date-input" className="form-control bg-dark text-light border-secondary"
        max={localDate()} value={date} onChange={(event) => onDateChange(event.target.value)} />
    </div>
    <div className="col-12 col-md-5">
      <label htmlFor="keyword-input" className="form-label small font-monospace text-secondary">BÚSQUEDA POR PALABRA CLAVE</label>
      <input id="keyword-input" className="form-control bg-dark text-light border-secondary" value={keyword}
        onChange={(event) => onKeywordChange(event.target.value)} placeholder="Ej: nebula, galaxy, mars, sun…" />
    </div>
    <div className="col-12 col-md-3 d-flex gap-2">
      <button type="submit" className="btn btn-light fw-semibold w-100" disabled={busy}>{busy ? 'Buscando…' : 'Explorar'}</button>
      <button type="button" className="btn btn-outline-secondary" disabled={busy} title="Filtrar por la fecha de hoy"
        onClick={() => { const today = localDate(); onDateChange(today); onSearch({ keyword, date: today }); }}>Hoy</button>
    </div>
  </form>;
}
