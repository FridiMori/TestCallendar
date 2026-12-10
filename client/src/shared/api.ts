export async function api<T>(url: string, method = 'GET', body?: object): Promise<T> {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  }).catch(() => null);
  const data = await res?.json().catch(() => undefined);
  if (!res?.ok || data === undefined) throw new Error(data?.error ?? 'Сервер недоступен');
  return data as T;
}
