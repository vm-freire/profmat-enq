import { useEffect, useState } from 'react';
const parse = () => (location.hash.replace(/^#\/?/, '') || '').split('?')[0].split('/').filter(Boolean).map(decodeURIComponent);
export function useRoute() {
  const [r, setR] = useState(parse());
  useEffect(() => {
    const f = () => { setR(parse()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f);
  }, []);
  return r;
}
export const query = () => Object.fromEntries(new URLSearchParams(location.hash.split('?')[1] || ''));
export const go = (path) => { location.hash = '#/' + path.replace(/^\//, ''); };
export const href = (path) => '#/' + path.replace(/^\//, '');
