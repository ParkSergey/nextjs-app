export default function Loading() {
  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="logo">
          <span className="logo-mark" aria-hidden="true">
            ST
          </span>
          <span>Start</span>
        </div>
      </header>
      <section className="content">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Каталог</p>
            <h1>Фильмы</h1>
          </div>
        </div>
        <div className="state-message">Загрузка фильмов...</div>
      </section>
    </main>
  );
}
