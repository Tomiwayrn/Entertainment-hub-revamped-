import React from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from '@mui/icons-material';
import PosterCard from '../component/PosterCard';
import { categoryDefinitions, fetchTmdb } from '../services/tmdb';

const CategoryPage = ({ onToggleWatchlist, savedIds }) => {
  const { slug } = useParams();
  const category = categoryDefinitions[slug];
  const [page, setPage] = React.useState(1);
  const [results, setResults] = React.useState([]);
  const [totalPages, setTotalPages] = React.useState(1);
  const [status, setStatus] = React.useState('loading');
  const [error, setError] = React.useState('');
  const [retry, setRetry] = React.useState(0);

  React.useEffect(() => {
    if (!category) return;
    let active = true;
    setStatus('loading');
    setError('');
    fetchTmdb(category.path, { page })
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
  }, [category, page, retry]);

  React.useEffect(() => {
    setPage(1);
  }, [slug]);

  if (!category) {
    return (
      <section className="page-state">
        <h1>That collection isn’t here</h1>
        <p>Choose a category from the home page to keep exploring.</p>
      </section>
    );
  }

  return (
    <section className="collection-page">
      <header className="collection-page__header">
        <h1>{category.title}</h1>
        <p>Find your next favorite from the Entertainment Hub catalog.</p>
      </header>
      {status === 'loading' && (
        <div className="poster-grid" aria-label="Loading titles">
          {Array.from({ length: 12 }, (_, index) => <div className="poster-skeleton" key={index} />)}
        </div>
      )}
      {status === 'error' && (
        <div className="page-state page-state--error" role="alert">
          <h2>We couldn’t load this collection</h2>
          <p>{error}</p>
          <button className="button button--secondary" onClick={() => setRetry(current => current + 1)} type="button">Try again</button>
        </div>
      )}
      {status === 'success' && results.length === 0 && (
        <div className="page-state"><h2>No titles found</h2><p>Try this collection again later.</p></div>
      )}
      {status === 'success' && results.length > 0 && (
        <>
          <div className="poster-grid">
            {results.map(item => (
              <PosterCard
                key={`${item.media_type || category.type}-${item.id}`}
                item={item}
                fallbackType={category.type === 'multi' ? 'movie' : category.type}
                isSaved={savedIds.has(`${item.media_type || category.type}-${item.id}`)}
                onToggleWatchlist={onToggleWatchlist}
              />
            ))}
          </div>
          <nav className="pagination" aria-label="Collection pages">
            <button
              className="button button--secondary"
              type="button"
              disabled={page <= 1}
              onClick={() => { setPage(current => Math.max(1, current - 1)); window.scrollTo(0, 0); }}
            >
              <ArrowLeft /> Previous
            </button>
            <span>Page {page} of {totalPages}</span>
            <button
              className="button button--secondary"
              type="button"
              disabled={page >= totalPages}
              onClick={() => { setPage(current => Math.min(totalPages, current + 1)); window.scrollTo(0, 0); }}
            >
              Next <ArrowRight />
            </button>
          </nav>
        </>
      )}
    </section>
  );
};

export default CategoryPage;
