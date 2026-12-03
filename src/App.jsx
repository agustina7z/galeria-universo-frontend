import { useEffect, useState } from 'react';
import Login from './components/Login.jsx';
import Gallery from './components/Gallery.jsx';
import { readSession, tokenExpiry } from './lib/session.js';

export default function App() {
  const [session, setSession] = useState(readSession);
  const [message, setMessage] = useState('');

  function logout(reason = '') {
    try { localStorage.removeItem('token'); localStorage.removeItem('email'); } catch { /* Se cierra también en memoria. */ }
    setSession(null);
    setMessage(reason);
  }
  function login(data) {
    if (!data.token || typeof data.email !== 'string' || tokenExpiry(data.token) <= Date.now()) {
      throw new Error('El servidor no devolvió una sesión válida.');
    }
    try { localStorage.setItem('token', data.token); localStorage.setItem('email', data.email); }
    catch { throw new Error('El navegador no permite guardar la sesión. Revisá el almacenamiento del sitio.'); }
    setMessage('');
    setSession({ token: data.token, email: data.email });
  }
  useEffect(() => {
    if (!session) return;
    const timeout = setTimeout(() => logout('Tu sesión venció. Iniciá sesión nuevamente.'),
      Math.min(Math.max(tokenExpiry(session.token) - Date.now(), 0), 2147483647));
    return () => clearTimeout(timeout);
  }, [session]);

  return session
    ? <Gallery email={session.email} onLogout={() => logout()} />
    : <Login onLogin={login} message={message} />;
}
