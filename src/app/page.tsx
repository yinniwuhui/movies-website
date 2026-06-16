import { searchMovies } from "@/data/movies";
import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { Suspense } from "react";

interface HomeProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const { q } = await searchParams;
  const movies = searchMovies(q ?? "");

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-10 space-y-4">
        <h1 className="text-3xl font-bold tracking-tight text-text-primary">
          经典电影
        </h1>
        <p className="text-text-secondary">
          探索影史经典，收录 {movies.length} 部高分电影
        </p>
        <Suspense
          fallback={
            <div className="h-12 w-full max-w-xl animate-pulse rounded-xl bg-surface" />
          }
        >
          <SearchBarWrapper />
        </Suspense>
      </div>

      {movies.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <svg
            className="mb-4 h-12 w-12 text-text-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="text-lg font-medium text-text-secondary">
            没有找到匹配的电影
          </p>
          <p className="mt-1 text-sm text-text-muted">
            试试其他关键词，比如导演姓名或电影类型
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

function SearchBarWrapper() {
  return <SearchBar />;
}
