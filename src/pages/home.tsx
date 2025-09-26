import { useEffect, useState } from "react";
import { getPopularMovies } from "../services/tmdb";
import { searchMovies } from "../services/tmdb";
import type { Movie } from "../types/movie";
import MovieCard from "../components/MovieCard";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (query.trim()) {
      searchMovies(query).then(setMovies);
    } else {
      getPopularMovies().then(setMovies);
    }
  }, [query]);

  return (
    <div className="p-4">
      {/* Search bar */}
      <div className="mb-6 mx-auto max-w-4xl">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for movies..."
          className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>

      {/* Movies grid */}
      <div className="flex flex-wrap justify-center items-stretch gap-x-10 gap-y-16 w-full px-5 md:px-20 lg:px-40">
        {movies.length === 0 ? (
          <p className="col-span-full text-center text-gray-400 text-lg">
            No movies found.
          </p>
        ) : (
          movies.map((m) => <MovieCard key={m.id} movie={m} />)
        )}
      </div>
    </div>
  );
}
