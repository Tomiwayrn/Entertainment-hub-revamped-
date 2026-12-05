import React from 'react';
import { Alert, Chip, Rating } from '@mui/material';
import { PlayArrow } from '@mui/icons-material';
import Credits from './Credits';
import { backdropUrl, mediaTitle, posterUrl, releaseYear } from '../../services/tmdb';

const Item = ({ content, video }) => {
  const title = mediaTitle(content);
  const image = backdropUrl(content.backdrop_path) || posterUrl(content.poster_path);
  const trailerUrl = video ? `https://www.youtube.com/watch?v=${video}` : '';

  return (
    <article className="detail-content">
      {image && (
        <div className="detail-content__backdrop">
          <img src={image} alt="" />
        </div>
      )}
      <div className="detail-content__body">
        <h2>{title}</h2>
        <div className="detail-content__facts">
          {releaseYear(content) && <span>{releaseYear(content)}</span>}
          {content.runtime && <span>{Math.floor(content.runtime / 60)}h {content.runtime % 60}m</span>}
          {content.number_of_seasons && <span>{content.number_of_seasons} seasons</span>}
        </div>
        {content.vote_average > 0 && (
          <div className="detail-content__rating">
            <Rating value={content.vote_average / 2} precision={0.1} readOnly size="small" />
            <span>{Number(content.vote_average).toFixed(1)} / 10</span>
          </div>
        )}
        {content.genres?.length > 0 && (
          <div className="detail-content__genres">
            {content.genres.map(genre => <Chip key={genre.id} label={genre.name} size="small" />)}
          </div>
        )}
        <p className="detail-content__overview">
          {content.overview || 'A description is not available for this title yet.'}
        </p>
        {trailerUrl ? (
          <a className="button button--primary detail-content__trailer" href={trailerUrl} target="_blank" rel="noreferrer">
            <PlayArrow aria-hidden="true" /> Watch trailer
          </a>
        ) : (
          <Alert severity="info" className="detail-content__no-trailer">
            A trailer isn’t available for this title yet.
          </Alert>
        )}
        <section className="detail-content__cast">
          <h3>Cast</h3>
          <Credits id={content.id} type={content.media_type || (content.first_air_date ? 'tv' : 'movie')} />
        </section>
      </div>
    </article>
  );
};

export default Item;
