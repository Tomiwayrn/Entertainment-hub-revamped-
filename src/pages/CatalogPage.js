import React from 'react';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import { fetchTmdb } from '../services/tmdb';
import PosterCard from '../component/PosterCard';

const SCRUBBER_THUMB_WIDTH = 24;

const CatalogPage = ({ type, title, onToggleWatchlist, savedIds }) => {
  const [genres, setGenres] = React.useState([]);
  const [selectedGenre, setSelectedGenre] = React.useState('');
  const [results, setResults] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);
  const [status, setStatus] = React.useState('loading');
  const [error, setError] = React.useState('');
  const [retry, setRetry] = React.useState(0);
  const [scrubber, setScrubber] = React.useState({ canScroll: false, progress: 0, thumbTravel: 0 });
  const [isScrubbing, setIsScrubbing] = React.useState(false);
  const genreFilterRef = React.useRef(null);
  const scrubberTrackRef = React.useRef(null);
  const scrubberThumbRef = React.useRef(null);
  const scrubberPointerRef = React.useRef(null);

  React.useLayoutEffect(() => {
    const rail = genreFilterRef.current;
    const track = scrubberTrackRef.current;
    if (!rail || !track) return undefined;

    let frame = 0;
    const updateScrubber = () => {
      frame = 0;
      const maxScroll = Math.max(rail.scrollWidth - rail.clientWidth, 0);
      const progress = maxScroll > 0 ? Math.min(Math.max(rail.scrollLeft / maxScroll, 0), 1) : 0;
      const next = {
        canScroll: maxScroll > 1,
        progress,
        thumbTravel: Math.max(track.clientWidth - SCRUBBER_THUMB_WIDTH, 0),
      };
      setScrubber(current => (
        current.canScroll === next.canScroll
        && Math.abs(current.progress - next.progress) < 0.001
        && current.thumbTravel === next.thumbTravel
          ? current
          : next
      ));
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrubber);
    };

    rail.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    const resizeObserver = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(scheduleUpdate);
    if (resizeObserver) {
      resizeObserver.observe(rail);
      resizeObserver.observe(track);
    }
    updateScrubber();

    return () => {
      rail.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (resizeObserver) resizeObserver.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [genres, scrubber.canScroll]);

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

  const getGenreScrollBehavior = behavior => (
    behavior === 'smooth'
    && window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : behavior
  );

  const scrollGenreRail = direction => {
    const rail = genreFilterRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: direction * Math.max(rail.clientWidth * 0.7, 100),
      behavior: getGenreScrollBehavior('smooth'),
    });
  };

  const scrollGenreProgress = (progress, behavior = 'smooth') => {
    const rail = genreFilterRef.current;
    if (!rail) return;
    const maxScroll = Math.max(rail.scrollWidth - rail.clientWidth, 0);
    rail.scrollTo({
      left: maxScroll * Math.min(Math.max(progress, 0), 1),
      behavior: getGenreScrollBehavior(behavior),
    });
  };

  const scrollGenrePointer = (clientX, offset, behavior) => {
    const rail = genreFilterRef.current;
    const track = scrubberTrackRef.current;
    if (!rail || !track) return;
    const thumbTravel = Math.max(track.clientWidth - SCRUBBER_THUMB_WIDTH, 0);
    const thumbLeft = Math.min(Math.max(
      clientX - track.getBoundingClientRect().left - offset,
      0,
    ), thumbTravel);
    scrollGenreProgress(thumbTravel > 0 ? thumbLeft / thumbTravel : 0, behavior);
  };

  const startGenreScrub = event => {
    if (event.button !== 0) return;
    const track = event.currentTarget;
    const thumb = scrubberThumbRef.current;
    const thumbRect = thumb.getBoundingClientRect();
    const isThumbTarget = event.clientX >= thumbRect.left && event.clientX <= thumbRect.right;
    const offset = isThumbTarget ? event.clientX - thumbRect.left : SCRUBBER_THUMB_WIDTH / 2;

    event.preventDefault();
    if (typeof track.setPointerCapture === 'function') track.setPointerCapture(event.pointerId);
    scrubberPointerRef.current = { pointerId: event.pointerId, startX: event.clientX, offset, isDragging: isThumbTarget };
    setIsScrubbing(true);
    if (!isThumbTarget) scrollGenrePointer(event.clientX, offset, 'smooth');
  };

  const moveGenreScrub = event => {
    const pointer = scrubberPointerRef.current;
    if (!pointer || pointer.pointerId !== event.pointerId) return;
    if (!pointer.isDragging && Math.abs(event.clientX - pointer.startX) < 3) return;
    pointer.isDragging = true;
    scrollGenrePointer(event.clientX, pointer.offset, 'auto');
  };

  const finishGenreScrub = event => {
    const pointer = scrubberPointerRef.current;
    if (!pointer || pointer.pointerId !== event.pointerId) return;
    scrubberPointerRef.current = null;
    setIsScrubbing(false);
    if (
      typeof event.currentTarget.hasPointerCapture === 'function'
      && event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleScrubberKeyDown = event => {
    const rail = genreFilterRef.current;
    if (!rail) return;
    const maxScroll = Math.max(rail.scrollWidth - rail.clientWidth, 0);
    if (!maxScroll) return;

    const step = Math.min(0.15, 72 / maxScroll);
    let nextProgress;
    switch (event.key) {
      case 'ArrowLeft':
        nextProgress = scrubber.progress - step;
        break;
      case 'ArrowRight':
        nextProgress = scrubber.progress + step;
        break;
      case 'PageUp':
        nextProgress = scrubber.progress - 0.65;
        break;
      case 'PageDown':
        nextProgress = scrubber.progress + 0.65;
        break;
      case 'Home':
        nextProgress = 0;
        break;
      case 'End':
        nextProgress = 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    scrollGenreProgress(nextProgress);
  };

  return (
    <section className="collection-page">
      <header className="collection-page__header">
        <h1>{title}</h1>
        <p>Explore by genre, then open a title for details and trailers.</p>
      </header>
      <div
        className="genre-filter"
        id="genre-filter"
        ref={genreFilterRef}
        aria-label="Filter by genre"
      >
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
      <div className="genre-scrubber" hidden={!scrubber.canScroll}>
        <button
          className="genre-scrubber__nudge"
          type="button"
          aria-label="Scroll genres left"
          disabled={!scrubber.canScroll || scrubber.progress <= 0.001}
          onClick={() => scrollGenreRail(-1)}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <div
          className={`genre-scrubber__track${isScrubbing ? ' is-dragging' : ''}`}
          ref={scrubberTrackRef}
          role="scrollbar"
          aria-label="Genre list position"
          aria-controls="genre-filter"
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(scrubber.progress * 100)}
          aria-valuetext={`${Math.round(scrubber.progress * 100)}% through genres`}
          tabIndex={scrubber.canScroll ? 0 : -1}
          onKeyDown={handleScrubberKeyDown}
          onPointerDown={startGenreScrub}
          onPointerMove={moveGenreScrub}
          onPointerUp={finishGenreScrub}
          onPointerCancel={finishGenreScrub}
          onLostPointerCapture={finishGenreScrub}
        >
          <span
            className="genre-scrubber__thumb"
            ref={scrubberThumbRef}
            style={{ left: `${scrubber.progress * scrubber.thumbTravel}px` }}
          />
        </div>
        <button
          className="genre-scrubber__nudge"
          type="button"
          aria-label="Scroll genres right"
          disabled={!scrubber.canScroll || scrubber.progress >= 0.999}
          onClick={() => scrollGenreRail(1)}
        >
          <ChevronRight aria-hidden="true" />
        </button>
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
