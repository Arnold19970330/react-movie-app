import { useState, useEffect } from "react";
import { getFavorites, removeFromFavorites } from "../services/favorites";
import type { Movie } from "../types/movie";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const [favorites, setFavorites] = useState<Movie[]>([]);

  useEffect(() => {
    const loadFavorites = () => {
      setFavorites(getFavorites());
    };
    loadFavorites();

    // Listen for storage changes (when favorites are updated from other tabs)
    const handleStorageChange = () => {
      loadFavorites();
    };
    window.addEventListener("storage", handleStorageChange);

    // Also listen for custom event for same-tab updates
    window.addEventListener("favoritesUpdated", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("favoritesUpdated", handleStorageChange);
    };
  }, []);

  const handleRemove = (movieId: number) => {
    removeFromFavorites(movieId);
    setFavorites(getFavorites());
    // Dispatch custom event for same-tab updates
    window.dispatchEvent(new Event("favoritesUpdated"));
  };

  return (
    <div className="p-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">My Favorite Movies</h1>
        <p className="text-gray-400 text-center text-lg">
          {favorites.length === 0
            ? "You haven't added any favorites yet."
            : `You have ${favorites.length} favorite movie${favorites.length > 1 ? "s" : ""}.`}
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg mb-4">No favorites yet!</p>
          <p className="text-gray-500">
            Start adding movies to your favorites by clicking the heart icon on any movie.
          </p>
        </div>
      ) : (
        <div className="flex flex-wrap justify-center items-stretch gap-x-10 gap-y-16 w-full px-5 md:px-20 lg:px-40">
          {favorites.map((movie) => (
            <div key={movie.id} className="relative group">
              <MovieCard movie={movie} />
              <button
                onClick={() => handleRemove(movie.id)}
                className="absolute top-2 right-2 bg-gray-800/90 hover:bg-gray-700/90 text-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg transition-all opacity-0 group-hover:opacity-100 z-20 backdrop-blur-sm"
                aria-label="Remove from favorites"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

