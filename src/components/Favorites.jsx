import { favoriteKey } from '../lib/gallery.js';

export default function Favorites({ favorites, onOpen, onRemove, available }) {
  return <section className="pt-4 border-top border-secondary-subtle" aria-labelledby="favorites-heading">
    <h2 id="favorites-heading" className="h5 mb-3">★ Mis obras favoritas <span className="badge text-bg-secondary">{favorites.length}</span></h2>
    {!favorites.length && <p className="text-secondary">Todavía no guardaste obras favoritas.</p>}
    <div className="row g-3">
      {favorites.map((work) => <div className="col-12 col-sm-6 col-lg-4" key={favoriteKey(work)}>
        <article className="card galeria-card h-100 overflow-hidden">
          <img className="card-img-top resultado-preview" src={work.url} alt={work.title || 'Imagen astronómica'} loading="lazy" />
          <div className="card-body d-flex flex-column">
            <h3 className="h6 card-title text-white">{work.title || 'Sin título'}</h3>
            <p className="small font-monospace text-info">{String(work.date || '').slice(0, 10)}</p>
            <div className="d-flex gap-2 mt-auto">
              <button className="btn btn-outline-info btn-sm" type="button" onClick={() => onOpen(work)}>Abrir</button>
              <button className="btn btn-outline-warning btn-sm" type="button" disabled={!available}
                aria-label={`Quitar ${work.title || 'imagen'} de favoritos`} onClick={() => onRemove(work)}>Quitar</button>
            </div>
          </div>
        </article>
      </div>)}
    </div>
  </section>;
}
