export function tokenExpiry(token) {
  try {
    const payload = token.split('.')[1];
    const encoded = payload.replace(/-/g, '+').replace(/_/g, '/');
    const { exp } = JSON.parse(atob(encoded.padEnd(Math.ceil(encoded.length / 4) * 4, '=')));
    return Number.isFinite(exp) ? exp * 1000 : 0;
  } catch { return 0; }
}

export function readSession() {
  try {
    const token = localStorage.getItem('token');
    const email = localStorage.getItem('email');
    return token && email && tokenExpiry(token) > Date.now() ? { token, email } : null;
  } catch { return null; }
}
