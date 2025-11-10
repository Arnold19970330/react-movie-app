
import axios from "axios";
import type { Movie, PagedResponse, GenresResponse } from "../types/movie";

export const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: "en-US",
  },
});

export async function getPopularMovies(page = 1) {
  const { data } = await tmdb.get<PagedResponse<Movie>>("/movie/popular", {
    params: { page },
  });
  return data;
}

export async function searchMovies(query: string, page = 1) {
  const { data } = await tmdb.get<PagedResponse<Movie>>("/search/movie", {
    params: { query, page },
  });
  return data;
}

export async function getMovieDetails(id: number) {
  const { data } = await tmdb.get<Movie>(`/movie/${id}`, {
    params: { append_to_response: "videos,credits" },
  });
  return data;
}

export async function getGenres() {
  const { data } = await tmdb.get<GenresResponse>("/genre/movie/list");
  return data.genres;
}

export async function getMoviesByGenre(genreId: number, page = 1) {
  const { data } = await tmdb.get<PagedResponse<Movie>>("/discover/movie", {
    params: { with_genres: genreId, page },
  });
  return data;
}
