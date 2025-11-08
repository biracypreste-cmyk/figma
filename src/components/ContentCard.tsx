import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface ContentCardProps {
  item: any;
  onAddToList?: (item: any) => void;
  onLike?: (item: any) => void;
  onWatchLater?: (item: any) => void;
}

export function ContentCard({ item, onAddToList, onLike, onWatchLater }: ContentCardProps) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  const handlePlay = () => {
    navigate(`/detalhes/${item.id}`);
  };

  return (
    <div
      className="relative group transition-all hover:scale-[1.03] cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Poster */}
      <img
        src={
          item.poster_path
            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
            : "/fallback.jpg"
        }
        alt={item.title || item.name}
        className="rounded-lg shadow-lg w-full h-full object-cover"
        onClick={handlePlay}
      />

      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}
      />

      {/* Hover Card */}
      {hovered && (
        <div className="absolute bottom-0 left-0 w-full p-4 transition-all duration-300">
          <h3 className="text-white font-bold text-lg line-clamp-1 mb-2">
            {item.title || item.name}
          </h3>

          {/* Buttons */}
          <div className="flex items-center gap-2 mb-3">
            <button
              onClick={handlePlay}
              className="flex items-center gap-2 bg-white text-black font-semibold px-4 py-2 rounded hover:bg-gray-200 transition-all"
            >
              ▶ Assistir
            </button>

            <button
              onClick={() => onAddToList?.(item)}
              className="w-10 h-10 flex items-center justify-center border border-gray-400 text-white rounded-full hover:bg-white/10"
              title="Adicionar à lista"
            >
              ＋
            </button>

            <button
              onClick={() => onLike?.(item)}
              className="w-10 h-10 flex items-center justify-center border border-gray-400 text-white rounded-full hover:bg-white/10"
              title="Curtir"
            >
              ❤️
            </button>

            <button
              onClick={() => onWatchLater?.(item)}
              className="w-10 h-10 flex items-center justify-center border border-gray-400 text-white rounded-full hover:bg-white/10"
              title="Assistir depois"
            >
              ⏰
            </button>
          </div>

          {/* Info */}
          <div className="text-gray-300 text-xs flex flex-wrap gap-3">
            <span>{item.release_date?.slice(0, 4) || "—"}</span>
            {item.vote_average && (
              <span className="text-green-500 font-semibold">
                {Math.round(item.vote_average * 10)}% Match
              </span>
            )}
            <span>{item.media_type === "tv" ? "Série" : "Filme"}</span>
          </div>

          {item.overview && (
            <p className="text-gray-400 text-xs mt-2 line-clamp-3">
              {item.overview}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
