'use client';

import { useState, useEffect } from 'react';

// --- Types ---
interface MovieResult {
  id: number;
  title: string;
  year: string;
  poster: string | null;
  overview: string;
}

interface SavedMovie {
  id: number;
  title: string;
  year: string;
  poster: string | null;
  addedAt: string;
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<MovieResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [movies, setMovies] = useState<SavedMovie[]>([]);

  // Charger les films sauvegardés depuis localStorage
  useEffect(() => {
    const stored = localStorage.getItem('my-movies');
    if (stored) setMovies(JSON.parse(stored));
  }, []);

  // Recherche avec debounce
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    const timer = setTimeout(async () => {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      setResults(data.results);
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  // Ajouter un film
  const addMovie = (movie: MovieResult) => {
    const newMovie: SavedMovie = {
      ...movie,
      addedAt: new Date().toISOString(),
    };
    const updated = [newMovie, ...movies.filter((m) => m.id !== movie.id)];
    setMovies(updated);
    localStorage.setItem('my-movies', JSON.stringify(updated));
    setQuery('');
    setResults([]);
  };

  // Supprimer un film
  const removeMovie = (id: number) => {
    const updated = movies.filter((m) => m.id !== id);
    setMovies(updated);
    localStorage.setItem('my-movies', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-b from-black/80 to-transparent px-4 py-4">
        <h1 className="text-2xl font-bold text-red-600 tracking-tight">
          Mes Films
        </h1>
      </header>

      {/* Barre de recherche */}
      <div className="px-4 py-2 relative z-40">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher un film..."
          className="w-full rounded-lg bg-zinc-800/90 border border-zinc-700 px-4 py-3 text-sm placeholder:text-zinc-500 focus:outline-none focus:border-red-600 transition-colors"
        />

        {/* Résultats de recherche */}
        {results.length > 0 && (
          <div className="mt-2 space-y-2 bg-zinc-900/95 backdrop-blur rounded-lg overflow-hidden border border-zinc-800 shadow-2xl">
            {loading && (
              <p className="px-4 py-3 text-sm text-zinc-500">Recherche...</p>
            )}
            {!loading &&
              results.map((movie) => (
                <button
                  key={movie.id}
                  onClick={() => addMovie(movie)}
                  className="flex w-full items-center gap-3 p-2 hover:bg-zinc-800 transition-colors text-left"
                >
                  {movie.poster ? (
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="w-14 h-20 rounded object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className="w-14 h-20 bg-zinc-800 rounded flex items-center justify-center text-xs text-zinc-600 flex-shrink-0">
                      N/A
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-medium text-sm truncate">{movie.title}</p>
                    <p className="text-xs text-zinc-500">{movie.year}</p>
                    <p className="text-xs text-zinc-600 line-clamp-1">
                      {movie.overview}
                    </p>
                  </div>
                </button>
              ))}
          </div>
        )}
      </div>

      {/* Grille Netflix-style */}
      <main className="px-4 pt-6 pb-20">
        <h2 className="text-lg font-semibold mb-3 text-zinc-300">
          Ma collection ({movies.length})
        </h2>

        {movies.length === 0 ? (
          <div className="text-center py-20 text-zinc-600">
            <p>Aucun film pour l'instant.</p>
            <p className="text-sm mt-1">Commence par en rechercher un 👆</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {movies.map((movie) => (
              <div
                key={movie.id}
                className="group relative aspect-[2/3] rounded-lg overflow-hidden bg-zinc-800 transition-transform duration-300 hover:scale-105 hover:z-10 cursor-pointer"
              >
                {movie.poster ? (
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-2 text-center text-xs text-zinc-500">
                    {movie.title}
                  </div>
                )}

                {/* Overlay au survol */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                  <p className="text-xs font-medium">{movie.title}</p>
                  <p className="text-[10px] text-zinc-400">{movie.year}</p>
                  <button
                    onClick={() => removeMovie(movie.id)}
                    className="mt-1 text-[10px] text-red-500 hover:text-red-400"
                  >
                    ✕ Retirer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}