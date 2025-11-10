export type Movie = {
  id: number;
  title: string;
  imdb_id: number;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
};

export type PagedResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

export type Genre = {
  id: number;
  name: string;
};

export type GenresResponse = {
  genres: Genre[];
};