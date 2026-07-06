import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';


function MovieDetails() {
  // Grab the "id" from the URL (/movie/:id)
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        // Notice the "?i=" parameter instead of "?s=" for exact ID lookup
        const response = await axios.get(`https://www.omdbapi.com/?i=${id}&plot=full&apikey=a3756950`);
        setMovie(response.data);
      } catch (err) {
        console.error("Error fetching details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-xl">Loading...</div>;
  }

  if (!movie || movie.Response === "False") {
    return <div className="min-h-screen flex items-center justify-center text-red-500">Movie not found.</div>;
  }

  return (<>
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        {/* Back Button */}
        <div className="p-4 bg-gray-100 border-b">
          <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2">
            &larr; Back to Search
          </Link>
        </div>

        <div className="md:flex">
          <div className="md:shrink-0">
            <img 
              className="h-full w-full object-cover md:w-80" 
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"} 
              alt={movie.Title} 
            />
          </div>
          <div className="p-8">
            <div className="uppercase tracking-wide text-sm text-blue-600 font-semibold">
              {movie.Year} &bull; {movie.Runtime}
            </div>
            <h1 className="mt-1 text-3xl font-bold text-gray-900 leading-tight">
              {movie.Title}
            </h1>
            
            <div className="mt-4 flex flex-wrap gap-2">
              {movie.Genre.split(', ').map(genre => (
                <span key={genre} className="px-3 py-1 bg-gray-200 text-sm text-gray-700 rounded-full">
                  {genre}
                </span>
              ))}
            </div>

            <p className="mt-4 text-gray-600 leading-relaxed">
              {movie.Plot}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-gray-700">
              <div>
                <span className="font-bold text-gray-900">Director: </span>{movie.Director}
              </div>
              <div>
                <span className="font-bold text-gray-900">Cast: </span>{movie.Actors}
              </div>
              <div>
                <span className="font-bold text-gray-900">IMDb Rating: </span>⭐ {movie.imdbRating}
              </div>
              <div>
                <span className="font-bold text-gray-900">Box Office: </span>{movie.BoxOffice}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

export default MovieDetails;