'use client';

import { Alert, Button } from 'antd';

export default function Error({
  error,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="content">
      <Alert
        type="error"
        showIcon
        message="Не удалось загрузить фильмы"
        description={error.message || 'Произошла ошибка при получении данных.'}
      />
    </main>
  );
}
