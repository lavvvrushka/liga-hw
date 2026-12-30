import type { ReactNode } from 'react';

interface ApiCardProps {
  number: string;
  title: string;
  endpoint: string;
  loading: boolean;
  error: string | null;
  children: ReactNode;
}

export default function ApiCard({
  number,
  title,
  endpoint,
  loading,
  error,
  children,
}: ApiCardProps) {
  return (
    <article className="api-card">
      <div className="card-heading">
        <span className="card-number">{number}</span>
        <div>
          <h2>{title}</h2>
          <code>{endpoint}</code>
        </div>
      </div>

      <div className="card-content" aria-live="polite">
        {loading ? (
          <p className="status">Загружаем данные…</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : (
          children
        )}
      </div>
    </article>
  );
}