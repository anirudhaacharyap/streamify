import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import MovieList from './components/MovieList';
import { 
  fetchPopularMovies, 
  searchMovies, 
  fetchMoviesByGenre, 
  fetchGenres 
} from './services/movieService';

function App() {
  const [query, setQuery] = useState('');
  const [selectedGenre, setGenre] = useState('');
  const [sortOrder, setSortOrder] = useState('desc');
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load genres once on mount
  useEffect(() => {
    fetchGenres()
      .then(res => setGenres(res.data.genres))
      .catch(() => setError('Failed to load genres.'));
  }, []);

  // Fetch movies whenever query or selectedGenre changes
  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      setError(null);
      
      try {
        let res;
        if (query) {
          res = await searchMovies(query);
        } else if (selectedGenre) {
          res = await fetchMoviesByGenre(selectedGenre);
        } else {
          // default load
          res = await fetchPopularMovies();
        }
        setMovies(res.data.results || []);
      } catch (err) {
        setError('Failed to fetch movies. Please try again.');
        setMovies([]); // Clear movies on error
      } finally {
        setLoading(false);
      }
    };
    
    // Don't call search if query is just empty string during normal operation,
    // wait, PRD says: "skip if query is empty string" for searchMovies.
    // If query is empty, it falls back to fetchPopularMovies() due to the `else` block above, unless there is a selectedGenre.
    // This perfectly handles "reset query" -> goes back to popular or genre.
    loadMovies();
  }, [query, selectedGenre]);

  // Handlers
  const handleSearch = (newQuery) => {
    if (!newQuery.trim() && !query.trim()) return; // skip if both empty
    setQuery(newQuery);
    setGenre(''); // Reset genre when performing search
  };

  const handleGenreChange = (newGenreId) => {
    setGenre(newGenreId);
    setQuery(''); // Reset query when filtering by genre
  };

  const handleSortChange = (newSortOrder) => {
    setSortOrder(newSortOrder);
  };

  // Client-side Sort Logic
  const sortedMovies = [...movies].sort((a, b) =>
    sortOrder === 'desc'
      ? (b.vote_average || 0) - (a.vote_average || 0)
      : (a.vote_average || 0) - (b.vote_average || 0)
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-12">
      <Navbar />
      
      <main className="container mx-auto px-4 mt-8">
        <SearchBar onSearch={handleSearch} />
        
        <FilterBar 
          genres={genres} 
          selectedGenre={selectedGenre} 
          onGenreChange={handleGenreChange}
          sortOrder={sortOrder}
          onSortChange={handleSortChange}
        />
        
        <MovieList 
          movies={sortedMovies} 
          genres={genres}
          loading={loading} 
          error={error} 
        />
      </main>
    </div>
  );
}

export default App;
