# 🎯 Exemplo Real: Integrando Data Bindings no MovieCard

## 📋 Objetivo

Adicionar funcionalidades ao **MovieCard** usando bindings do Supabase:
- ✅ Contador de visualizações
- ✅ Botão "Minha Lista" persistente
- ✅ Sistema de likes/favoritos
- ✅ Continue assistindo com progresso

---

## 🔧 Implementação Passo a Passo

### Passo 1: Importar os Hooks

```tsx
// No topo do arquivo MovieCard.tsx
import { 
  useCounterBinding, 
  useListBinding, 
  useToggleBinding,
  useSupabaseBinding 
} from '../utils/supabaseBindings';
```

### Passo 2: Adicionar Interfaces de Tipos

```tsx
interface SavedMovie {
  id: number;
  title: string;
  posterPath: string;
  addedAt: string;
}

interface WatchProgress {
  movieId: number;
  currentTime: number;
  duration: number;
  lastWatched: string;
}
```

### Passo 3: Implementar no Componente

```tsx
export function MovieCard({ 
  movie, 
  onClick, 
  userId = 'guest'  // ID do usuário atual
}: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // ==========================================
  // 🔗 DATA BINDINGS
  // ==========================================

  // 1. Contador de Visualizações (global)
  const { count: views, increment: incrementViews } = useCounterBinding(
    `movie_${movie.id}_views`,
    0
  );

  // 2. Minha Lista (por usuário)
  const { items: myList, addItem, removeItem } = useListBinding<SavedMovie>(
    `user_${userId}_mylist`,
    []
  );

  // 3. Favoritos/Likes (por usuário)
  const { enabled: isLiked, toggle: toggleLike } = useToggleBinding(
    `user_${userId}_liked_${movie.id}`,
    false
  );

  // 4. Continue Assistindo (por usuário)
  const { data: progress, update: updateProgress } = useSupabaseBinding<WatchProgress | null>({
    key: `user_${userId}_progress_${movie.id}`,
    defaultValue: null
  });

  // 5. Contador de Likes Global
  const { count: likes, increment: incrementLikes, decrement: decrementLikes } = useCounterBinding(
    `movie_${movie.id}_likes`,
    0
  );

  // ==========================================
  // 🎬 HANDLERS
  // ==========================================

  const handleMovieClick = async () => {
    // Incrementar visualizações
    await incrementViews();
    
    // Abrir filme
    onClick?.();
  };

  const handleAddToList = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    const movieInList = myList.find(m => m.id === movie.id);
    
    if (movieInList) {
      // Remover da lista
      const index = myList.findIndex(m => m.id === movie.id);
      await removeItem(index);
      toast('Removido da Minha Lista');
    } else {
      // Adicionar à lista
      await addItem({
        id: movie.id,
        title: movie.title || movie.name || '',
        posterPath: movie.poster_path || '',
        addedAt: new Date().toISOString()
      });
      toast.success('Adicionado à Minha Lista');
    }
  };

  const handleLikeClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (isLiked) {
      await decrementLikes();
    } else {
      await incrementLikes();
    }
    
    await toggleLike();
    
    toast(isLiked ? 'Curtida removida' : '❤️ Curtiu!');
  };

  const handleWatchProgress = async (currentTime: number, duration: number) => {
    await updateProgress({
      movieId: movie.id,
      currentTime,
      duration,
      lastWatched: new Date().toISOString()
    });
  };

  // ==========================================
  // 🎨 COMPUTED VALUES
  // ==========================================

  const isInMyList = myList.some(m => m.id === movie.id);
  const watchPercentage = progress 
    ? Math.round((progress.currentTime / progress.duration) * 100)
    : 0;

  // ==========================================
  // 📊 RENDER
  // ==========================================

  return (
    <div
      className="relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* CARD NORMAL */}
      <div className="relative rounded-md overflow-hidden" onClick={handleMovieClick}>
        {/* Imagem */}
        <img
          src={getImageUrl(movie.backdrop_path || movie.poster_path, 'w780')}
          alt={movie.title || movie.name || ''}
          className="w-full h-full object-cover"
        />

        {/* Badge de Visualizações */}
        <div className="absolute top-2 left-2 bg-black/70 px-2 py-1 rounded text-xs text-white">
          👁️ {views.toLocaleString()}
        </div>

        {/* Badge de Likes */}
        <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-white">
          ❤️ {likes}
        </div>

        {/* Progress Bar (Continue Assistindo) */}
        {progress && watchPercentage > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-600">
            <div 
              className="h-full bg-[#E50914]" 
              style={{ width: `${watchPercentage}%` }}
            />
          </div>
        )}
      </div>

      {/* EXPANDED HOVER CARD */}
      {isHovered && (
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 z-50">
          <div className="bg-[#181818] rounded-lg overflow-hidden shadow-2xl">
            {/* Imagem */}
            <div className="relative">
              <img
                src={getImageUrl(movie.backdrop_path || movie.poster_path, 'w780')}
                alt={movie.title || movie.name || ''}
                className="w-full"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] to-transparent" />
            </div>

            {/* Content */}
            <div className="p-4">
              {/* Logo/Title */}
              <h3 className="text-white text-lg font-bold mb-3">
                {movie.title || movie.name}
              </h3>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 mb-3">
                {/* Play Button */}
                <button 
                  onClick={handleMovieClick}
                  className="bg-white hover:bg-gray-200 text-black px-4 py-1.5 rounded-full flex items-center gap-1 text-sm font-bold"
                >
                  ▶️ {progress ? 'Continuar' : 'Assistir'}
                </button>

                {/* Add to List */}
                <button
                  onClick={handleAddToList}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                    isInMyList 
                      ? 'border-white bg-white' 
                      : 'border-gray-400 hover:border-white bg-[#2a2a2a]'
                  }`}
                  title={isInMyList ? 'Remover da Lista' : 'Adicionar à Lista'}
                >
                  {isInMyList ? '✓' : '+'}
                </button>

                {/* Like Button */}
                <button
                  onClick={handleLikeClick}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                    isLiked
                      ? 'border-[#E50914] bg-[#E50914]'
                      : 'border-gray-400 hover:border-white bg-[#2a2a2a]'
                  }`}
                  title={isLiked ? 'Remover Curtida' : 'Curtir'}
                >
                  ❤️
                </button>
              </div>

              {/* Stats Row */}
              <div className="flex items-center gap-3 mb-2 text-xs">
                <span className="text-green-500 font-bold">
                  {Math.round(movie.vote_average * 10)}% Match
                </span>
                
                <span className="text-white">
                  {movie.release_date?.split('-')[0] || movie.first_air_date?.split('-')[0]}
                </span>

                {progress && (
                  <span className="text-yellow-500">
                    {watchPercentage}% assistido
                  </span>
                )}
              </div>

              {/* Counters */}
              <div className="flex items-center gap-4 text-xs text-gray-400">
                <span>👁️ {views.toLocaleString()} visualizações</span>
                <span>❤️ {likes} curtidas</span>
              </div>

              {/* Overview */}
              {movie.overview && (
                <p className="text-gray-400 text-sm mt-3 line-clamp-3">
                  {movie.overview}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
```

