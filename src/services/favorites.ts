import type { Movie } from "../types/movie";

const FAVORITES_KEY = "movieApp_favorites";

export function getFavorites(): Movie[] {
  try {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error("Error reading favorites:", error);
    return [];
  }
}

function dispatchFavoritesUpdate(): void {
  window.dispatchEvent(new Event("favoritesUpdated"));
}

export function addToFavorites(movie: Movie): void {
  try {
    const favorites = getFavorites();
    const exists = favorites.some((fav) => fav.id === movie.id);
    if (!exists) {
      favorites.push(movie);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      dispatchFavoritesUpdate();
    }
  } catch (error) {
    console.error("Error adding to favorites:", error);
  }
}

export function removeFromFavorites(movieId: number): void {
  try {
    const favorites = getFavorites();
    const filtered = favorites.filter((fav) => fav.id !== movieId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered));
    dispatchFavoritesUpdate();
  } catch (error) {
    console.error("Error removing from favorites:", error);
  }
}

export function isFavorite(movieId: number): boolean {
  const favorites = getFavorites();
  return favorites.some((fav) => fav.id === movieId);
}

