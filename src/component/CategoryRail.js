import React from 'react';
import { ArrowForward, ChevronLeft, ChevronRight } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import PosterCard from './PosterCard';

const CategoryRail = ({ id, title, items, onToggleWatchlist, savedIds, fallbackType }) => {
  const railRef = React.useRef(null);

  const scrollRail = direction => {
    if (railRef.current) {
      railRef.current.scrollBy({ left: direction * railRef.current.clientWidth * 0.8, behavior: 'smooth' });
    }
  };

  return (
    <section className="catalog-section" aria-labelledby={`${id}-heading`}>
      <div className="catalog-section__heading">
        <h2 id={`${id}-heading`}>{title}</h2>
        <div className="catalog-section__controls">
          <button type="button" className="rail-control" onClick={() => scrollRail(-1)} aria-label={`Scroll ${title} left`}>
            <ChevronLeft />
          </button>
          <button type="button" className="rail-control" onClick={() => scrollRail(1)} aria-label={`Scroll ${title} right`}>
            <ChevronRight />
          </button>
          <Link className="see-all-link" to={`/category/${id}`}>
            See all <ArrowForward />
          </Link>
        </div>
      </div>
      <div
        className="poster-rail"
        ref={railRef}
        tabIndex={0}
        aria-label={`${title} titles`}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') scrollRail(1);
          if (event.key === 'ArrowLeft') scrollRail(-1);
        }}
      >
        {items.map(item => (
          <PosterCard
            key={`${item.media_type || fallbackType}-${item.id}`}
            item={item}
            fallbackType={fallbackType}
            isSaved={savedIds.has(`${item.media_type || fallbackType}-${item.id}`)}
            onToggleWatchlist={onToggleWatchlist}
          />
        ))}
      </div>
    </section>
  );
};

export default CategoryRail;
