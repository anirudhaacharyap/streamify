import axios from 'axios';

const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.REACT_APP_TMDB_API_KEY;

export const fetchPopularMovies = () =>
  axios.get(`${BASE_URL}/movie/popular`, { params: { api_key: API_KEY } });

export const searchMovies = (query) =>
  axios.get(`${BASE_URL}/search/movie`, { params: { api_key: API_KEY, query } });

export const fetchMoviesByGenre = (genreId) =>
  axios.get(`${BASE_URL}/discover/movie`, {
    params: { api_key: API_KEY, with_genres: genreId, sort_by: 'popularity.desc' }
  });

export const fetchGenres = () =>
  axios.get(`${BASE_URL}/genre/movie/list`, { params: { api_key: API_KEY } });
