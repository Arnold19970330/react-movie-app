import { useState, useEffect } from "react";
import type { Movie } from "../types/movie";
import { Link } from "react-router-dom";
import { addToFavorites, removeFromFavorites, isFavorite } from "../services/favorites";

type Props = {
  movie: Movie;
};

export default function MovieCard({ movie }: Props) {
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    setFavorite(isFavorite(movie.id));
    
    const handleFavoritesUpdate = () => {
      setFavorite(isFavorite(movie.id));
    };
    
    window.addEventListener("favoritesUpdated", handleFavoritesUpdate);
    return () => {
      window.removeEventListener("favoritesUpdated", handleFavoritesUpdate);
    };
  }, [movie.id]);

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (favorite) {
      removeFromFavorites(movie.id);
      setFavorite(false);
    } else {
      addToFavorites(movie);
      setFavorite(true);
    }
  };

  return (
    <Link to={`/movie/${movie.id}`} className="block">
      <div className="bg-zinc-900 text-white rounded-lg shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-2 cursor-pointer w-full lg:w-64">
        {/* Poster */}
        <div className="relative">
          <img
            src={posterUrl}
            alt={movie.title}
            className="rounded-t-lg w-full aspect-[2/3] object-cover"
          />
          {/* Favorite button */}
          <button
            onClick={handleFavoriteClick}
            className={`absolute top-2 left-2 rounded-full p-1.5 transition-all z-10 ${
              favorite
                ? "bg-yellow-400/90 hover:bg-yellow-400 shadow-lg"
                : "bg-black/70 hover:bg-black/90"
            }`}
            aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
          >
            {favorite ? (
              <svg
                className="w-5 h-5 text-gray-900"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            )}
          </button>
          {/* Rating badge */}
          <span className="absolute top-2 right-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-full shadow">
            ⭐ {movie.vote_average.toFixed(1)}
          </span>
        </div>

        {/* Content */}
        <div className="p-3 flex flex-col gap-1">
          <h3 className="font-semibold text-sm leading-tight line-clamp-2">
            {movie.title}
          </h3>
          <p className="text-xs text-gray-400">{year}</p>
        </div>
      </div>
    </Link>
  );
}
