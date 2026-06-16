import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllMovies, getMovieById } from "@/data/movies";

export async function generateStaticParams() {
  const movies = getAllMovies();
  return movies.map((movie) => ({
    id: String(movie.id),
  }));
}

interface DetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function MovieDetailPage({ params }: DetailPageProps) {
  const { id } = await params;
  const movie = getMovieById(Number(id));

  if (!movie) {
    notFound();
  }

  const fullStars = Math.floor(movie.rating / 2);
  const hasHalfStar = movie.rating / 2 - fullStars >= 0.5;
  const hours = Math.floor(movie.duration / 60);
  const minutes = movie.duration % 60;

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-accent"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        返回列表
      </Link>

      <div className="space-y-8">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {movie.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-lg bg-accent px-3 py-1 text-sm font-bold text-background">
              {movie.rating}
            </span>
            <span className="text-sm text-text-muted">{movie.year}</span>
            <span className="text-text-border">·</span>
            <span className="text-sm text-text-muted">
              {hours > 0 ? `${hours} 时 ` : ""}
              {minutes} 分钟
            </span>
          </div>

          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }, (_, i) => (
              <svg
                key={i}
                className={`h-5 w-5 ${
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
            <span className="ml-1.5 text-sm text-text-secondary">
              {movie.rating} / 10
            </span>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <section>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-muted">
                剧情简介
              </h2>
              <p className="leading-relaxed text-text-secondary">
                {movie.summary}
              </p>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="rounded-2xl border border-border bg-surface p-5">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
                影片信息
              </h2>
              <dl className="space-y-4">
                <div>
                  <dt className="text-xs text-text-muted">导演</dt>
                  <dd className="mt-1 text-sm text-text-primary">
                    {movie.director.name}
                    <span className="ml-1 text-xs text-text-muted">
                      ({movie.director.region})
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-text-muted">年份</dt>
                  <dd className="mt-1 text-sm text-text-primary">
                    {movie.year}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-text-muted">时长</dt>
                  <dd className="mt-1 text-sm text-text-primary">
                    {movie.duration} 分钟
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-text-muted">地区</dt>
                  <dd className="mt-1 text-sm text-text-primary">
                    {movie.region.join(" / ")}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-text-muted">类型</dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {movie.genre.map((g) => (
                      <span
                        key={g}
                        className="rounded-md bg-accent/10 px-2 py-0.5 text-xs text-accent"
                      >
                        {g}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