---

## 🎯 Resultado

Com essa implementação, o MovieCard agora tem:

### ✅ Funcionalidades Implementadas

1. **Contador de Visualizações Global**
   - Incrementa cada vez que o filme é aberto
   - Mostra total de views no badge
   - Persiste no Supabase

2. **Minha Lista por Usuário**
   - Adicionar/remover com um clique
   - Lista sincronizada entre dispositivos
   - Toast notifications de feedback

3. **Sistema de Likes**
   - Toggle like/unlike
   - Contador global de likes
   - Estado visual do botão

4. **Continue Assistindo**
   - Salva progresso da reprodução
   - Mostra barra de progresso
   - Botão "Continuar" aparece automaticamente

### 📊 Dados Salvos no Supabase

```javascript
// Estrutura das chaves criadas:
{
  // Global (todos os usuários)
  "movie_123_views": 1547,
  "movie_123_likes": 234,
  
  // Por usuário
  "user_user1_mylist": [
    { id: 123, title: "Filme X", posterPath: "/abc.jpg", addedAt: "2024-..." }
  ],
  "user_user1_liked_123": true,
  "user_user1_progress_123": {
    movieId: 123,
    currentTime: 1230,
    duration: 5400,
    lastWatched: "2024-..."
  }
}
```

---

## 🚀 Testando

