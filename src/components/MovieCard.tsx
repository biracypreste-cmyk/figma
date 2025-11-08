import { useState, useEffect } from 'react';
import { Movie, getImageUrl, getTitle } from '../utils/tmdb';
import { OptimizedImage } from './OptimizedImage';
import { getCachedDetails, extractGenres, extractAgeRating, extractLogoFromDetails } from '../utils/tmdbCache';
import { useListBinding } from "../utils/supabaseBindings"; // ✅ Integração Supabase

// Ícones locais
const Plus = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const ThumbsUp = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
  </svg>
);

const ChevronDown = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const Clock = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const Check = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const Play = ({ className = "", fill = "none" }: { className?: string; fill?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <polygon points="5 3 19 12 5 21 5 3"></polygon>
  </svg>
);

interface MovieCardProps {
  movie: Movie;
  onClick?: () => void;
  onLike?: () => void;
  onWatchLater?: () => void;
  onMarkAsWatched?: () => void;
}

export function MovieCard({ movie, onClick, onLike, onWatchLater, onMarkAsWatched }: MovieCardProps) {
  // IMPORTANTE: Hooks devem vir ANTES de qualquer return condicional
  const [isHovered, setIsHovered] = useState(false);
  const [logoPath, setLogoPath] = useState<string | null>(null);
  const [genres, setGenres] = useState<string[]>([]);
  const [ageRating, setAgeRating] = useState<string>('');
  const [episodes, setEpisodes] = useState<number>(0);
  const [isWatched, setIsWatched] = useState(false);

  // ✅ Hook Supabase - Sincroniza lista do usuário (comentado temporariamente)
  // Descomentar quando quiser usar a integração com Supabase
  /*
  const { list, add, remove, has } = useListBinding({
    key: "minha_lista",
    defaultValue: []
  });
  */
  
  // Funções temporárias vazias (substituir quando ativar useListBinding)
  const add = (id: number) => console.log('Adicionar à lista:', id);
  const remove = (id: number) => console.log('Remover da lista:', id);

  // Early return DEPOIS de todos os hooks
  if (!movie || !movie.id) return null;

  const mediaType = movie.media_type || (movie.first_air_date && !movie.release_date ? 'tv' : 'movie');
  const title = getTitle(movie);
  const subtitle =
    (movie as any).name && (movie as any).number_of_seasons
      ? `${(movie as any).number_of_seasons} temporada${(movie as any).number_of_seasons > 1 ? 's' : ''}`
      : movie.release_date
      ? new Date(movie.release_date).getFullYear().toString()
      : movie.first_air_date
      ? new Date(movie.first_air_date).getFullYear().toString()
      : 'Ano desconhecido';

  // Buscar logo
  useEffect(() => {
    const fetchLogo = async () => {
      try {
        const details = await getCachedDetails(mediaType, movie.id);
        if (!details) return;
        const logo = extractLogoFromDetails(details);
        if (logo) setLogoPath(logo);
      } catch {}
    };
    if (!logoPath) fetchLogo();
  }, [movie.id, mediaType, logoPath]);

  // Buscar detalhes ao hover
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const details = await getCachedDetails(mediaType, movie.id);
        if (!details) return;
        const movieGenres = extractGenres(details);
        if (movieGenres.length > 0) setGenres(movieGenres);
        const rating = extractAgeRating(details, mediaType);
        setAgeRating(rating);
        if (mediaType === 'tv' && details.number_of_episodes) setEpisodes(details.number_of_episodes);
      } catch {}
    };
    if (isHovered && genres.length === 0) fetchDetails();
  }, [isHovered, movie.id, mediaType, genres.length]);

  // const isInList = has(movie.id); // Comentado - descomentar quando usar useListBinding
  const isInList = false; // Valor padrão temporário (integração Supabase desativada)

  // Verificar se tem URL real
  const hasRealUrl = movie.url && movie.url.trim() !== '';

  return (
    <div
      className="relative group cursor-pointer touch-manipulation"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative rounded-md overflow-hidden shadow-lg transition-all duration-300">
        <div
          className="relative bg-[#141414] overflow-hidden"
          style={{ width: '244px', height: '137px' }}
          onClick={onClick}
        >
          <OptimizedImage
            src={getImageUrl(movie.backdrop_path || movie.poster_path, 'w780')}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            quality={75}
            width={244}
            height={137}
          />
          {logoPath && (
            <div className="absolute top-1 md:top-2 left-1 md:left-2 max-w-[40%]">
              <img
                src={getImageUrl(logoPath, 'w300')}
                alt={`${title} logo`}
                className="w-full h-auto max-h-6 md:max-h-12 object-contain drop-shadow-lg"
              />
            </div>
          )}
          {hasRealUrl && (
            <div className="absolute bottom-2 right-2 px-2 py-1 bg-green-600 text-white text-xs font-bold rounded">
              Disponível no RedFlix
            </div>
          )}
        </div>
      </div>

      {isHovered && (
        <div
          className="absolute top-0 left-1/2 transform -translate-x-1/2 z-50 animate-in fade-in zoom-in duration-300"
          style={{ transformOrigin: 'center top', width: '317px' }}
        >
          <div className="bg-[#181818] rounded-lg overflow-hidden shadow-2xl border-2 border-gray-700">
            <div className="relative aspect-[16/9] overflow-hidden">
              <OptimizedImage
                src={getImageUrl(movie.backdrop_path || movie.poster_path, 'w780')}
                alt={title}
                className="w-full h-full object-cover"
                quality={85}
                width={780}
                height={439}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />
            </div>

            <div className="p-5">
              {logoPath ? (
                <div className="flex items-center justify-start mb-4">
                  <img
                    src={getImageUrl(logoPath, 'w500')}
                    alt={`${title} logo`}
                    className="max-w-[60%] h-auto max-h-16 object-contain"
                  />
                </div>
              ) : (
                <h3 className="text-white text-xl font-bold mb-4 line-clamp-2">{title}</h3>
              )}

              {/* Botões de ação */}
              <div className="flex items-center gap-2 mb-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onClick?.();
                  }}
                  className="bg-white hover:bg-gray-200 text-black px-6 py-2 rounded-full flex items-center gap-2 font-bold transition-all"
                  disabled={!hasRealUrl}
                  title={hasRealUrl ? 'Assistir agora' : 'Link não disponível'}
                >
                  <Play className="w-5 h-5" fill="currentColor" />
                  <span>Assistir</span>
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    isInList ? remove(movie.id) : add(movie.id);
                  }}
                  className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all ${
                    isInList
                      ? 'border-white bg-white hover:bg-gray-200'
                      : 'border-gray-400 hover:border-white bg-[#2a2a2a] hover:bg-[#3a3a3a]'
                  }`}
                  title={isInList ? 'Remover da Minha Lista' : 'Adicionar à Minha Lista'}
                >
                  {isInList ? (
                    <svg className="w-5 h-5 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  ) : (
                    <Plus className="w-5 h-5 text-white" />
                  )}
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onLike?.();
                  }}
                  className="w-9 h-9 rounded-full border-2 border-gray-400 hover:border-white bg-[#2a2a2a] hover:bg-[#3a3a3a] flex items-center justify-center transition-all"
                  title="Gostei"
                >
                  <ThumbsUp className="w-5 h-5 text-white" />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onWatchLater?.();
                  }}
                  className="w-9 h-9 rounded-full border-2 border-gray-400 hover:border-white bg-[#2a2a2a] hover:bg-[#3a3a3a] flex items-center justify-center transition-all"
                  title="Assistir mais tarde"
                >
                  <Clock className="w-5 h-5 text-white" />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsWatched(!isWatched);
                    onMarkAsWatched?.();
                  }}
                  className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all ${
                    isWatched
                      ? 'border-green-500 bg-green-500 hover:bg-green-600'
                      : 'border-gray-400 hover:border-white bg-[#2a2a2a] hover:bg-[#3a3a3a]'
                  }`}
                  title={isWatched ? 'Marcar como não assistido' : 'Marcar como assistido'}
                >
                  <Check className={`w-5 h-5 ${isWatched ? 'text-white' : 'text-white'}`} />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onClick?.();
                  }}
                  className="w-9 h-9 rounded-full border-2 border-gray-400 hover:border-white bg-[#2a2a2a] hover:bg-[#3a3a3a] flex items-center justify-center transition-all ml-auto"
                  title="Mais informações"
                >
                  <ChevronDown className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="flex items-center gap-2 mb-3 text-sm flex-wrap">
                <span className="text-green-500 font-bold">{Math.round(movie.vote_average * 10)}% Match</span>
                {ageRating && (
                  <span className="px-2 py-0.5 border-2 border-gray-400 text-white text-xs font-bold">{ageRating}</span>
                )}
                <span className="text-gray-400 text-sm">{subtitle}</span>
                <span className="px-1.5 border border-gray-500 text-gray-400 text-xs">HD</span>
              </div>

              {genres.length > 0 && (
                <div className="flex items-center gap-2 text-sm text-white mb-3 flex-wrap">
                  {genres.slice(0, 3).map((genre, idx) => (
                    <span key={genre}>
                      {genre}
                      {idx < Math.min(genres.length, 3) - 1 && <span className="mx-1.5 text-gray-500">•</span>}
                    </span>
                  ))}
                </div>
              )}

              {movie.overview && <p className="text-gray-400 text-sm mb-3 line-clamp-3">{movie.overview}</p>}

              {hasRealUrl && (
                <p className="text-green-500 text-xs font-bold mb-2">
                  {title} - Disponível no RedFlix
                </p>
              )}

              {mediaType === 'tv' && episodes > 0 && (
                <p className="text-gray-400 text-xs mb-2">{episodes} episódio{episodes > 1 ? 's' : ''}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
