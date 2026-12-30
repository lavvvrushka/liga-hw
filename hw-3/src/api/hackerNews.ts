import type { HNItem, HNUser } from '../types/hackerNews';

const API_BASE_URL = 'https://hacker-news.firebaseio.com/v0';

async function fetchJson<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}/${endpoint}.json`);

  if (!response.ok) {
    throw new Error(
      `Hacker News API: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as T;
}

export function fetchTopStories(): Promise<number[]> {
  return fetchJson<number[]>('topstories');
}

export function fetchNewStories(): Promise<number[]> {
  return fetchJson<number[]>('newstories');
}

export function fetchItem(id: number): Promise<HNItem> {
  return fetchJson<HNItem>(`item/${id}`);
}

export function fetchUser(username: string): Promise<HNUser> {
  return fetchJson<HNUser>(`user/${encodeURIComponent(username)}`);
}

export function fetchMaxItem(): Promise<number> {
  return fetchJson<number>('maxitem');
}