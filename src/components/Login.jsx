import { useState } from 'react';
import { apiRequest } from '../lib/api.js';

export default function Login({ onLogin, message }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const data = await apiRequest('/api/auth/login', { method: 'POST', body: { email: email.trim(), password } });
      onLogin(data);
    } catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  }

  return <main className="login-page">
    <p className="login-brand">GALERÍA DEL UNIVERSO</p>
    <h1>Iniciar sesión</h1>
    {message && <p className="login-message" role="status">{message}</p>}
    <form onSubmit={submit} aria-label="Iniciar sesión" aria-busy={busy}>
      <label htmlFor="email">Email</label>
      <input id="email" type="email" autoComplete="username" required value={email}
        onChange={(event) => setEmail(event.target.value)} disabled={busy} />
      <label htmlFor="password">Contraseña</label>
      <input id="password" type="password" autoComplete="current-password" required value={password}
        onChange={(event) => setPassword(event.target.value)} disabled={busy} />
      <button type="submit" disabled={busy}>{busy ? 'Ingresando…' : 'Ingresar'}</button>
    </form>
    {error && <p className="login-error" role="alert">{error}</p>}
  </main>;
}
