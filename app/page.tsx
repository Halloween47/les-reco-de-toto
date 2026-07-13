'use client';

import { useState, useEffect } from 'react';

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
  overview: string;
  addedAt: string;
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState<MovieResult[]>([]);
  const [loading, setLoading] = useState(false);

  const [savedMovies, setSavedMovies] = useState<SavedMovie[]>(() => {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem('my-movies');
    return stored ? JSON.parse(stored) : [];
  });

  // Film en vedette pour le hero
  const featuredMovie = {
    title: "Dune : Deuxième Partie",
    description: "Paul Atreides s'unit à Chani et aux Fremen pour venger sa famille et sauver Arrakis.",
    image: "https://image.tmdb.org/t/p/original/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg"
  };

  // Recherche avec debounce
  useEffect(() => {
    if (!query.trim()) {
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setSearchResults(data.results || []);
      } catch (err) {
        console.error('Search error:', err);
        setSearchResults([]);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  const addMovie = (result: MovieResult) => {
    const newMovie: SavedMovie = {
      ...result,
      addedAt: new Date().toISOString(),
    };
    const updated = [newMovie, ...savedMovies.filter((m) => m.id !== result.id)];
    setSavedMovies(updated);
    localStorage.setItem('my-movies', JSON.stringify(updated));
    setQuery('');
    setSearchResults([]);
  };

  const removeMovie = (id: number) => {
    const updated = savedMovies.filter((m) => m.id !== id);
    setSavedMovies(updated);
    localStorage.setItem('my-movies', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* ============================================ */}
      {/* HERO SECTION NETFLIX-STYLE                   */}
      {/* ============================================ */}
      <section 
        className="relative h-[70vh] min-h-[500px] max-h-[700px] w-full overflow-hidden"
        style={{
          backgroundImage: `url(${featuredMovie.backdrop})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
        
        {/* Content */}
        <div className="relative h-full flex flex-col justify-center px-6 md:px-12 max-w-2xl z-10">
          <div className="animate-fade-in space-y-4">
            <span className="inline-block px-3 py-1 bg-red-600 text-white text-xs font-bold rounded uppercase tracking-wide">
              À la une
            </span>
            
            <h1 className="text-4xl md:text-6xl font-black leading-tight drop-shadow-lg">
              {featuredMovie.title}
            </h1>
            
            <p className="text-base md:text-lg text-gray-200 line-clamp-3 drop-shadow-md">
              {featuredMovie.description}
            </p>
            
            <div className="flex flex-wrap gap-3 pt-2">
              <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-md font-semibold hover:bg-gray-200 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
                </svg>
                Voir maintenant
              </button>
              
              <button className="flex items-center gap-2 bg-gray-600/80 text-white px-6 py-3 rounded-md font-semibold hover:bg-gray-500/80 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/>
                </svg>
                Ajouter à ma liste
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
          </svg>
        </div>
      </section>

      {/* ============================================ */}
      {/* HEADER STICKY                                */}
      {/* ============================================ */}
      <header className="sticky top-0 z-50 bg-gradient-to-b from-black/80 to-transparent px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-bold text-red-600 tracking-tight">
            Les Reco de Toto
          </h1>
          
          {savedMovies.length > 0 && (
            <span className="text-sm text-gray-400">
              {savedMovies.length} film{savedMovies.length > 1 ? 's' : ''}
            </span>
          )}
        </div>
      </header>

      {/* ============================================ */}
      {/* BARRE DE RECHERCHE                           */}
      {/* ============================================ */}
      <div className="px-4 py-2 relative z-40 max-w-7xl mx-auto">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher un film..."
          className="w-full rounded-lg bg-zinc-800/90 border border-zinc-700 px-4 py-3 text-sm placeholder:text-zinc-500 focus:outline-none focus:border-red-600 transition-colors"
        />

        {query.trim() && (searchResults.length > 0 || loading) && (
          <div className="mt-2 space-y-2 bg-zinc-900/95 backdrop-blur rounded-lg overflow-hidden border border-zinc-800 shadow-2xl max-h-[50vh] overflow-y-auto">
            {loading && <p className="px-4 py-3 text-sm text-zinc-500">Recherche...</p>}
            {!loading && searchResults.map((result) => (
              <button
                key={result.id}
                onClick={() => addMovie(result)}
                className="flex w-full items-center gap-3 p-2 hover:bg-zinc-800 transition-colors text-left"
              >
                {result.poster ? (
                  <img src={result.poster} alt={result.title} className="w-14 h-20 rounded object-cover flex-shrink-0" />
                ) : (
                  <div className="w-14 h-20 bg-zinc-800 rounded flex items-center justify-center text-xs text-zinc-600 flex-shrink-0">N/A</div>
                )}
                <div className="min-w-0">
                  <p className="font-medium text-sm truncate">{result.title}</p>
                  <p className="text-xs text-zinc-500">{result.year}</p>
                  <p className="text-xs text-zinc-600 line-clamp-1">{result.overview}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ============================================ */}
      {/* GRILLE DES FILMS SAUVEGARDÉS                 */}
      {/* ============================================ */}
      <main className="px-4 pt-6 pb-20 max-w-7xl mx-auto">
        <h2 className="text-lg font-semibold mb-3 text-zinc-300">
          Ma collection ({savedMovies.length})
        </h2>

        {savedMovies.length === 0 ? (
          <div className="text-center py-20 text-zinc-600">
            <p>Commence par ajouter tes premiers films ! 🎬</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {savedMovies.map((savedMovie) => (
              <div
                key={savedMovie.id}
                className="group relative aspect-[2/3] rounded-lg overflow-hidden bg-zinc-800 transition-transform duration-300 hover:scale-105 hover:z-10 cursor-pointer"
              >
                {savedMovie.poster ? (
                  <img src={savedMovie.poster} alt={savedMovie.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-2 text-center text-xs text-zinc-500">
                    {savedMovie.title}
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                  <p className="text-xs font-medium">{savedMovie.title}</p>
                  <p className="text-[10px] text-zinc-400">{savedMovie.year}</p>
                  <button onClick={() => removeMovie(savedMovie.id)} className="mt-1 text-[10px] text-red-500 hover:text-red-400">
                    ✕ Retirer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ============================================ */}
      {/* FOOTER                                       */}
      {/* ============================================ */}
      <footer className="border-t border-zinc-800 py-8 text-center text-zinc-500 text-sm">
        <p>© 2026 Les Reco de Toto — Tous droits réservés</p>
        <p className="mt-2 text-xs">Affiches fournies par TMDB © 2024</p>
      </footer>
    </div> 
  );
} 