import React from 'react';
import { useSearchParams } from 'react-router-dom';
import PosterCard from './PosterCard';
import { fetchTmdb } from '../services/tmdb';

const Search = ({ onToggleWatchlist, savedIds }) => {
  const [params] = useSearchParams();
  const query = params.get('query')?.trim() || '';
  const [results, setResults] = React.useState([]);
  const [status, setStatus] = React.useState(query ? 'loading' : 'idle');
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    let active = true;
    if (!query) {
      setResults([]);
      setStatus('idle');
      setError('');
      return () => { active = false; };
    }

    setStatus('loading');
    setError('');
    fetchTmdb('/search/multi', { query, include_adult: false, page: 1 })
      .then(data => {
        if (!active) return;
        setResults((data.results || []).filter(item => item.media_type === 'movie' || item.media_type === 'tv'));
        setStatus('success');
      })
      .catch(fetchError => {
        if (!active) return;
        setError(fetchError.message);
        setStatus('error');
      });

    return () => { active = false; };
  }, [query]);

  return (
    <section className="collection-page search-page">
      <header className="collection-page__header">
        <h1>{query ? `Results for “${query}”` : 'Search the catalog'}</h1>
        <p>Search across movies and series in one place.</p>
      </header>
      {status === 'idle' && (
        <div className="page-state page-state--empty">
          <h2>Start with a title, actor, or keyword</h2>
          <p>Use the search field above to explore the catalog.</p>
        </div>
      )}
      {status === 'loading' && (
        <div className="poster-grid" aria-label="Loading search results">
          {Array.from({ length: 10 }, (_, index) => <div className="poster-skeleton" key={index} />)}
        </div>
      )}
      {status === 'error' && (
        <div className="page-state page-state--error" role="alert">
          <h2>Search couldn’t be completed</h2>
          <p>{error}</p>
        </div>
      )}
      {status === 'success' && results.length > 0 && (
        <div className="poster-grid">
          {results.map(item => (
            <PosterCard
              key={`${item.media_type}-${item.id}`}
              item={item}
              isSaved={savedIds.has(`${item.media_type}-${item.id}`)}
              onToggleWatchlist={onToggleWatchlist}
            />
          ))}
        </div>
      )}
      {status === 'success' && results.length === 0 && (
        <div className="page-state page-state--empty">
          <h2>No matches for “{query}”</h2>
          <p>Try a different title or search term.</p>
        </div>
      )}
    </section>
  );
};

export default Search;
