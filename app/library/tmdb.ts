const API_URL = 'https://api.themoviedb.org/3';

export const IMAGE_URL = 'https://image.tmdb.org/t/p/w500';

export type Movie = {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  poster_path: string | null;
  vote_average: number;
};

type SearchResponse = {
  results: Movie[];
};

export async function searchMovies(query: string): Promise<Movie[]> {
  try {
    const response = await fetch(
      `${API_URL}/search/movie?query=${encodeURIComponent(query)}&language=en-US&page=1`,
      {
        headers: {
          Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
          accept: 'application/json',
        },
      },
    );

    if (!response.ok) {
      throw new Error(`Не удалось загрузить фильмы: ${response.status}`);
    }

    const data: SearchResponse = await response.json();
    return data.results;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }

    throw new Error('Не удалось загрузить фильмы');
  }
}
