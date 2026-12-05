export class AdminApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'AdminApiError';
    this.status = status;
  }
}

const unavailable = () => import.meta.env?.DEV
  ? 'The admin API isn’t running. Start Cloudflare Pages Functions on port 3001, then retry.'
  : 'The admin API is temporarily unavailable. Please try again.';

export async function requestAdminJson<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, { cache: 'no-store', ...init });
  } catch {
    throw new AdminApiError(unavailable(), 0);
  }

  const type = response.headers.get('content-type') || '';
  const data: unknown = type.toLowerCase().includes('application/json')
    ? await response.json().catch(() => null)
    : null;
  const body = data && typeof data === 'object' && !Array.isArray(data)
    ? data as Record<string, unknown>
    : null;

  if (!body) throw new AdminApiError(unavailable(), response.ok ? 0 : response.status);
  if (!response.ok) {
    throw new AdminApiError(typeof body.message === 'string' && body.message
      ? body.message
      : `The admin request failed (HTTP ${response.status}).`, response.status);
  }

  return body as T;
}
