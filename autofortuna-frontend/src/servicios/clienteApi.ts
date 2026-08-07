// Cliente HTTP base, listo para conectarse a la API REST en Java Spring Boot.
// Mientras no exista backend, los servicios consumen datosSimulados directamente.

export const URL_BASE_API = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api';

interface OpcionesSolicitud extends RequestInit {
  auth?: boolean;
}

async function request<T>(path: string, opciones: OpcionesSolicitud = {}): Promise<T> {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(opciones.headers ?? {}),
  };

  const response = await fetch(`${URL_BASE_API}${path}`, { ...opciones, headers });

  if (!response.ok) {
    throw new Error(`Error ${response.status}: ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

export const clienteApi = {
  get: <T>(path: string) => request<T>(path, { method: 'GET' }),
  post: <T>(path: string, body: unknown) => request<T>(path, { method: 'POST', body: JSON.stringify(body) }),
  put: <T>(path: string, body: unknown) => request<T>(path, { method: 'PUT', body: JSON.stringify(body) }),
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
};
