import { useEffect, useState } from 'react';
import ApiCard from './components/ApiCard';
import {
  fetchItem,
  fetchMaxItem,
  fetchNewStories,
  fetchTopStories,
  fetchUser,
} from './api/hackerNews';
import type { HNItem, HNUser } from './types/hackerNews';

interface ResourceState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

function initialState<T>(): ResourceState<T> {
  return { data: null, loading: true, error: null };
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Произошла неизвестная ошибка';
}

function formatDate(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleString('ru-RU');
}

function App() {
  const [topStories, setTopStories] = useState<ResourceState<number[]>>(initialState);
  const [newStories, setNewStories] = useState<ResourceState<number[]>>(initialState);
  const [item, setItem] = useState<ResourceState<HNItem>>(initialState);
  const [user, setUser] = useState<ResourceState<HNUser>>(initialState);
  const [maxItem, setMaxItem] = useState<ResourceState<number>>(initialState);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      const tasks = [
        fetchTopStories().then((data) => {
          if (isMounted) setTopStories({ data, loading: false, error: null });
        }).catch((error: unknown) => {
          if (isMounted) setTopStories({ data: null, loading: false, error: getErrorMessage(error) });
        }),
        fetchNewStories().then((data) => {
          if (isMounted) setNewStories({ data, loading: false, error: null });
        }).catch((error: unknown) => {
          if (isMounted) setNewStories({ data: null, loading: false, error: getErrorMessage(error) });
        }),
        fetchItem(8863).then((data) => {
          if (isMounted) setItem({ data, loading: false, error: null });
        }).catch((error: unknown) => {
          if (isMounted) setItem({ data: null, loading: false, error: getErrorMessage(error) });
        }),
        fetchUser('pg').then((data) => {
          if (isMounted) setUser({ data, loading: false, error: null });
        }).catch((error: unknown) => {
          if (isMounted) setUser({ data: null, loading: false, error: getErrorMessage(error) });
        }),
        fetchMaxItem().then((data) => {
          if (isMounted) setMaxItem({ data, loading: false, error: null });
        }).catch((error: unknown) => {
          if (isMounted) setMaxItem({ data: null, loading: false, error: getErrorMessage(error) });
        }),
      ];

      await Promise.all(tasks);
    }

    void loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="page">
      <header className="hero">
        <div className="eyebrow">Учебный проект · React + TypeScript</div>
        <h1>Hacker News <span>API</span></h1>
        <p>
          Пять запросов к официальному API Hacker News. Данные загружаются
          автоматически при открытии страницы.
        </p>
        <a href="https://github.com/HackerNews/API" target="_blank" rel="noreferrer">
          Документация API <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="cards-grid" aria-label="Результаты запросов Hacker News API">
        <ApiCard number="01" title="Top Stories" endpoint="/topstories.json" {...topStories}>
          {topStories.data && (
            <>
              <p className="result-caption">ID популярных публикаций</p>
              <div className="id-list">
                {topStories.data.slice(0, 12).map((id) => (
                  <span className="id-chip" key={id}>{id}</span>
                ))}
              </div>
              <p className="muted">Показаны первые 12 из {topStories.data.length} ID.</p>
            </>
          )}
        </ApiCard>

        <ApiCard number="02" title="New Stories" endpoint="/newstories.json" {...newStories}>
          {newStories.data && (
            <>
              <p className="result-caption">ID новых публикаций</p>
              <div className="id-list">
                {newStories.data.slice(0, 12).map((id) => (
                  <span className="id-chip" key={id}>{id}</span>
                ))}
              </div>
              <p className="muted">Показаны первые 12 из {newStories.data.length} ID.</p>
            </>
          )}
        </ApiCard>

        <ApiCard number="03" title="Item" endpoint="/item/8863.json" {...item}>
          {item.data && (
            <div className="details">
              <p className="result-caption">Информация о публикации</p>
              <h3>{item.data.title ?? 'Без заголовка'}</h3>
              <p><strong>ID:</strong> {item.data.id}</p>
              <p><strong>Автор:</strong> {item.data.by ?? 'Не указан'}</p>
              <p><strong>Тип:</strong> {item.data.type ?? 'Не указан'}</p>
              <p><strong>Оценка:</strong> {item.data.score ?? 0}</p>
              {item.data.url && <a href={item.data.url} target="_blank" rel="noreferrer">Открыть публикацию ↗</a>}
            </div>
          )}
        </ApiCard>

        <ApiCard number="04" title="User" endpoint="/user/pg.json" {...user}>
          {user.data && (
            <div className="details">
              <p className="result-caption">Информация о пользователе</p>
              <h3>{user.data.id}</h3>
              <p><strong>Karma:</strong> {user.data.karma}</p>
              <p><strong>Создан:</strong> {formatDate(user.data.created)}</p>
              <p><strong>Публикаций и комментариев:</strong> {user.data.submitted?.length ?? 0}</p>
              {user.data.about && <p className="about">{user.data.about.replace(/<[^>]*>/g, '')}</p>}
            </div>
          )}
        </ApiCard>

        <ApiCard number="05" title="Max Item" endpoint="/maxitem.json" {...maxItem}>
          {maxItem.data !== null && (
            <div className="max-item">
              <p className="result-caption">Последний ID публикации</p>
              <strong>{maxItem.data.toLocaleString('ru-RU')}</strong>
              <p className="muted">Значение, полученное от Hacker News API.</p>
            </div>
          )}
        </ApiCard>
      </section>

      <footer>
        <span>Hacker News API</span>
        <span>Данные предоставлены Firebase API</span>
      </footer>
    </main>
  );
}

export default App;