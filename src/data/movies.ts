import { Movie } from "./types";
import rawData from "./movies.json";

const data = rawData as { movies: Omit<Movie, "id">[] };

export function getAllMovies(): Movie[] {
  return data.movies.map((movie, index) => ({
    ...movie,
    id: index,
  }));
}

export function getMovieById(id: number): Movie | undefined {
  const movies = getAllMovies();
  return movies.find((m) => m.id === id);
}

export function searchMovies(query: string): Movie[] {
  const movies = getAllMovies();
  if (!query.trim()) return movies;

  const q = query.toLowerCase();
  return movies.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.director.name.toLowerCase().includes(q) ||
      m.genre.some((g) => g.toLowerCase().includes(q))
  );
}
