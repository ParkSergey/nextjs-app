'use client';

import { Spin } from 'antd';

export default function Loading() {
  return (
    <main className="page-shell">
      <section className="content">
        <div className="state-message">
          <Spin size="large" />
        </div>
      </section>
    </main>
  );
}
