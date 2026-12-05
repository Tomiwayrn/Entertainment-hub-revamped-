import React from 'react';
import { fetchTmdb } from '../services/tmdb';
import PosterCard from '../component/PosterCard';

const CatalogPage = ({ type, title, onToggleWatchlist, savedIds }) => {
  const [genres, setGenres] = React.useState([]);
  const [selectedGenre, setSelectedGenre] = React.useState('');
  const [results, setResults] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);
  const [status, setStatus] = React.useState('loading');
  const [error, setError] = React.useState('');
  const [retry, setRetry] = React.useState(0);

  React.useEffect(() => {
    let active = true;
    fetchTmdb(`/genre/${type}/list`)
      .then(data => {
        if (active) setGenres(data.genres || []);
      })
      .catch(fetchError => {
        if (active) console.error('Unable to load genres.', fetchError);
      });
    return () => { active = false; };
  }, [type]);

  React.useEffect(() => {
    let active = true;
    setStatus('loading');
    setError('');
    fetchTmdb(`/discover/${type}`, {
      page,
      sort_by: 'popularity.desc',
      include_adult: false,
      with_genres: selectedGenre,
    })
      .then(data => {
        if (!active) return;
        setResults(data.results || []);
        setTotalPages(Math.min(data.total_pages || 1, 500));
        setStatus('success');
      })
      .catch(fetchError => {
        if (!active) return;
        setError(fetchError.message);
        setStatus('error');
      });
    return () => { active = false; };
  }, [type, selectedGenre, page, retry]);

  const selectGenre = id => {
    setSelectedGenre(current => current === id ? '' : id);
    setPage(1);
  };

  return (
    <section className="collection-page">
      <header className="collection-page__header">
        <h1>{title}</h1>
        <p>Explore by genre, then open a title for details and trailers.</p>
      </header>
      <div className="genre-filter" aria-label="Filter by genre">
        <button
          type="button"
          className={`genre-chip ${selectedGenre === '' ? 'is-selected' : ''}`}
          aria-pressed={selectedGenre === ''}
          onClick={() => selectGenre('')}
        >
          All genres
        </button>
        {genres.map(genre => (
          <button
            type="button"
            className={`genre-chip ${String(selectedGenre) === String(genre.id) ? 'is-selected' : ''}`}
            aria-pressed={String(selectedGenre) === String(genre.id)}
            key={genre.id}
            onClick={() => selectGenre(genre.id)}
          >
            {genre.name}
          </button>
        ))}
      </div>
      {status === 'loading' && (
        <div className="poster-grid" aria-label={`Loading ${title.toLowerCase()}`}>
          {Array.from({ length: 12 }, (_, index) => <div className="poster-skeleton" key={index} />)}
        </div>
      )}
      {status === 'error' && (
        <div className="page-state page-state--error" role="alert">
          <h2>We couldn’t load {title.toLowerCase()}</h2>
          <p>{error}</p>
          <button className="button button--secondary" type="button" onClick={() => setRetry(current => current + 1)}>
            Try again
          </button>
        </div>
      )}
      {status === 'success' && results.length > 0 && (
        <>
          <div className="poster-grid">
            {results.map(item => (
              <PosterCard
                key={`${type}-${item.id}`}
                item={item}
                fallbackType={type}
                isSaved={savedIds.has(`${type}-${item.id}`)}
                onToggleWatchlist={onToggleWatchlist}
              />
            ))}
          </div>
          <nav className="pagination" aria-label={`${title} pages`}>
            <button
              className="button button--secondary"
              type="button"
              disabled={page <= 1}
              onClick={() => { setPage(current => Math.max(1, current - 1)); window.scrollTo(0, 0); }}
            >
              Previous
            </button>
            <span>Page {page} of {totalPages}</span>
            <button
              className="button button--secondary"
              type="button"
              disabled={page >= totalPages}
              onClick={() => { setPage(current => Math.min(totalPages, current + 1)); window.scrollTo(0, 0); }}
            >
              Next
            </button>
          </nav>
        </>
      )}
      {status === 'success' && results.length === 0 && (
        <div className="page-state"><h2>No titles in this genre yet</h2><p>Choose another genre to keep browsing.</p></div>
      )}
    </section>
  );
};

export default CatalogPage;
