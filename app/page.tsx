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
    `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en&page=1`,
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

  return format(parsedDate, 'd MMMM yyyy');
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

  return <h1>Components</h1>;
}
