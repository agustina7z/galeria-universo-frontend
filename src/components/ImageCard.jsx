export default function ImageCard({ work, onOpen }) {
  return <div className="col-12 col-sm-6 col-lg-4">
    <button type="button" className="card galeria-card resultado-card text-start w-100 h-100"
      onClick={() => onOpen(work)} aria-label={`Abrir ${work.title || 'imagen'}`}>
      <img className="card-img-top resultado-preview" src={work.url} alt={work.title || 'Imagen astronómica'} loading="lazy" />
      <div className="card-body">
        <h3 className="h6 card-title text-white">{work.title || 'Sin título'}</h3>
        <p className="small font-monospace text-info mb-2">{String(work.date || '').slice(0, 10) || 'Fecha desconocida'}</p>
        <p className="small text-secondary resultado-description mb-0">{work.description || 'Sin descripción disponible.'}</p>
      </div>
    </button>
  </div>;
}
