import React from 'react';

const FilterBar = ({ genres, selectedGenre, onGenreChange, sortOrder, onSortChange }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-8 gap-4">
      <div className="flex items-center w-full sm:w-auto">
        <label htmlFor="genre-filter" className="text-gray-700 font-medium mr-3 whitespace-nowrap">
          Genre:
        </label>
        <select
          id="genre-filter"
          value={selectedGenre}
          onChange={(e) => onGenreChange(e.target.value)}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 focus:outline-none cursor-pointer"
          aria-label="Filter movies by genre"
        >
          <option value="">All Genres</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center w-full sm:w-auto">
        <label htmlFor="sort-order" className="text-gray-700 font-medium mr-3 whitespace-nowrap">
          Sort by:
        </label>
        <select
          id="sort-order"
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value)}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 focus:outline-none cursor-pointer"
          aria-label="Sort movies by rating"
        >
          <option value="desc">Rating: High to Low</option>
          <option value="asc">Rating: Low to High</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
