import { useEffect, useRef, useState } from 'react';
import { apiRequest } from '../lib/api.js';
import { favoriteKey, filterByDate, themeFor } from '../lib/gallery.js';
import { useFavorites } from '../hooks/useFavorites.js';
import SearchForm from './SearchForm.jsx';
import ImageCard from './ImageCard.jsx';
import SelectedWork from './SelectedWork.jsx';
import Favorites from './Favorites.jsx';
import History from './History.jsx';

export default function Gallery({ email, onLogout }) {
  const [keyword, setKeyword] = useState('');
  const [date, setDate] = useState('');
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState(null);
  const [busy, setBusy] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [historyVersion, setHistoryVersion] = useState(0);
  const currentSearch = useRef(null);
  const selectedSection = useRef(null);
  const favoritesSection = useRef(null);
  const favorites = useFavorites();
  const theme = themeFor(selected);

  useEffect(() => {
    document.body.classList.add(theme.className);
    return () => document.body.classList.remove(theme.className);
  }, [theme.className]);
  useEffect(() => () => currentSearch.current?.abort(), []);

  async function search({ keyword: term, date: selectedDate = '' }) {
    currentSearch.current?.abort();
    if (!term.trim()) {
      setBusy(false);
      setNotice({ kind: 'warning', text: 'Ingresá una palabra clave en inglés para buscar.' });
      return;
    }
    const controller = new AbortController();
    currentSearch.current = controller;
    setBusy(true);
    setNotice({ kind: 'info', text: 'Buscando imágenes astronómicas…' });
    try {
      const data = await apiRequest(`/api/buscar?${new URLSearchParams({ q: term.trim() })}`, { signal: controller.signal });
      if (controller.signal.aborted) return;
      if (!Array.isArray(data.resultados)) throw new Error('El servidor no devolvió una lista de imágenes válida.');
      const works = filterByDate(data.resultados, selectedDate);
      setResults(works);
      setSelected(works[0] || null);
      setHistoryVersion((value) => value + 1);
      setNotice(works.length ? null : { kind: 'warning', text: data.resultados.length
        ? 'No se encontraron resultados para esa fecha. Probá otra fecha o quitá el filtro.'
        : 'No se encontraron resultados. Probá una palabra en inglés.' });
    } catch (error) {
      if (!controller.signal.aborted) {
        setResults([]); setSelected(null); setNotice({ kind: 'danger', text: error.message });
      }
    } finally { if (currentSearch.current === controller) setBusy(false); }
  }
  function open(work) {
    setSelected(work);
    selectedSection.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  }

  return <>
    <nav className="navbar border-bottom border-secondary-subtle px-3 px-md-4 py-3" aria-label="Navegación principal">
      <div className="container-fluid gap-3">
        <span className="navbar-brand fw-bold tracking-wide">✦ GALERÍA DEL UNIVERSO</span>
        <div className="d-flex flex-wrap align-items-center gap-3">
          <span className="badge rounded-pill font-monospace border">Sala: {theme.name}</span>
          <span className="small text-secondary font-monospace">{email}</span>
          <button className="btn btn-outline-light btn-sm" type="button" onClick={onLogout}>Salir</button>
        </div>
      </div>
    </nav>
    <main className="container py-4">
      <section className="mb-3">
        <SearchForm keyword={keyword} date={date} onKeywordChange={setKeyword} onDateChange={setDate} onSearch={search} busy={busy} />
      </section>
      <div className="d-flex flex-wrap gap-2 mb-4">
        <button className="btn btn-outline-secondary btn-sm" type="button" aria-expanded={showHistory}
          onClick={() => setShowHistory(!showHistory)}>{showHistory ? 'Ocultar historial' : 'Ver historial'}</button>
        <button className="btn btn-outline-secondary btn-sm" type="button"
          onClick={() => favoritesSection.current?.scrollIntoView?.({ behavior: 'smooth' })}>Mis favoritos ({favorites.favorites.length})</button>
      </div>
      {showHistory && <History refresh={historyVersion} onSearch={(term) => { setKeyword(term); setDate(''); search({ keyword: term }); }} />}
      {notice && <div className={`alert alert-${notice.kind}`} role={notice.kind === 'danger' ? 'alert' : 'status'}>{notice.text}</div>}
      {favorites.error && <div className="alert alert-danger" role="alert">{favorites.error}</div>}
      <section ref={selectedSection} className="mb-5" aria-label="Obra seleccionada">
        {selected && <SelectedWork key={favoriteKey(selected)} work={selected} saved={favorites.has(selected)}
          onToggleFavorite={favorites.toggle} favoritesAvailable={favorites.available} />}
      </section>
      {results.length > 0 && <section className="mb-5" aria-live="polite">
        <h2 className="h5 mb-3">{results.length} {results.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}</h2>
        <div className="row g-3">{results.map((work) => <ImageCard key={favoriteKey(work)} work={work} onOpen={open} />)}</div>
      </section>}
      <div ref={favoritesSection}>
        <Favorites favorites={favorites.favorites} onOpen={open} onRemove={favorites.remove} available={favorites.available} />
      </div>
    </main>
  </>;
}
