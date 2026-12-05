import React from 'react';
import { Bookmark, BookmarkAdded, PlayArrow, InfoOutlined, ChevronLeft, ChevronRight } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import InfoModal from './modal/InfoModal';
import { backdropUrl, mediaTitle, mediaType, releaseYear } from '../services/tmdb';

const FeatureHero = ({ items = [], onToggleWatchlist, savedIds = new Set() }) => {
  const [detailsOpen, setDetailsOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const slides = items.filter(item => item.backdrop_path).slice(0, 5);
  const item = slides[activeIndex] || items[0];

  React.useEffect(() => {
    if (slides.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % slides.length);
    }, 8500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  if (!item) return null;

  const title = mediaTitle(item);
  const type = mediaType(item);
  const backdrop = backdropUrl(item.backdrop_path);
  const rating = Number(item.vote_average);
  const isSaved = savedIds.has(`${item.media_type || 'movie'}-${item.id}`);
  const moveSlide = direction => setActiveIndex(index => (index + direction + slides.length) % slides.length);

  return (
    <>
      <section
        className="feature-hero"
        aria-label={`Featured title: ${title}`}
        style={backdrop ? { '--hero-image': `url("${backdrop}")` } : undefined}
      >
        <div className="feature-hero__content">
          <h1>{title}</h1>
          <div className="feature-hero__facts">
            {releaseYear(item) && <span>{releaseYear(item)}</span>}
            {Number.isFinite(rating) && rating > 0 && (
              <span className="feature-hero__rating">★ {rating.toFixed(1)}</span>
            )}
            <span>{type === 'tv' ? 'Series' : 'Movie'}</span>
          </div>
          {item.overview && <p>{item.overview}</p>}
          <div className="feature-hero__actions">
            <button className="button button--primary" type="button" onClick={() => setDetailsOpen(true)}>
              <PlayArrow aria-hidden="true" />
              Play trailer
            </button>
            <button className="button button--secondary" type="button" onClick={() => setDetailsOpen(true)}>
              <InfoOutlined aria-hidden="true" />
              More info
            </button>
            <IconButton
              className="feature-hero__save"
              type="button"
              aria-label={`${isSaved ? 'Remove' : 'Add'} ${title} ${isSaved ? 'from' : 'to'} watchlist`}
              aria-pressed={isSaved}
              onClick={() => onToggleWatchlist?.(item, type)}
            >
              {isSaved ? <BookmarkAdded /> : <Bookmark />}
            </IconButton>
          </div>
        </div>
        {slides.length > 1 && (
          <div className="feature-hero__pagination" aria-label="Featured titles">
            <button type="button" onClick={() => moveSlide(-1)} aria-label="Previous featured title">
              <ChevronLeft />
            </button>
            {slides.map((slide, index) => (
              <button
                type="button"
                key={slide.id}
                className={index === activeIndex ? 'is-active' : ''}
                aria-label={`Show featured title ${index + 1}: ${mediaTitle(slide)}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => setActiveIndex(index)}
              />
            ))}
            <button type="button" onClick={() => moveSlide(1)} aria-label="Next featured title">
              <ChevronRight />
            </button>
          </div>
        )}
      </section>
      {detailsOpen && (
        <InfoModal type={type} id={item.id} open={detailsOpen} setOpen={setDetailsOpen} />
      )}
    </>
  );
};

export default FeatureHero;
