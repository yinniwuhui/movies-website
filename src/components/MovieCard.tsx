import Link from "next/link";
import { Movie } from "@/data/types";

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating / 2);
  const hasHalfStar = rating / 2 - fullStars >= 0.5;

  return (
    <div className="flex items-center gap-0.5" aria-label={`评分 ${rating}`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={`h-3.5 w-3.5 ${
            i < fullStars
              ? "text-accent"
              : i === fullStars && hasHalfStar
                ? "text-accent-dim"
                : "text-border"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group relative flex flex-col rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:border-accent/30 hover:bg-surface-hover hover:shadow-lg hover:shadow-accent/5 hover:-translate-y-1"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold leading-snug text-text-primary transition-colors group-hover:text-accent">
          {movie.title}
        </h3>
        <span className="shrink-0 rounded-lg bg-accent/10 px-2.5 py-1 text-xs font-bold text-accent tabular-nums">
          {movie.rating}
        </span>
      </div>

      <div className="mt-auto space-y-3">
        <div className="flex items-center justify-between">
          <StarRating rating={movie.rating} />
          <span className="text-xs text-text-muted">{movie.year}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {movie.genre.slice(0, 3).map((g) => (
            <span
              key={g}
              className="rounded-md bg-accent/5 px-2 py-0.5 text-[11px] text-text-secondary"
            >
              {g}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
