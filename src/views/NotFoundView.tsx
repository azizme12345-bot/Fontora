import { ArrowLeft, Search, Compass } from 'lucide-react';

interface NotFoundViewProps {
  navigate: (route: string) => void;
  onOpenSearch: () => void;
}

export function NotFoundView({ navigate, onOpenSearch }: NotFoundViewProps) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-500/12 border border-indigo-500/25 text-indigo-500 dark:text-indigo-400 mx-auto">
        <Compass className="w-8 h-8" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
          Error 404
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">
          Page not found
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto leading-relaxed">
          The page you tried to open may have been moved or does not exist. Explore our font directory or search for any typeface below.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <button
          type="button"
          onClick={onOpenSearch}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-900 border border-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-800 text-sm font-semibold transition-colors cursor-pointer"
        >
          <Search className="w-4 h-4" />
          <span>Search Fonts</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('fonts')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-200 dark:bg-[#121215] dark:hover:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-800 text-sm font-semibold transition-colors cursor-pointer"
        >
          <span>Browse All Fonts</span>
        </button>
      </div>
    </div>
  );
}
