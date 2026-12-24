'use client';
import { Card, Tag, Rate } from 'antd';
import { format } from 'date-fns';
import { IMAGE_URL, type Movie } from '@/app/library/tmdb';
import { truncateText } from '@/app/library/truncate';
import Image from 'next/image';
import styles from './movieCard.module.css';

const Placeholder_Genres = ['Action', 'Drama'];

export default function MovieCard({ movie }: { movie: Movie }) {
  const date = movie.release_date
    ? format(new Date(movie.release_date), 'MMMM d, yyyy')
    : 'Release date unknown';

  return (
    <Card
      className={styles.card}
      cover={
        <div className={styles.poster}>
          {movie.poster_path && (
            <Image
              src={`${IMAGE_URL}${movie.poster_path}`}
              className={styles.image}
              alt={movie.title}
              fill
              sizes="183px"
            />
          )}
        </div>
      }
    >
      <div className={styles.info}>
        <h2>{movie.title}</h2>
        <time>{date}</time>
        <div className={styles.genres}>
          {Placeholder_Genres.map((genre) => (
            <Tag key={genre}>{genre}</Tag>
          ))}
        </div>
        <p>{truncateText(movie.overview, 200)}</p>
      </div>
      <div className={styles.rate}>
        <Rate size="small" allowHalf count={10} defaultValue={2.5} />
      </div>
    </Card>
  );
}
