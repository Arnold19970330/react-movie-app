import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/tmdb";
import { addToFavorites, removeFromFavorites, isFavorite } from "../services/favorites";
import type { Movie } from "../types/movie";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState<any | null>(null);
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    if (id) {
      getMovieDetails(Number(id)).then(setMovie);
    }
  }, [id]);

  useEffect(() => {
    if (movie?.id) {
      setFavorite(isFavorite(movie.id));
    }
    
    const handleFavoritesUpdate = () => {
      if (movie?.id) {
        setFavorite(isFavorite(movie.id));
      }
    };
    
    window.addEventListener("favoritesUpdated", handleFavoritesUpdate);
    return () => {
      window.removeEventListener("favoritesUpdated", handleFavoritesUpdate);
    };
  }, [movie?.id]);

  const handleFavoriteClick = () => {
    if (!movie) return;
    
    const movieData: Movie = {
      id: movie.id,
      title: movie.title,
      imdb_id: movie.imdb_id,
      overview: movie.overview,
      poster_path: movie.poster_path,
      release_date: movie.release_date,
      vote_average: movie.vote_average,
    };

    if (favorite) {
      removeFromFavorites(movie.id);
      setFavorite(false);
    } else {
      addToFavorites(movieData);
      setFavorite(true);
    }
  };

  if (!movie) {
    return <p className="text-center mt-20 text-gray-400">Loading...</p>;
  }

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null;

  return (
    <div className="relative text-white">
      {/* Background */}
      {backdropUrl && (
        <div
          className="absolute inset-0 bg-cover bg-center blur-sm opacity-40"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        />
      )}

      <div className="relative p-6 flex flex-col md:flex-row gap-8 max-w-6xl mx-auto text-white">
        {/* Poster */}
        <img
          src={posterUrl}
          alt={movie.title}
          className="rounded-lg shadow-lg w-full md:w-1/3 object-cover"
        />

        {/* Info */}
        <div className="flex-1 space-y-4">
          <div className="flex justify-between items-start gap-4">
            <h1 className="text-4xl font-bold text-gray-800 drop-shadow-md">
              {movie.title}
            </h1>
            <div className="flex gap-2">
              <button
                onClick={handleFavoriteClick}
                className={`px-4 py-2 rounded font-semibold transition flex items-center gap-2 ${
                  favorite
                    ? "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
                    : "bg-gray-700 text-white hover:bg-gray-600"
                }`}
                aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
              >
                {favorite ? "❤️ Remove from Favorites" : "🤍 Add to Favorites"}
              </button>
              <a
                href={`https://www.imdb.com/title/${movie.imdb_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-yellow-500 text-black px-4 py-2 rounded font-semibold hover:bg-yellow-400 transition"
              >
                View on IMDb
              </a>
            </div>
          </div>

          {movie.tagline && (
            <p className="italic text-yellow-300 text-lg">"{movie.tagline}"</p>
          )}

          {/* Release + runtime + genres as badges */}
          <div className="flex flex-wrap gap-2">
            <span className="bg-yellow-600 text-black px-2 py-1 rounded text-sm">
              {movie.release_date}
            </span>
            <span className="bg-yellow-600 text-black px-2 py-1 rounded text-sm">
              {movie.runtime} min
            </span>
            {movie.genres.map((g: any) => (
              <span
                key={g.id}
                className="bg-yellow-600 text-black px-2 py-1 rounded text-sm"
              >
                {g.name}
              </span>
            ))}
          </div>

          {/* Rating */}
          <p className="text-yellow-400 font-semibold">
            ⭐ {movie.vote_average.toFixed(1)} ({movie.vote_count} votes)
          </p>

          {/* Overview */}
          <p className="leading-relaxed text-gray-700 font-semibold">
            {movie.overview}
          </p>

          {/* Production */}
          <div>
            <h3 className="font-semibold mt-4 text-gray-800">Production</h3>
            <div className="flex flex-wrap gap-6 items-stretch mt-4">
              {movie.production_companies.map((c: any) => (
                <div
                  key={c.id}
                  className="flex flex-col items-center justify-center text-center p-2 rounded-xl bg-yellow-600"
                >
                  {c.logo_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w200${c.logo_path}`}
                      alt={c.name}
                      className="h-12 object-contain mb-2"
                    />
                  ) : (
                    <p className="text-gray-700 text-sm">{c.name}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <h3 className="font-semibold mt-4 text-gray-800">Languages</h3>
            <p className="text-gray-700">
              {movie.spoken_languages
                .map((l: any) => l.english_name)
                .join(", ")}
            </p>
          </div>
        </div>
      </div>

      {/* Trailer */}
      {movie.videos?.results?.length > 0 && (
        <div className="relative max-w-6xl mx-auto mt-10 p-6">
          <h2 className="text-2xl font-bold mb-4 text-white">Trailer</h2>
          <div className="aspect-w-16 aspect-h-9">
            <iframe
              src={`https://www.youtube.com/embed/${movie.videos.results[0].key}`}
              title="Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-96 rounded-lg shadow-lg"
            ></iframe>
          </div>
        </div>
      )}

      {/* Cast */}
      <div className="relative max-w-6xl mx-auto mt-10 p-6">
        <h2 className="text-2xl font-bold mb-4">Cast</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {movie.credits?.cast?.slice(0, 6).map((actor: any) => {
            const profileUrl = actor.profile_path
              ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
              : null;
            
            const placeholderSvg = `data:image/svg+xml,${encodeURIComponent(`
              <svg width="200" height="300" xmlns="http://www.w3.org/2000/svg">
                <rect width="200" height="300" fill="#374151"/>
                <circle cx="100" cy="90" r="35" fill="#6B7280"/>
                <rect x="65" y="140" width="70" height="80" rx="5" fill="#6B7280"/>
              </svg>
            `)}`;

            return (
              <div key={actor.id} className="text-center">
                {profileUrl ? (
                  <img
                    src={profileUrl}
                    alt={actor.name}
                    className="rounded-lg shadow w-full h-auto object-cover aspect-[2/3] bg-gray-700"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = placeholderSvg;
                    }}
                  />
                ) : (
                  <div className="rounded-lg shadow w-full aspect-[2/3] bg-gray-700 flex items-center justify-center">
                    <img
                      src={placeholderSvg}
                      alt="No image"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                )}
                <p className="mt-2 font-semibold">{actor.name}</p>
                <p className="text-sm text-yellow-300">{actor.character}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
