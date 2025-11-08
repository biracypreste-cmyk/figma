import { ImageWithFallback } from "./figma/ImageWithFallback";
import redflixLogo from "figma:asset/0fd04bd0f4dd3d36db506b272ad022b23cf78263.png";
import backgroundImage from "figma:asset/c4223b8066da97c61f128789c252a8caf4958c77.png";

interface ProfileSelectionProps {
  onSelectProfile: () => void;
  onManageProfiles?: () => void;
  onSelectKidsProfile?: () => void;
}

export function ProfileSelection({
  onSelectProfile,
  onManageProfiles,
  onSelectKidsProfile,
}: ProfileSelectionProps) {
  return (
    <div
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-8 md:py-16"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundColor: "#000",
      }}
    >
      {/* ========================= LOGO ========================= */}
      <div className="mb-4 md:mb-8">
        <ImageWithFallback
          src={redflixLogo}
          alt="RedFlix"
          className="h-6 md:h-12 w-auto drop-shadow-lg"
        />
      </div>

      {/* ===================== MOBILE FEATURE ==================== */}
      <div className="md:hidden text-center mb-4">
        <h2 className="text-white text-xl font-bold mb-1">
          ATÉ O ÚLTIMO SAMURAI
        </h2>
        <p className="text-gray-300 text-sm">Disponível em 13 de novembro</p>
      </div>

      {/* ====================== TÍTULO ====================== */}
      <h1 className="text-white text-2xl md:text-4xl lg:text-5xl mb-6 md:mb-16 text-center font-bold">
        Escolha o seu perfil
      </h1>

      {/* ===================== PERFIS ===================== */}
      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mb-10 md:mb-16 max-w-5xl">
        {/* PERFIL PRINCIPAL */}
        <button
          onClick={onSelectProfile}
          className="group flex flex-col items-center gap-2 md:gap-4 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <div className="w-24 h-24 md:w-40 md:h-40 lg:w-[200px] lg:h-[200px] bg-[#3B82F6] rounded-lg overflow-hidden flex items-center justify-center relative border-2 md:border-4 border-transparent group-hover:border-white transition-all duration-300">
            <svg
              className="w-16 h-16 md:w-24 md:h-24 lg:w-[120px] lg:h-[120px]"
              viewBox="0 0 120 120"
              fill="none"
            >
              <circle cx="35" cy="40" r="8" fill="white" />
              <circle cx="85" cy="40" r="8" fill="white" />
              <path
                d="M 30 70 Q 60 95 90 70"
                stroke="white"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
          <span className="text-gray-400 text-sm md:text-base lg:text-lg group-hover:text-white transition">
            FABRICIO...
          </span>
        </button>

        {/* PERFIL INFANTIL */}
        <button
          onClick={onSelectKidsProfile || onSelectProfile}
          className="group flex flex-col items-center gap-2 md:gap-4 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <div
            className="w-24 h-24 md:w-40 md:h-40 lg:w-[200px] lg:h-[200px] rounded-lg overflow-hidden flex items-center justify-center relative border-2 md:border-4 border-transparent group-hover:border-white transition-all duration-300"
            style={{
              background:
                "linear-gradient(180deg, #22C55E 0%, #EAB308 20%, #EC4899 40%, #A855F7 60%, #3B82F6 100%)",
            }}
          >
            <div
              className="text-white font-black text-base md:text-2xl lg:text-4xl px-4 py-2 md:px-6 md:py-3 rounded-lg"
              style={{
                backgroundColor: "rgba(229, 9, 20, 0.9)",
                border: "2px solid white",
                textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
              }}
            >
              Infantil
            </div>
          </div>
          <span className="text-gray-400 text-sm md:text-base lg:text-lg group-hover:text-white transition">
            Infantil
          </span>
        </button>

        {/* ADICIONAR PERFIL */}
        <button
          onClick={onManageProfiles}
          className="group flex flex-col items-center gap-2 md:gap-4 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <div className="w-24 h-24 md:w-40 md:h-40 lg:w-[200px] lg:h-[200px] bg-[#404040] rounded-lg overflow-hidden flex items-center justify-center border-2 md:border-4 border-transparent group-hover:border-white transition-all duration-300">
            <svg
              className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20"
              viewBox="0 0 80 80"
              fill="none"
            >
              <circle cx="40" cy="40" r="35" fill="#1A1A1A" />
              <line
                x1="40"
                y1="20"
                x2="40"
                y2="60"
                stroke="#808080"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line
                x1="20"
                y1="40"
                x2="60"
                y2="40"
                stroke="#808080"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="text-gray-400 text-sm md:text-base lg:text-lg group-hover:text-white transition">
            Adicionar
          </span>
        </button>

        {/* EDITAR PERFIL */}
        <button
          onClick={onManageProfiles}
          className="group flex flex-col items-center gap-2 md:gap-4 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <div className="w-24 h-24 md:w-40 md:h-40 lg:w-[200px] lg:h-[200px] bg-[#404040] rounded-lg overflow-hidden flex items-center justify-center border-2 md:border-4 border-transparent group-hover:border-white transition-all duration-300">
            <svg
              className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#808080"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
            </svg>
          </div>
          <span className="text-gray-400 text-sm md:text-base lg:text-lg group-hover:text-white transition">
            Editar
          </span>
        </button>
      </div>

      {/* GERENCIAR PERFIS - Desktop */}
      <button
        onClick={onManageProfiles}
        className="hidden md:block px-6 md:px-8 py-2 md:py-3 border-2 border-gray-500 hover:border-white text-gray-400 hover:text-white text-base md:text-xl transition-all duration-300 hover:scale-105"
      >
        Gerenciar perfis
      </button>
    </div>
  );
}
