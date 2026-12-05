import React from 'react';
import PosterCard from '../component/PosterCard';

const WatchlistPage = ({ items, onToggleWatchlist, savedIds }) => (
  <section className="collection-page">
    <header className="collection-page__header">
      <h1>My watchlist</h1>
      <p>Keep the movies and series you want to come back to.</p>
    </header>
    {items.length > 0 ? (
      <div className="poster-grid">
        {items.map(item => (
          <PosterCard
            key={`${item.media_type}-${item.id}`}
            item={item}
            isSaved={savedIds.has(`${item.media_type}-${item.id}`)}
            onToggleWatchlist={onToggleWatchlist}
          />
        ))}
      </div>
    ) : (
      <div className="page-state page-state--empty">
        <span className="empty-mark" aria-hidden="true">+</span>
        <h2>Your watchlist is ready</h2>
        <p>Save a movie or series from any poster to keep it here.</p>
      </div>
    )}
  </section>
);

export default WatchlistPage;
