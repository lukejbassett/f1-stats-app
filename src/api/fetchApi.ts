// OPEN SOURCE API URL
const BASE_URL = "https://api.jolpi.ca/ergast/f1";

export async function fetchApi<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}/${path}`);
  if (!res.ok) {
    throw new Error(`${res.status}, ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}