### 1. Teste Básico

```tsx
// Renderize um MovieCard
<MovieCard 
  movie={someMovie} 
  onClick={handleClick}
  userId="test_user_1"
/>
```

### 2. Verifique o Console

```
[Binding] ✅ "movie_123_views" carregado do Supabase
[Binding] ✅ "user_test_user_1_mylist" carregado do Supabase
[Binding] ✅ "movie_123_views" atualizado com sucesso
```

### 3. Verifique no Supabase

1. Abra: https://glnmajvrxdwfyedsuaxx.supabase.co
2. Vá em: Database → kv_store_2363f5d6
3. Veja os dados sendo salvos em tempo real

---

## 🔄 Sincronização Entre Dispositivos

O sistema já suporta sincronização automática:

```tsx
// Dispositivo 1 (Desktop)
// Adiciona filme à lista
await addItem(movie);

// Dispositivo 2 (Mobile) - 5 segundos depois
// Hook recarrega automaticamente do Supabase
const { items } = useListBinding('user_test_user_1_mylist', []);
// items agora inclui o filme adicionado no desktop!
```

Para habilitar **real-time** (atualização instantânea):

```tsx
const { items } = useListBinding({
  key: 'user_test_user_1_mylist',
  defaultValue: [],
  realtime: true,  // ⚡ Atualização a cada 5 segundos
  onChange: (newItems) => {
    console.log('Lista atualizada:', newItems);
  }
});
```

---

## 💡 Expansões Possíveis

### 1. Compartilhar Lista com Amigos

```tsx
const { items: sharedList, addItem } = useListBinding(
  `shared_list_${groupId}`,  // Lista compartilhada
  []
);
```

### 2. Histórico de Visualização

```tsx
interface ViewHistory {
  movieId: number;
  watchedAt: string;
  watchDuration: number;
}

const { items: history, addItem } = useListBinding<ViewHistory>(
  `user_${userId}_watch_history`,
  []
);

// Ao terminar de assistir
await addItem({
  movieId: movie.id,
  watchedAt: new Date().toISOString(),
  watchDuration: duration
});
```

### 3. Recomendações Personalizadas

```tsx
const { data: preferences } = useSupabaseBinding({
  key: `user_${userId}_preferences`,
  defaultValue: {
    favoriteGenres: [],
    preferredLanguage: 'pt',
    ageRestriction: 18
  }
});

// Filtrar conteúdo baseado em preferências
const recommended = movies.filter(m => 
  m.genre_ids?.some(g => preferences.favoriteGenres.includes(g))
);
```

---

## 📈 Performance

O sistema é otimizado com:

- ✅ **Cache em memória** (5 minutos)
- ✅ **Deduplicação** de requisições
- ✅ **Lazy loading** de dados
- ✅ **Batch updates** quando possível

### Métricas Esperadas

- **Primeira carga**: ~200ms (cache miss)
- **Cargas subsequentes**: ~5ms (cache hit)
- **Updates**: ~150ms (write + cache update)
- **Real-time polling**: ~100ms (check for changes)

---

## 🎓 Conclusão

Com apenas **algumas linhas de código**, transformamos um MovieCard simples em um componente completo e inteligente que:

✅ Rastreia métricas globais  
✅ Gerencia dados por usuário  
✅ Persiste no Supabase  
✅ Sincroniza entre dispositivos  
✅ Suporta real-time  
✅ Tem UX profissional  

**Tudo isso sem configuração complexa ou SQL manual!**

---

**🎬 Pronto para usar no RedFlix!**
