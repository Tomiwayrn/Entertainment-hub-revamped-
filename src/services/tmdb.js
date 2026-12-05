const API_BASE = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p';

export async function fetchTmdb(path, params = {}) {
  const apiKey = process.env.REACT_APP_API_KEY;

  if (!apiKey) {
    throw new Error('Add your TMDB API key to .env as REACT_APP_API_KEY, then restart the app.');
  }

  const url = new URL(`${API_BASE}${path}`);
  url.searchParams.set('api_key', apiKey);
  url.searchParams.set('language', 'en-US');
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  });

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`TMDB request failed (${response.status}). Please try again.`);
  }

  return response.json();
}

export function posterUrl(path, size = 'w500') {
  return path ? `${IMAGE_BASE}/${size}${path}` : '';
}

export function backdropUrl(path, size = 'w1280') {
  return path ? `${IMAGE_BASE}/${size}${path}` : '';
}

export function mediaTitle(item) {
  return item.title || item.name || item.original_title || item.original_name || 'Untitled';
}

export function releaseYear(item) {
  const date = item.release_date || item.first_air_date;
  return date ? date.slice(0, 4) : '';
}

export function mediaType(item, fallback = 'movie') {
  if (item.media_type === 'tv' || item.media_type === 'movie') {
    return item.media_type;
  }
  return fallback === 'series' ? 'tv' : fallback;
}

export const categoryDefinitions = {
  trending: {
    title: 'Trending this week',
    path: '/trending/all/week',
    type: 'multi',
  },
  popular: {
    title: 'Popular movies',
    path: '/movie/popular',
    type: 'movie',
  },
  series: {
    title: 'Popular series',
    path: '/tv/popular',
    type: 'tv',
  },
  'top-rated': {
    title: 'Top rated',
    path: '/movie/top_rated',
    type: 'movie',
  },
  upcoming: {
    title: 'Coming soon',
    path: '/movie/upcoming',
    type: 'movie',
  },
};
