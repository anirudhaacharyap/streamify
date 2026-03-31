import React from 'react';

const MovieCard = ({ movie, genres }) => {
  const { title, release_date, vote_average, genre_ids, poster_path } = movie;
  
  const movieYear = release_date ? release_date.substring(0, 4) : 'N/A';
  const rating = vote_average ? vote_average.toFixed(1) : 'NR';
  
  // Transform genre_ids into genre names
  const movieGenres = genre_ids
    ?.map(id => genres.find(g => g.id === id)?.name)
    .filter(Boolean) || [];
    
  const posterUrl = poster_path 
    ? `https://image.tmdb.org/t/p/w300${poster_path}` 
    : '/placeholder.png';

  const handleImageError = (e) => {
    e.target.src = '/placeholder.png';
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-gray-200">
        <img 
          src={posterUrl} 
          alt={`${title} poster`} 
          onError={handleImageError}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white font-bold px-2 py-1 rounded text-sm flex items-center shadow">
          <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          {rating}
        </div>
      </div>
      
      <div className="p-4 flex flex-col h-full">
        <h2 className="font-bold text-lg text-gray-800 line-clamp-1 mb-1" title={title}>
          {title}
        </h2>
        
        <p className="text-sm text-gray-500 mb-3">
          {movieYear}
        </p>
        
        <div className="flex flex-wrap gap-1 mt-auto">
          {movieGenres.slice(0, 3).map((genre, idx) => (
            <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded border border-blue-100">
              {genre}
            </span>
          ))}
          {movieGenres.length > 3 && (
            <span className="bg-gray-50 text-gray-600 text-xs px-2 py-1 rounded border border-gray-100">
              +{movieGenres.length - 3}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
