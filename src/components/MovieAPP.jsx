import React, { useEffect, useState } from 'react';
import { IoSearchSharp } from "react-icons/io5";
import axios from 'axios';
import { Link } from 'react-router-dom';

function MovieAPP() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  // Centralized fetch function to avoid repeating code
  const fetchMovies = async (query) => {
    if (!query) return;

    try {
      const response = await axios.get(`https://www.omdbapi.com/?s=${query}&apikey=a3756950`);

      // OMDB returns "True" or "False" as a string in the Response property
      if (response.data.Response === "True") {
        setMovies(response.data.Search);
        setError("");
      } else {
        setMovies([]);
        setError(response.data.Error); // Usually "Movie not found!"
      }
    } catch (err) {
      console.error("Error fetching data:", err);
      setError("Failed to fetch movies. Please try again.");
    }
  };

  // Initial load
  useEffect(() => {
    fetchMovies("avengers");
  }, []);

  const handleSearch = () => {
    fetchMovies(searchTerm);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      fetchMovies(searchTerm);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">

      {/* Search Section */}
      <div className="flex justify-center items-center gap-3 mb-10 mt-4">
        <input
          type="text"
          value={searchTerm}
          placeholder="Search for a movie..."
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full max-w-md px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
        <button
          onClick={handleSearch}
          className="p-3 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition-colors flex items-center justify-center text-xl"
          aria-label="Search"
        >
          <IoSearchSharp />
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="text-center text-red-500 font-medium mb-6">
          {error}
        </div>
      )}

      {/* Movies Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <Link
            to={`/movie/${movie.imdbID}`}
            key={movie.imdbID}
            className="flex flex-col bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
              alt={movie.Title}
              className="w-full h-75 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="font-semibold text-gray-800 text-sm line-clamp-2">
                {movie.Title}
              </h3>
              <p className="text-xs text-gray-500 mt-1">{movie.Year}</p>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}

export default MovieAPP;