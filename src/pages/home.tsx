import { useEffect, useState } from "react";
import { getPopularMovies } from "../services/tmdb";
import type { Movie } from "../types/movie";
import MovieCard from "../components/MovieCard";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    getPopularMovies().then(setMovies);
  }, []);

  return (
    <div className="flex items-center justify-center flex-wrap gap-6 mt-5 w-full px-40">
      {movies.map((m) => (
        <MovieCard key={m.id} movie={m} />
      ))}
    </div>
  );
}
