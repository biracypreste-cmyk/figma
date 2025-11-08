import { useEffect, useState } from "react";
import { loadM3UFilmes } from '../utils/m3uContentLoader';

interface Filme {
  id: number;
  title: string;
  poster_path?: string;
  release_date?: string;
  vote_average?: number;
  overview?: string;
}

export default function FilmesPage() {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const fetchFilmes = async () => {
      try {
        console.log('🎬 Carregando filmes do M3U...');
        
        // TENTAR M3U PRIMEIRO
        const filmesM3U = await loadM3UFilmes();
        
        if (filmesM3U && filmesM3U.length > 0) {
          console.log(`✅ ${filmesM3U.length} filmes carregados do M3U`);
          setFilmes(filmesM3U);
          setLoading(false);
          return;
        }
        
        // FALLBACK PARA TMDB se M3U falhar
        console.log('⚠️ M3U vazio, usando fallback TMDB...');
        const res = await fetch(
          "https://api.themoviedb.org/3/movie/popular?language=pt-BR&page=1",
          {
            headers: {
              Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZGIxYmRmNmFhOTFiZGYzMzU3OTc4NTM4ODRiMGMxZCIsIm5iZiI6MTc1NzgyNzc4NS42NTI5OTk5LCJzdWIiOiI2OGM2NTJjOWExMzU0OWNiMTljOGZkNTQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.MRN49ZNLLIcrO-jeU9lcJUetiI8fZ5rkJl0a81RAb5U`,
            },
          }
        );

        const data = await res.json();
        console.log(`✅ ${data.results?.length || 0} filmes carregados do TMDB`);
        setFilmes(data.results || []);
      } catch (error) {
        console.error("❌ Erro ao carregar filmes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFilmes();
  }, []);

  if (loading)
    return (
      <div className="text-center text-white mt-20 text-xl animate-pulse">
        Carregando filmes...
      </div>
    );

  return (
    <div className="min-h-screen bg-[#000] text-white px-6 py-10">
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">
        🎬 Filmes Populares
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-6">
        {filmes.map((filme) => (
          <div
            key={filme.id}
            className="relative cursor-pointer group transition-transform duration-300 hover:scale-105"
            onMouseEnter={() => setHovered(filme.id)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Capa */}
            <div className="aspect-[2/3] bg-[#111] rounded-lg overflow-hidden border border-white/10">
              {filme.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w500${filme.poster_path}`}
                  alt={filme.title}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:opacity-50"
                />
              ) : (
                <div className="text-gray-500 text-xs text-center p-4">
                  Sem imagem
                </div>
              )}
            </div>

            {/* Card Hover */}
            {hovered === filme.id && (
              <div className="absolute inset-0 bg-black/85 rounded-lg flex flex-col items-center justify-center p-3 text-center transition-all duration-300">
                <h3 className="text-white font-semibold text-sm line-clamp-2">
                  {filme.title}
                </h3>
                <p className="text-gray-400 text-xs mt-1">
                  Lançamento: {filme.release_date || "N/A"}
                </p>
                <p className="text-yellow-400 text-xs mt-1">
                  ⭐ {filme.vote_average?.toFixed(1)}
                </p>
                <p className="text-gray-400 text-[11px] mt-2 line-clamp-3">
                  {filme.overview || "Sem sinopse disponível."}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
