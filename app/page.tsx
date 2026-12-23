import MovieCard from './components/movieCard';
import { searchMovies } from './library/tmdb';
import styles from './components/movieCard.module.css';

export default async function Home() {
  const movies = await searchMovies('return');

  return (
    <main className="content">
      <div className={styles.grid}>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </main>
  );
}
