import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
};

type SearchResponse = {
  results: Movie[];
};

function truncateDescription(description: string, maxLength = 150) {
  if (description.length <= maxLength) return description;

  const shortened = description.slice(0, maxLength);
  const lastSpace = shortened.lastIndexOf(' ');

  return `${shortened.slice(0, lastSpace > 0 ? lastSpace : maxLength).trim()}...`;
}

async function getMovies(): Promise<Movie[]> {
  const apiKey = process.env.TMDB_API_KEY;

  if (!apiKey) return [];

  const response = await fetch(
    `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&language=en-RU&query=return&include_adult=false`,
    { next: { revalidate: 3600 } },
  );

  if (!response.ok) {
    throw new Error(`MovieDB API request failed: ${response.status}`);
  }

  const data = (await response.json()) as SearchResponse;
  return data.results;
}

function formatReleaseDate(date: string) {
  if (!date) return 'Дата не указана';

  const parsedDate = new Date(`${date}T12:00:00`);
  if (Number.isNaN(parsedDate.getTime())) return 'Дата не указана';

  return format(parsedDate, 'd MMMM yyyy', { locale: ru });
}

export default async function Home() {
  let movies: Movie[] = [];
  let error = '';

  try {
    movies = await getMovies();
  } catch (requestError) {
    error =
      requestError instanceof Error
        ? requestError.message
        : 'Не удалось загрузить фильмы';
  }

  return (
    <main className="page-shell">
      <header className="site-header">
        <Link className="logo" href="/" aria-label="На главную">
          <span className="logo-mark" aria-hidden="true">
            ST
          </span>
          <span>Start</span>
        </Link>
        <nav className="header-nav" aria-label="Основная навигация">
          <Link className="active" href="/">
            Фильмы
          </Link>
          <a href="#favorites">Избранное</a>
        </nav>
      </header>

      <section className="content">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Каталог</p>
            <h1>Фильмы</h1>
          </div>
          <span className="movie-count">{movies.length} результатов</span>
        </div>

        {error ? (
          <div className="state-message state-error" role="alert">
            <strong>Не удалось загрузить фильмы</strong>
            <span>{error}</span>
          </div>
        ) : !movies.length ? (
          <div className="state-message">
            <strong>Нет результатов</strong>
            <span>
              Добавьте TMDB_API_KEY в .env.local и перезапустите сайт.
            </span>
          </div>
        ) : (
          <div className="movie-grid">
            {movies.map((movie) => (
              <article className="movie-card" key={movie.id}>
                <div className="poster-wrap">
                  {movie.poster_path ? (
                    <Image
                      className="poster"
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      alt={movie.title}
                      fill
                      sizes="(max-width: 640px) 120px, 180px"
                    />
                  ) : (
                    <div
                      className="poster-placeholder"
                      aria-label="Постер отсутствует"
                    >
                      Нет постера
                    </div>
                  )}
                </div>

                <div className="movie-info">
                  <h2>{movie.title}</h2>
                  <div className="genres" aria-label="Жанры">
                    <span>Drama</span>
                    <span>Adventure</span>
                  </div>
                  <p className="description">
                    {truncateDescription(
                      movie.overview ||
                        'Описание для этого фильма отсутствует.',
                    )}
                  </p>
                  <time dateTime={movie.release_date}>
                    {formatReleaseDate(movie.release_date)}
                  </time>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
