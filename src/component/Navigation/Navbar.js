import React from 'react';
import { Bookmark, Close, LocalMovies, Search as SearchIcon } from '@mui/icons-material';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const Navbar = ({ savedCount = 0 }) => {
  const [query, setQuery] = React.useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = React.useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const scrimRef = React.useRef(null);
  const glassRef = React.useRef(null);
  const searchInputRef = React.useRef(null);
  const searchToggleRef = React.useRef(null);

  React.useEffect(() => {
    if (pathname !== '/') return undefined;

    const homePage = document.querySelector('.home-page');
    if (!homePage || !homePage.querySelector('.feature-hero, .hero-skeleton')) return undefined;

    const media = gsap.matchMedia();
    media.add(
      {
        reduceMotion: '(prefers-reduced-motion: reduce)',
        motion: '(prefers-reduced-motion: no-preference)',
      },
      context => {
        const duration = context.conditions.reduceMotion ? 0 : 0.35;
        const transition = gsap.timeline({ paused: true })
          .to(scrimRef.current, { opacity: 0, duration, ease: 'power2.out' }, 0)
          .to(glassRef.current, {
            opacity: 1,
            backdropFilter: 'blur(18px)',
            duration,
            ease: 'power2.out',
          }, 0);

        const trigger = ScrollTrigger.create({
          trigger: homePage,
          start: () => {
            const hero = homePage.querySelector('.feature-hero, .hero-skeleton');
            return `top+=${hero?.getBoundingClientRect().height || window.innerHeight} top`;
          },
          onEnter: () => transition.play(),
          onLeaveBack: () => transition.reverse(),
        });

        return () => {
          trigger.kill();
          transition.kill();
        };
      }
    );

    return () => media.revert();
  }, [pathname]);

  const submitSearch = event => {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      setMobileSearchOpen(false);
      navigate(`/search?query=${encodeURIComponent(trimmed)}`);
    }
  };

  const handleSearchPanelTransitionEnd = event => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return;
    if (mobileSearchOpen) {
      searchInputRef.current?.focus();
    } else {
      searchToggleRef.current?.focus();
    }
  };

  return (
    <header className={`site-header${pathname === '/' ? ' site-header--overlay' : ''}`}>
      {pathname === '/' && (
        <div className="site-header__backdrop" aria-hidden="true">
          <div ref={scrimRef} className="site-header__scrim" />
          <div ref={glassRef} className="site-header__glass" />
        </div>
      )}
      <div className="site-header__inner">
        <Link className="brand" to="/" aria-label="Entertainment Hub home">
          <span className="brand__mark"><LocalMovies aria-hidden="true" /></span>
          <span className="brand__name">ENTERTAINMENT<span>HUB</span></span>
        </Link>
        <nav className="primary-nav" aria-label="Main navigation">
          <NavLink to="/" end>Discover</NavLink>
          <NavLink to="/movies">Movies</NavLink>
          <NavLink to="/series">Series</NavLink>
        </nav>
        <form className={`header-search${mobileSearchOpen ? ' is-open' : ''}`} role="search" onSubmit={submitSearch}>
          <div
            className="header-search__panel"
            id="header-search-panel"
            onTransitionEnd={handleSearchPanelTransitionEnd}
          >
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search movies & series"
              aria-label="Search movies and series"
            />
            <button
              className="header-search__close"
              type="button"
              aria-label="Close search"
              onClick={() => setMobileSearchOpen(false)}
            >
              <Close aria-hidden="true" />
            </button>
            <button type="submit" aria-label="Search">
              <span className="header-search__button-label" aria-hidden="true">
                <span>Search</span>
                <span>Search</span>
              </span>
            </button>
          </div>
          <button
            ref={searchToggleRef}
            className="header-search__toggle"
            type="button"
            aria-label={mobileSearchOpen ? 'Close search' : 'Open search'}
            aria-expanded={mobileSearchOpen}
            aria-controls="header-search-panel"
            onClick={() => setMobileSearchOpen(open => !open)}
          >
            <SearchIcon aria-hidden="true" />
          </button>
        </form>
        <Link
          className={`watchlist-link${mobileSearchOpen ? ' watchlist-link--search-open' : ''}`}
          to="/watchlist"
          aria-label={`My watchlist, ${savedCount} saved`}
        >
          <Bookmark aria-hidden="true" />
          <span>Watchlist</span>
          {savedCount > 0 && <span className="watchlist-count">{savedCount}</span>}
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
