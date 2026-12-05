import React from 'react';
import { Bookmark, BookmarkAdded, PlayCircle, Info, Star } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import InfoModal from './modal/InfoModal';
import { mediaTitle, mediaType, posterUrl, releaseYear } from '../services/tmdb';

const PosterCard = ({ item, onToggleWatchlist, isSaved = false, fallbackType = 'movie' }) => {
  const [detailsOpen, setDetailsOpen] = React.useState(false);
  const type = mediaType(item, fallbackType);
  const title = mediaTitle(item);
  const poster = posterUrl(item.poster_path);
  const rating = Number(item.vote_average);
  const year = releaseYear(item);
  const overview = item.overview || 'Open the title to explore its details, cast and available trailer.';

  return (
    <>
      <article className="poster-card">
        <div className="poster-card__art">
          {poster ? (
            <img src={poster} alt={`${title} poster`} loading="lazy" />
          ) : (
            <div className="poster-card__placeholder" aria-label="Poster unavailable">
              <span>{title.charAt(0)}</span>
            </div>
          )}
          <div className="poster-card__actions">
            <button
              className="poster-card__play"
              type="button"
              onClick={() => setDetailsOpen(true)}
              aria-label={`Play trailer for ${title}`}
            >
              <PlayCircle aria-hidden="true" />
              <span>Trailer</span>
            </button>
            <IconButton
              className="poster-card__save"
              type="button"
              aria-label={`${isSaved ? 'Remove' : 'Add'} ${title} ${isSaved ? 'from' : 'to'} watchlist`}
              aria-pressed={isSaved}
              onClick={() => onToggleWatchlist?.(item, type)}
            >
              {isSaved ? <BookmarkAdded /> : <Bookmark />}
            </IconButton>
            <IconButton
              className="poster-card__info"
              type="button"
              aria-label={`More information about ${title}`}
              onClick={() => setDetailsOpen(true)}
            >
              <Info />
            </IconButton>
          </div>
          <div className="poster-card__quick-info" aria-hidden="true">
            <h3>{title}</h3>
            <div className="poster-card__details">
              {year && <span className="poster-card__badge">{year}</span>}
              {Number.isFinite(rating) && rating > 0 && (
                <span className="poster-card__badge poster-card__rating">
                  <Star aria-hidden="true" /> {rating.toFixed(1)}
                </span>
              )}
            </div>
            <p>{overview}</p>
          </div>
        </div>
        <div className="poster-card__meta">
          <h3 title={title}>{title}</h3>
          <div className="poster-card__details">
            {year && <span className="poster-card__badge">{year}</span>}
            {Number.isFinite(rating) && rating > 0 && (
              <span className="poster-card__badge poster-card__rating">
                <Star aria-hidden="true" /> {rating.toFixed(1)}
              </span>
            )}
          </div>
        </div>
      </article>
      {detailsOpen && (
        <InfoModal
          type={type}
          id={item.id}
          open={detailsOpen}
          setOpen={setDetailsOpen}
        />
      )}
    </>
  );
};

export default PosterCard;
