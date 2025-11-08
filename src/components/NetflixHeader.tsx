import { useState, useEffect } from 'react';
import { SearchIcon, BellIcon, ChevronDownIcon, UserIcon, MenuIcon, XIcon } from './Icons';
import redflixLogo from 'figma:asset/0fd04bd0f4dd3d36db506b272ad022b23cf78263.png';
// import { useSupabaseBinding } from "../utils/supabaseBindings"; // ✅ Integração Supabase (comentado temporariamente)

interface NetflixHeaderProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  onSearchClick: () => void;
  onProfileClick?: () => void;
  currentUser?: { name: string; avatar?: string } | null;
}

export function NetflixHeader({
  activeCategory,
  onCategoryChange,
  onSearchClick,
  onProfileClick,
  currentUser
}: NetflixHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // ✅ Hook Supabase - busca nome e avatar do usuário logado (comentado temporariamente)
  // Descomentar quando a API do Supabase estiver configurada corretamente
  /*
  const { data: perfil, loading: perfilLoading } = useSupabaseBinding({
    key: "perfil_atual",
    defaultValue: { nome: "Visitante", avatar_url: "" }
  });
  */
  
  // Usar dados do prop currentUser por enquanto
  const perfil = currentUser ? { nome: currentUser.name, avatar_url: currentUser.avatar || '' } : { nome: 'Visitante', avatar_url: '' };
  const perfilLoading = false;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Início', value: 'home' },
    { label: 'Séries', value: 'Séries' },
    { label: 'Filmes', value: 'Filmes' },
    { label: 'Bombando', value: 'bombando' },
    { label: 'Navegar por idiomas', value: 'languages' },
    { label: 'Canais', value: 'canais' },
    { label: 'Futebol', value: 'futebol' },
    { label: 'Minha lista', value: 'my-list' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black/80 to-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-4 md:px-12 h-16 md:h-[68px]">
          {/* Logo + Menu */}
          <div className="flex items-center gap-3 md:gap-10">
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="lg:hidden text-white p-1"
              aria-label="Menu"
            >
              {showMobileMenu ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>

            <img
              src={redflixLogo}
              alt="RedFlix"
              className="h-6 md:h-8 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => onCategoryChange('redflix-originals')}
              title="RedFlix Originais"
            />

            <nav className="hidden lg:flex items-center gap-5">
              {menuItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => onCategoryChange(item.value)}
                  className={`text-sm transition-colors ${
                    activeCategory === item.value
                      ? 'text-white font-semibold'
                      : 'text-gray-300 hover:text-gray-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-3 md:gap-6">
            <button
              onClick={onSearchClick}
              className="text-white hover:text-gray-300 transition-colors"
              aria-label="Buscar"
            >
              <SearchIcon className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            <button
              onClick={() => onCategoryChange('kids')}
              className="hidden md:block text-white hover:text-gray-300 text-sm font-medium"
            >
              Infantil
            </button>

            <button
              className="hidden sm:block text-white hover:text-gray-300 relative"
              aria-label="Notificações"
            >
              <BellIcon className="w-5 h-5 md:w-6 md:h-6" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#E50914] rounded-full"></span>
            </button>

            {/* Perfil com dados do Supabase */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-1 md:gap-2 group"
              >
                {perfilLoading ? (
                  <div className="w-7 h-7 md:w-8 md:h-8 bg-gray-600 animate-pulse rounded"></div>
                ) : perfil?.avatar_url ? (
                  <img
                    src={perfil.avatar_url}
                    alt={perfil.nome}
                    className="w-7 h-7 md:w-8 md:h-8 rounded"
                  />
                ) : (
                  <div className="w-7 h-7 md:w-8 md:h-8 bg-[#E50914] rounded flex items-center justify-center">
                    <UserIcon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </div>
                )}
                <ChevronDownIcon className="hidden md:block w-4 h-4 text-white group-hover:rotate-180 transition-transform" />
              </button>

              {/* Dropdown Perfil */}
              {showProfileMenu && (
                <div className="absolute right-0 top-full mt-4 w-56 bg-black/95 border border-gray-700 rounded py-2 shadow-xl">
                  <div className="px-4 py-2 text-sm text-gray-400 border-b border-gray-700">
                    Olá, <span className="text-white font-medium">{perfil?.nome}</span>
                  </div>
                  <button
                    onClick={() => {
                      onCategoryChange('my-profile');
                      setShowProfileMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-white hover:bg-white/10 text-sm"
                  >
                    👤 Meu Perfil
                  </button>
                  <button
                    onClick={() => {
                      onCategoryChange('user-dashboard');
                      setShowProfileMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-white hover:bg-white/10 text-sm"
                  >
                    📊 Dashboard
                  </button>
                  <div className="border-t border-gray-700 my-2"></div>
                  <div className="px-4 py-1 text-xs text-gray-400 font-semibold">MINHA ÁREA</div>
                  <button
                    onClick={() => {
                      onCategoryChange('my-list');
                      setShowProfileMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-white hover:bg-white/10 text-sm"
                  >
                    📋 Minha Lista
                  </button>
                  <button
                    onClick={() => {
                      onCategoryChange('continue-watching');
                      setShowProfileMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-white hover:bg-white/10 text-sm"
                  >
                    ▶️ Continue Assistindo
                  </button>
                  <button
                    onClick={() => {
                      onCategoryChange('favorites');
                      setShowProfileMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-white hover:bg-white/10 text-sm"
                  >
                    ❤️ Favoritos
                  </button>
                  <button
                    onClick={() => {
                      onCategoryChange('history');
                      setShowProfileMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-white hover:bg-white/10 text-sm"
                  >
                    📜 Histórico
                  </button>
                  <div className="border-t border-gray-700 my-2"></div>
                  <button
                    onClick={() => {
                      onCategoryChange('account-settings');
                      setShowProfileMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-white hover:bg-white/10 text-sm"
                  >
                    ⚙️ Conta
                  </button>
                  <button
                    onClick={onProfileClick}
                    className="w-full px-4 py-2 text-left text-white hover:bg-white/10 text-sm"
                  >
                    🚪 Sair
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/80 backdrop-blur-sm"
          onClick={() => setShowMobileMenu(false)}
        >
          <div
            className="fixed left-0 top-16 bottom-0 w-72 bg-[#141414] shadow-xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col p-4">
              {menuItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => {
                    onCategoryChange(item.value);
                    setShowMobileMenu(false);
                  }}
                  className={`text-left py-3 px-4 rounded-lg transition-all ${
                    activeCategory === item.value
                      ? 'bg-[#E50914] text-white font-semibold'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  onCategoryChange('kids');
                  setShowMobileMenu(false);
                }}
                className={`text-left py-3 px-4 rounded-lg transition-all ${
                  activeCategory === 'kids'
                    ? 'bg-[#E50914] text-white font-semibold'
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                Infantil
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
