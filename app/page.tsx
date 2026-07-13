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

// Configuration des heroes alternés
const heroConfigurations = [
  {
    title: "Dune : Deuxième Partie",
    description: "Paul Atreides s'unit à Chani et aux Fremen pour venger sa famille et sauver Arrakis.",
    backdrop: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg"
  },
  {
    title: "Foundation",
    description: "Le scientifique Isaac Asimov imagine un futur où un empire galactique s'effondre et une mission pour préserver la connaissance humaine commence.",
    backdrop: "https://thumb.canalplus.pro/http/unsafe/%7BresolutionXY%7D/smart/creativemedia-image.canalplus.pro/content/0001/52/3be8a8c33edc05483ffb1383fc54b167a4085b9a.jpeg"
  }
];

export default function Home() {
  // ========== SECTION TOTO ==========
  const [queryToto, setQueryToto] = useState('');
  const [searchResultsToto, setSearchResultsToto] = useState<MovieResult[]>([]);
  const [loadingToto, setLoadingToto] = useState(false);
  const [savedMoviesToto, setSavedMoviesToto] = useState<SavedMovie[]>(() => {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem('toto-movies');
    return stored ? JSON.parse(stored) : [];
  });

  // ========== SECTION JC ==========
  const [queryJC, setQueryJC] = useState('');
  const [searchResultsJC, setSearchResultsJC] = useState<MovieResult[]>([]);
  const [loadingJC, setLoadingJC] = useState(false);
  const [savedMoviesJC, setSavedMoviesJC] = useState<SavedMovie[]>(() => {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem('jc-movies');
    return stored ? JSON.parse(stored) : [];
  });

  // ========== HERO ALTERNATIF ==========
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroConfigurations.length);
    }, 8000); // Change toutes les 8 secondes

    return () => clearInterval(interval);
  }, []);

  // ========== RECHERCHE TOTO ==========
  useEffect(() => {
    if (!queryToto.trim()) return;
    const timer = setTimeout(async () => {
      setLoadingToto(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(queryToto)}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setSearchResultsToto(data.results || []);
      } catch (err) {
        console.error('Search error Toto:', err);
        setSearchResultsToto([]);
      } finally {
        setLoadingToto(false);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [queryToto]);

  // ========== RECHERCHE JC ==========
  useEffect(() => {
    if (!queryJC.trim()) return;
    const timer = setTimeout(async () => {
      setLoadingJC(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(queryJC)}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setSearchResultsJC(data.results || []);
      } catch (err) {
        console.error('Search error JC:', err);
        setSearchResultsJC([]);
      } finally {
        setLoadingJC(false);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [queryJC]);

  // ========== AJOUT / SUPPRESSION TOTO ==========
  const addMovieToto = (result: MovieResult) => {
    const newMovie: SavedMovie = {
      ...result,
      addedAt: new Date().toISOString(),
    };
    const updated = [newMovie, ...savedMoviesToto.filter((m) => m.id !== result.id)];
    setSavedMoviesToto(updated);
    localStorage.setItem('toto-movies', JSON.stringify(updated));
    setQueryToto('');
    setSearchResultsToto([]);
  };

  const removeMovieToto = (id: number) => {
    const updated = savedMoviesToto.filter((m) => m.id !== id);
    setSavedMoviesToto(updated);
    localStorage.setItem('toto-movies', JSON.stringify(updated));
  };

  // ========== AJOUT / SUPPRESSION JC ==========
  const addMovieJC = (result: MovieResult) => {
    const newMovie: SavedMovie = {
      ...result,
      addedAt: new Date().toISOString(),
    };
    const updated = [newMovie, ...savedMoviesJC.filter((m) => m.id !== result.id)];
    setSavedMoviesJC(updated);
    localStorage.setItem('jc-movies', JSON.stringify(updated));
    setQueryJC('');
    setSearchResultsJC([]);
  };

  const removeMovieJC = (id: number) => {
    const updated = savedMoviesJC.filter((m) => m.id !== id);
    setSavedMoviesJC(updated);
    localStorage.setItem('jc-movies', JSON.stringify(updated));
  };

  const currentHeroData = heroConfigurations[currentHero];

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* ============================================ */}
      {/* HERO SECTION ALTERNATIVE                     */}
      {/* ============================================ */}
      <section 
        className="relative h-[70vh] min-h-[500px] max-h-[700px] w-full overflow-hidden transition-all duration-1000"
        style={{
          backgroundImage: `url(${currentHeroData.backdrop})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
        
        <div className="relative h-full flex flex-col justify-center px-6 md:px-12 max-w-2xl z-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 text-white text-xs font-bold rounded uppercase tracking-wide transition-colors duration-500 ${
                currentHero === 0 ? 'bg-yellow-600' : 'bg-blue-600'
              }`}>
                À la une
              </span>
              <div className="flex gap-1">
                {heroConfigurations.map((_, idx) => (
                  <div
                    key={idx}
                    className={`w-2 h-2 rounded-full transition-all duration-500 ${
                      idx === currentHero ? 'bg-white scale-125' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black leading-tight drop-shadow-lg animate-fade-in">
              {currentHeroData.title}
            </h1>
            
            <p className="text-base md:text-lg text-gray-200 line-clamp-3 drop-shadow-md">
              {currentHeroData.description}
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

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
          </svg>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 1 - LES RECO DE TOTO                 */}
      {/* ============================================ */}
      <section className="py-8 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-purple-500">
              🎬 Les Reco de Toto
            </h2>
            {savedMoviesToto.length > 0 && (
              <span className="text-sm text-gray-400">
                {savedMoviesToto.length} film{savedMoviesToto.length > 1 ? 's' : ''}
              </span>
            )}
          </div>

          {/* Barre de recherche TOTO */}
          <div className="mb-6">
            <input
              type="text"
              value={queryToto}
              onChange={(e) => setQueryToto(e.target.value)}
              placeholder="Rechercher un film pour Toto..."
              className="w-full rounded-lg bg-zinc-800/90 border border-zinc-700 px-4 py-3 text-sm placeholder:text-zinc-500 focus:outline-none focus:border-purple-500 transition-colors"
            />

            {queryToto.trim() && (searchResultsToto.length > 0 || loadingToto) && (
              <div className="mt-2 space-y-2 bg-zinc-900/95 backdrop-blur rounded-lg overflow-hidden border border-zinc-800 shadow-2xl max-h-[50vh] overflow-y-auto">
                {loadingToto && <p className="px-4 py-3 text-sm text-zinc-500">Recherche...</p>}
                {!loadingToto && searchResultsToto.map((result) => (
                  <button
                    key={result.id}
                    onClick={() => addMovieToto(result)}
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

          {/* Grille des films TOTO */}
          {savedMoviesToto.length === 0 ? (
            <div className="text-center py-20 text-zinc-600 bg-zinc-900/30 rounded-lg border border-zinc-800 border-dashed">
              <p>Démarre par ajouter tes premiers films ! 🎬</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {savedMoviesToto.map((movie) => (
                <div
                  key={movie.id}
                  className="group relative aspect-[2/3] rounded-lg overflow-hidden bg-zinc-800 transition-transform duration-300 hover:scale-105 hover:z-10 cursor-pointer"
                >
                  {movie.poster ? (
                    <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-2 text-center text-xs text-zinc-500">
                      {movie.title}
                    </div>
                  )}
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                    <p className="text-xs font-medium">{movie.title}</p>
                    <p className="text-[10px] text-zinc-400">{movie.year}</p>
                    <button onClick={() => removeMovieToto(movie.id)} className="mt-1 text-[10px] text-red-500 hover:text-red-400">
                      ✕ Retirer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 2 - LES RECO DE JC                   */}
      {/* ============================================ */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-orange-500">
              🌟 Les Reco de JC
            </h2>
            {savedMoviesJC.length > 0 && (
              <span className="text-sm text-gray-400">
                {savedMoviesJC.length} film{savedMoviesJC.length > 1 ? 's' : ''}
              </span>
            )}
          </div>

          {/* Barre de recherche JC */}
          <div className="mb-6">
            <input
              type="text"
              value={queryJC}
              onChange={(e) => setQueryJC(e.target.value)}
              placeholder="Rechercher un film pour JC..."
              className="w-full rounded-lg bg-zinc-800/90 border border-zinc-700 px-4 py-3 text-sm placeholder:text-zinc-500 focus:outline-none focus:border-orange-500 transition-colors"
            />

            {queryJC.trim() && (searchResultsJC.length > 0 || loadingJC) && (
              <div className="mt-2 space-y-2 bg-zinc-900/95 backdrop-blur rounded-lg overflow-hidden border border-zinc-800 shadow-2xl max-h-[50vh] overflow-y-auto">
                {loadingJC && <p className="px-4 py-3 text-sm text-zinc-500">Recherche...</p>}
                {!loadingJC && searchResultsJC.map((result) => (
                  <button
                    key={result.id}
                    onClick={() => addMovieJC(result)}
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

          {/* Grille des films JC */}
          {savedMoviesJC.length === 0 ? (
            <div className="text-center py-20 text-zinc-600 bg-zinc-900/30 rounded-lg border border-zinc-800 border-dashed">
              <p>Démarre par ajouter tes premiers films ! 🎬</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {savedMoviesJC.map((movie) => (
                <div
                  key={movie.id}
                  className="group relative aspect-[2/3] rounded-lg overflow-hidden bg-zinc-800 transition-transform duration-300 hover:scale-105 hover:z-10 cursor-pointer"
                >
                  {movie.poster ? (
                    <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-2 text-center text-xs text-zinc-500">
                      {movie.title}
                    </div>
                  )}
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                    <p className="text-xs font-medium">{movie.title}</p>
                    <p className="text-[10px] text-zinc-400">{movie.year}</p>
                    <button onClick={() => removeMovieJC(movie.id)} className="mt-1 text-[10px] text-red-500 hover:text-red-400">
                      ✕ Retirer
                    </button> 
                  </div> 
                </div>
              ))} 
            </div>
          )}
        </div>
      </section>

      {/* ============================================ */}
      {/* FOOTER                                       */}
      {/* ============================================ */}
      <footer className="border-t border-zinc-800 py-8 text-center text-zinc-500 text-sm">
        <p>© 2026 Les Reco de Toto & JC — Tous droits réservés</p>
        <p className="mt-2 text-xs">Affiches fournies par TMDB © 2024</p>
      </footer> 
    </div> 
  );
}