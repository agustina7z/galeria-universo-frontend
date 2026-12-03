import { useState } from 'react';
import { favoriteKey } from '../lib/gallery.js';
const STORAGE_KEY = 'nasaFavorites';

function readFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(saved) || saved.some((work) => !work || typeof work !== 'object' || typeof work.url !== 'string')) {
      throw new Error('Formato de favoritos inválido');
    }
    return { items: saved, error: '', available: true };
  } catch {
    return { items: [], error: 'No se pudieron leer los favoritos guardados en este navegador.', available: false };
  }
}

export function useFavorites() {
  const [state, setState] = useState(readFavorites);
  function save(items) {
    if (!state.available) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      setState({ items, error: '', available: true });
    } catch {
      setState((previous) => ({ ...previous, error: 'No se pudieron guardar los favoritos en este navegador.' }));
    }
  }
  const has = (work) => state.items.some((item) => favoriteKey(item) === favoriteKey(work));
  function remove(work) { save(state.items.filter((item) => favoriteKey(item) !== favoriteKey(work))); }
  function toggle(work) { has(work) ? remove(work) : save([...state.items, { ...work }]); }
  return { favorites: state.items, error: state.error, available: state.available, has, remove, toggle };
}
