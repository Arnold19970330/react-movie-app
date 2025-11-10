import { useEffect, useState } from "react";
import { getPopularMovies, searchMovies, getGenres, getMoviesByGenre } from "../services/tmdb";
import type { Movie, Genre } from "../types/movie";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [query, setQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getGenres().then(setGenres);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [query, selectedGenre]);

  useEffect(() => {
    setLoading(true);
    const fetchMovies = async () => {
      try {
        let response;
        if (query.trim()) {
          response = await searchMovies(query, currentPage);
        } else if (selectedGenre !== null) {
          response = await getMoviesByGenre(selectedGenre, currentPage);
        } else {
          response = await getPopularMovies(currentPage);
        }
        setMovies(response.results);
        setTotalPages(response.total_pages);
      } catch (error) {
        console.error("Error fetching movies:", error);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [query, selectedGenre, currentPage]);

  const handleGenreClick = (genreId: number) => {
    setSelectedGenre(genreId);
    setQuery("");
    setCurrentPage(1);
  };

  const handleShowAll = () => {
    setSelectedGenre(null);
    setQuery("");
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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

      {/* Category boxes */}
      <div className="mb-8 mx-auto max-w-6xl">
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={handleShowAll}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              selectedGenre === null && !query.trim()
                ? "bg-yellow-400 text-gray-900 shadow-lg scale-105"
                : "bg-gray-700 text-white hover:bg-gray-600"
            }`}
          >
            All Movies
          </button>
          {genres.map((genre) => (
            <button
              key={genre.id}
              onClick={() => handleGenreClick(genre.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                selectedGenre === genre.id
                  ? "bg-yellow-400 text-gray-900 shadow-lg scale-105"
                  : "bg-gray-700 text-white hover:bg-gray-600"
              }`}
            >
              {genre.name}
            </button>
          ))}
        </div>
      </div>

      {/* Movies grid */}
      {loading ? (
        <div className="flex flex-col justify-center items-center py-20">
          <div className="relative w-20 h-20">
            {/* Outer spinning ring */}
            <div className="absolute inset-0 border-4 border-gray-700 border-t-yellow-400 rounded-full animate-spin"></div>
            {/* Inner pulsing circle */}
            <div className="absolute inset-4 bg-yellow-400 rounded-full animate-pulse opacity-75"></div>
            {/* Center dot */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-yellow-500 rounded-full"></div>
          </div>
          <p className="mt-6 text-gray-400 text-lg font-medium animate-pulse">Loading movies...</p>
        </div>
      ) : (
        <div className="flex flex-wrap justify-center items-stretch gap-x-10 gap-y-16 w-full px-5 md:px-20 lg:px-40">
          {movies.length === 0 ? (
            <p className="col-span-full text-center text-gray-400 text-lg">
              No movies found.
            </p>
          ) : (
            movies.map((m) => <MovieCard key={m.id} movie={m} />)
          )}
        </div>
      )}

      {/* Pagination */}
      {!loading && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
