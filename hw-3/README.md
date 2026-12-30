# Hacker News API — домашнее задание

Учебный мини-проект на **React + TypeScript + Vite**. На странице отображаются результаты пяти запросов к Hacker News API.

## Запуск

Требуется Node.js.

```bash
npm install
npm run dev
```

Откройте адрес, который покажет Vite в терминале.

## Проверка

```bash
npm run build
npm run lint
```

## Реализованные запросы

Все функции находятся в `src/api/hackerNews.ts`:

- `fetchTopStories()` — ID популярных публикаций.
- `fetchNewStories()` — ID новых публикаций.
- `fetchItem(id)` — данные публикации по ID.
- `fetchUser(username)` — данные пользователя.
- `fetchMaxItem()` — максимальный ID публикации.

Каждая функция выполняет один запрос к одному эндпоинту. Общая функция `fetchJson<T>` проверяет `response.ok` и возвращает типизированный JSON.

## Типы

Интерфейсы `HNItem` и `HNUser` находятся в `src/types/hackerNews.ts`. В проекте не используются `any` и `@ts-ignore`.

## Структура

```text
src/
├── api/
│   └── hackerNews.ts
├── components/
│   └── ApiCard.tsx
├── types/
│   └── hackerNews.ts
├── App.tsx
├── main.tsx
└── styles.css
```

## Git: ветка и коммиты

Работайте в ветке `feature/hn-api`, созданной от актуальной `develop`.

Пример последовательности:

```bash
git switch develop
git pull
git switch -c feature/hn-api
git add .
git commit -m "feat(api): add Hacker News fetch functions"
git commit -am "feat(ui): display Hacker News API results"
git push -u origin feature/hn-api
```

Затем откройте Pull Request из `feature/hn-api` в `develop`.

Перед отправкой проверьте `git status`, `git diff`, `npm run build` и `npm run lint`.

## Примечание

Для демонстрации карточка Item загружает публикацию с ID `8863`, а карточка User — пользователя `pg`. Это примеры запросов; остальные две ленты и максимальный ID загружаются динамически.
