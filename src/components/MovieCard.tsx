import type { Movie } from "../types/movie";
import { Link } from "react-router-dom";

type Props = {
  movie: Movie;
};

export default function MovieCard({ movie }: Props) {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  return (
    <Link to={`/movie/${movie.id}`} className="block">
      <div className="bg-zinc-900 text-white rounded-lg shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-2 cursor-pointer w-full md:w-64 lg:w-52">
        {/* Poster */}
        <div className="relative">
          <img
            src={posterUrl}
            alt={movie.title}
            className="rounded-t-lg w-full aspect-[2/3] object-cover"
          />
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
