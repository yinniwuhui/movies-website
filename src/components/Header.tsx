import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-3 text-lg font-semibold tracking-tight text-text-primary transition-colors hover:text-accent"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-sm font-bold text-background">
            CM
          </span>
          <span className="hidden sm:inline">Classic Movies</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-text-secondary transition-colors hover:text-accent"
          >
            首页
          </Link>
        </nav>
      </div>
    </header>
  );
}
