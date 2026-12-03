export async function apiRequest(path, { method = 'GET', body, signal } = {}) {
  let response;
  try {
    const timeout = AbortSignal.timeout(20000);
    response = await fetch(path, {
      method,
      headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error(error.name === 'TimeoutError' ? 'El servidor tardó demasiado en responder. Intentá nuevamente.'
      : 'No se pudo conectar con el servidor. Comprobá que el backend esté iniciado.');
  }
  let data;
  try { data = await response.json(); }
  catch { throw new Error(`El servidor no devolvió una respuesta válida (HTTP ${response.status}).`); }
  if (!response.ok) throw new Error(data.error || `No se pudo completar la solicitud (HTTP ${response.status}).`);
  return data;
}
