
import axios from "axios";
import type { Movie, PagedResponse } from "../types/movie";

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
  return data.results;
}
