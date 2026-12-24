import { Spin } from 'antd';
import { connection } from 'next/server';
import { Suspense } from 'react';
import MovieCard from './components/card/movieCard';
import { searchMovies } from './library/tmdb';
import styles from './page/page.module.css';

async function MovieGrid() {
  await connection();
  const movies = await searchMovies('return');

  return (
    <div className={styles.grid}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="content">
      <Suspense
        fallback={
          <div className={styles.loading}>
            <Spin size="large" />
          </div>
        }
      >
        <MovieGrid />
      </Suspense>
    </main>
  );
}
