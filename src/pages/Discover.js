import React from 'react';
import CategoryRail from '../component/CategoryRail';
import FeatureHero from '../component/FeatureHero';
import { fetchTmdb } from '../services/tmdb';

const HOME_ROWS = [
  { id: 'trending', title: 'Trending this week', path: '/trending/all/week', type: 'multi' },
  { id: 'popular', title: 'Popular movies', path: '/movie/popular', type: 'movie' },
  { id: 'series', title: 'Popular series', path: '/tv/popular', type: 'tv' },
  { id: 'top-rated', title: 'Top rated', path: '/movie/top_rated', type: 'movie' },
  { id: 'upcoming', title: 'Coming soon', path: '/movie/upcoming', type: 'movie' },
];

const Discover = ({ onToggleWatchlist, savedIds }) => {
  const [rows, setRows] = React.useState({});
  const [status, setStatus] = React.useState('loading');
  const [error, setError] = React.useState('');
  const [retry, setRetry] = React.useState(0);

  React.useEffect(() => {
    let active = true;
    setStatus('loading');
    setError('');

    Promise.all(HOME_ROWS.map(async row => {
      const data = await fetchTmdb(row.path, { page: 1 });
      return [row.id, data.results || []];
    }))
      .then(entries => {
        if (!active) return;
        setRows(Object.fromEntries(entries));
        setStatus('success');
      })
      .catch(fetchError => {
        if (!active) return;
        setError(fetchError.message);
        setStatus('error');
      });

    return () => { active = false; };
  }, [retry]);

  const availableRows = HOME_ROWS.filter(row => (rows[row.id] || []).length > 0);

  return (
    <div className="home-page">
      {status === 'loading' && (
        <div className="home-skeleton" aria-label="Loading featured titles and collections">
          <div className="hero-skeleton" />
          {[0, 1, 2].map(row => (
            <div className="skeleton-row" key={row}>
              <div className="skeleton-row__title" />
              <div className="skeleton-row__posters">
                {[0, 1, 2, 3, 4].map(item => <div className="poster-skeleton" key={item} />)}
              </div>
            </div>
          ))}
        </div>
      )}
      {status === 'error' && (
        <section className="page-state page-state--error" role="alert">
          <h1>We couldn’t load the catalog</h1>
          <p>{error}</p>
          <button className="button button--primary" type="button" onClick={() => setRetry(value => value + 1)}>
            Try again
          </button>
        </section>
      )}
      {status === 'success' && (
        <>
          {rows.trending?.length > 0 && (
            <FeatureHero
              items={rows.trending}
              onToggleWatchlist={onToggleWatchlist}
              savedIds={savedIds}
            />
          )}
          <div className="home-rails">
            {availableRows.map(row => (
              <CategoryRail
                key={row.id}
                id={row.id}
                title={row.title}
                items={rows[row.id]}
                fallbackType={row.type === 'multi' ? 'movie' : row.type}
                onToggleWatchlist={onToggleWatchlist}
                savedIds={savedIds}
              />
            ))}
            {availableRows.length === 0 && (
              <div className="page-state">
                <h2>The catalog is quiet right now</h2>
                <p>Try again in a moment to see what’s trending.</p>
                <button className="button button--secondary" type="button" onClick={() => setRetry(value => value + 1)}>
                  Refresh catalog
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Discover;
