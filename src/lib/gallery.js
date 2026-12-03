export const favoriteKey = (work) => String(work.id || work.url);
export const filterByDate = (works, date) => date
  ? works.filter((work) => String(work.date || '').slice(0, 10) === date) : works;
export const localDate = () => {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
};
export function themeFor(work) {
  const text = `${work?.title || ''} ${work?.description || ''}`.toLowerCase();
  const themes = [
    { className: 'sala-nebulosa', name: 'Nebulosa', terms: ['nebula', 'nebulosa'] },
    { className: 'sala-galaxia', name: 'Galaxia', terms: ['galaxy', 'galaxia'] },
    { className: 'sala-planeta', name: 'Planeta', terms: ['planet', 'planeta', 'jupiter', 'mars', 'saturn'] },
    { className: 'sala-sistema-solar', name: 'Sistema Solar', terms: ['sun', 'sol', 'solar'] },
  ];
  return themes.find((theme) => theme.terms.some((term) => text.includes(term)))
    || { className: 'sala-default', name: 'Exploración General' };
}
