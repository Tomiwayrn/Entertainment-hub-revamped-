import React from 'react';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Navbar from './component/Navigation/Navbar';
import Discover from './pages/Discover';
import Movie from './pages/Movie';
import Series from './pages/Series';
import Search from './component/Search';
import CategoryPage from './pages/CategoryPage';
import WatchlistPage from './pages/WatchlistPage';
import './index.css';

const WATCHLIST_KEY = 'entertainment-hub-watchlist';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#e9ab4e', contrastText: '#171512' },
    background: { default: '#101114', paper: '#191a1f' },
    text: { primary: '#f4f3f0', secondary: '#a8a9ae' },
  },
  typography: {
    fontFamily: '"DM Sans", "Segoe UI", sans-serif',
    button: { textTransform: 'none', fontWeight: 600 },
  },
});

const AppContent = () => {
  const [watchlist, setWatchlist] = React.useState(() => {
    try {
      const saved = window.localStorage.getItem(WATCHLIST_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error('Unable to read the saved watchlist.', error);
      return [];
    }
  });

  const savedIds = React.useMemo(
    () => new Set(watchlist.map(item => `${item.media_type}-${item.id}`)),
    [watchlist]
  );

  React.useEffect(() => {
    try {
      window.localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
    } catch (error) {
      console.error('Unable to save the watchlist in this browser.', error);
    }
  }, [watchlist]);

  const toggleWatchlist = (item, type) => {
    const mediaType = type === 'series' ? 'tv' : (item.media_type || type || 'movie');
    const key = `${mediaType}-${item.id}`;
    setWatchlist(current => {
      const updated = current.some(saved => `${saved.media_type}-${saved.id}` === key)
        ? current.filter(saved => `${saved.media_type}-${saved.id}` !== key)
        : [...current, { ...item, media_type: mediaType }];
      return updated;
    });
  };

  const watchlistProps = { onToggleWatchlist: toggleWatchlist, savedIds };

  return (
    <div className="app-shell">
      <Navbar savedCount={watchlist.length} />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Discover {...watchlistProps} />} />
          <Route path="/movies" element={<Movie {...watchlistProps} />} />
          <Route path="/series" element={<Series {...watchlistProps} />} />
          <Route path="/search" element={<Search {...watchlistProps} />} />
          <Route path="/category/:slug" element={<CategoryPage {...watchlistProps} />} />
          <Route path="/watchlist" element={
            <WatchlistPage items={watchlist} {...watchlistProps} />
          } />
          <Route path="*" element={
            <section className="page-state">
              <h1>We can’t find that page</h1>
              <p>Let’s get you back to something good.</p>
              <Link className="button button--primary" to="/">Back to discover</Link>
            </section>
          } />
        </Routes>
      </main>
      <footer className="site-footer">
        <Link className="footer-brand" to="/">Entertainment Hub</Link>
        <span>Discover something worth watching.</span>
        <span>Movie and TV data provided by TMDB.</span>
      </footer>
    </div>
  );
};

const App = () => (
  <BrowserRouter>
    <ThemeProvider theme={theme}>
      <AppContent />
    </ThemeProvider>
  </BrowserRouter>
);

export default App;
