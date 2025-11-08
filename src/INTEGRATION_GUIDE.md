# 🔗 Guia de Integração - Data Bindings no RedFlix

## 📊 Sistema Criado

Foram criados **3 arquivos principais**:

1. **`/utils/supabaseBindings.ts`** - Sistema completo de bindings
2. **`/components/examples/SupabaseBindingExamples.tsx`** - Componentes de exemplo
3. **Documentação completa** - `SUPABASE_BINDINGS_GUIDE.md` e `BINDINGS_QUICK_START.md`

---

## 🚀 Como Usar em Qualquer Componente

### Exemplo 1: Adicionar Contador de Visualizações em MovieCard

**Antes:**
```tsx
// MovieCard.tsx
export function MovieCard({ movie }: { movie: Movie }) {
  return (
    <div className="movie-card">
      <img src={movie.poster} alt={movie.title} />
      <h3>{movie.title}</h3>
    </div>
  );
}
```

**Depois (com binding):**
```tsx
import { useCounterBinding } from '../utils/supabaseBindings';

export function MovieCard({ movie }: { movie: Movie }) {
  // ✨ Adicionar contador com 1 linha!
  const { count: views, increment } = useCounterBinding(`movie_${movie.id}_views`, 0);

  return (
    <div className="movie-card">
      <img 
        src={movie.poster} 
        alt={movie.title}
        onClick={() => increment()}  // Incrementa ao clicar
      />
      <h3>{movie.title}</h3>
      <div className="views">👁️ {views} visualizações</div>
    </div>
  );
}
```

### Exemplo 2: Adicionar "Minha Lista" em MovieDetails

**Antes:**
```tsx
// MovieDetails.tsx
export function MovieDetails({ movie }: { movie: Movie }) {
  return (
    <div>
      <h1>{movie.title}</h1>
      <button>Adicionar à Minha Lista</button>
    </div>
  );
}
```

**Depois (com binding):**
```tsx
import { useListBinding } from '../utils/supabaseBindings';

interface SavedMovie {
  id: number;
  title: string;
  addedAt: string;
}

export function MovieDetails({ movie }: { movie: Movie }) {
  const { items: myList, addItem, removeItem } = useListBinding<SavedMovie>(
    `user_${currentUserId}_mylist`,  // Chave única por usuário
    []
  );

  const isInList = myList.some(m => m.id === movie.id);

  const toggleList = async () => {
    if (isInList) {
      const index = myList.findIndex(m => m.id === movie.id);
      await removeItem(index);
    } else {
      await addItem({
        id: movie.id,
        title: movie.title,
        addedAt: new Date().toISOString()
      });
    }
  };

  return (
    <div>
      <h1>{movie.title}</h1>
      <button onClick={toggleList}>
        {isInList ? '✓ Na Minha Lista' : '+ Adicionar à Minha Lista'}
      </button>
      <p>Você tem {myList.length} filmes salvos</p>
    </div>
  );
}
```

### Exemplo 3: Adicionar Configurações em AccountSettings

**Antes:**
```tsx
// AccountSettings.tsx
export function AccountSettings() {
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('pt');
  
  return (
    <div>
      <select value={theme} onChange={(e) => setTheme(e.target.value)}>
        <option value="dark">Escuro</option>
        <option value="light">Claro</option>
      </select>
    </div>
  );
}
```

**Depois (com binding - persiste no Supabase):**
```tsx
import { useConfigBinding } from '../utils/supabaseBindings';

interface UserSettings {
  theme: 'dark' | 'light';
  language: 'pt' | 'en' | 'es';
  autoplay: boolean;
  quality: 'SD' | 'HD' | '4K';
}

export function AccountSettings() {
  const { config, updateConfig } = useConfigBinding<UserSettings>(
    'user_settings',
    {
      theme: 'dark',
      language: 'pt',
      autoplay: true,
      quality: 'HD'
    }
  );

  return (
    <div>
      {/* As mudanças são salvas automaticamente no Supabase! */}
      <select 
        value={config.theme} 
        onChange={(e) => updateConfig('theme', e.target.value as 'dark' | 'light')}
      >
        <option value="dark">Escuro</option>
        <option value="light">Claro</option>
      </select>

      <select 
        value={config.language}
        onChange={(e) => updateConfig('language', e.target.value as 'pt' | 'en' | 'es')}
      >
        <option value="pt">Português</option>
        <option value="en">English</option>
        <option value="es">Español</option>
      </select>

      <label>
        <input
          type="checkbox"
          checked={config.autoplay}
          onChange={(e) => updateConfig('autoplay', e.target.checked)}
        />
        Reprodução Automática
      </label>
    </div>
  );
}
```

### Exemplo 4: Modo Premium Toggle

**Antes:**
```tsx
// UserDashboard.tsx
export function UserDashboard() {
  const [isPremium, setIsPremium] = useState(false);
  
  return (
    <div>
      <h2>Status: {isPremium ? 'Premium' : 'Grátis'}</h2>
      <button onClick={() => setIsPremium(!isPremium)}>
        Alternar
      </button>
    </div>
  );
}
```

**Depois (com binding):**
```tsx
import { useToggleBinding } from '../utils/supabaseBindings';

export function UserDashboard() {
  const { enabled: isPremium, toggle } = useToggleBinding('user_premium', false);
  
  return (
    <div>
      <h2>
        Status: {isPremium ? '👑 Premium' : '🔒 Grátis'}
      </h2>
      <button onClick={() => toggle()}>
        {isPremium ? 'Cancelar' : 'Ativar'} Premium
      </button>
      
      {isPremium && (
        <div className="premium-features">
          <h3>Benefícios Ativos:</h3>
          <ul>
            <li>✅ Sem anúncios</li>
            <li>✅ Qualidade 4K</li>
            <li>✅ Downloads ilimitados</li>
            <li>✅ 4 telas simultâneas</li>
          </ul>
        </div>
      )}
    </div>
  );
}
```

### Exemplo 5: Real-time Notifications Badge

```tsx
import { useSupabaseBinding } from '../utils/supabaseBindings';

export function NotificationBell() {
  const { data: count, loading } = useSupabaseBinding({
    key: 'user_notifications_unread',
    defaultValue: 0,
    realtime: true,  // ⚡ Auto-atualiza!
    pollingInterval: 5000,  // A cada 5 segundos
    onChange: (newCount) => {
      // Mostrar notificação quando receber nova
      if (newCount > count) {
        toast.info(`Você tem ${newCount - count} nova(s) notificação(ões)`);
      }
    }
  });

  return (
    <button className="notification-bell">
      🔔
      {count > 0 && (
        <span className="badge">{count}</span>
      )}
    </button>
  );
}
```

---

## 🎯 Casos de Uso Recomendados

### ✅ Perfeito para:

1. **Preferências do Usuário** (tema, idioma, autoplay)
2. **Minha Lista / Favoritos** (filmes salvos, likes)
3. **Contadores** (visualizações, likes, shares)
4. **Estados Simples** (modo premium, notificações)
5. **Continue Assistindo** (progresso de filmes/séries)
6. **Histórico de Visualização**
7. **Configurações de Perfil**
8. **Filtros Salvos** (gêneros favoritos, etc)

### ❌ Evite para:

1. **Dados muito grandes** (use a API normal do Supabase)
2. **Buscas complexas** (use queries SQL)
3. **Dados relacionais** (use tables normais)
4. **Transações críticas** (use transações SQL)

---

## 📁 Estrutura de Chaves Recomendada

```
user_<userId>_settings          # Configurações do usuário
user_<userId>_mylist             # Minha Lista
user_<userId>_history            # Histórico
user_<userId>_favorites          # Favoritos
user_<userId>_premium            # Status premium
user_<userId>_notifications      # Notificações

movie_<movieId>_views            # Contadores de visualizações
movie_<movieId>_likes            # Likes do filme
movie_<movieId>_rating           # Rating médio

profile_<profileId>_settings     # Configurações do perfil
profile_<profileId>_restrictions # Restrições (kids, etc)

app_featured_content             # Conteúdo em destaque
app_announcements                # Anúncios globais
app_maintenance_mode             # Modo manutenção
```

---

## 🔧 Integração com Componentes Existentes

### 1. HeroSlider - Adicionar Visualizações

```tsx
// components/HeroSlider.tsx
import { useCounterBinding } from '../utils/supabaseBindings';

export function HeroSlider({ movies }) {
  return (
    <div className="hero-slider">
      {movies.map(movie => (
        <HeroSlide key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

function HeroSlide({ movie }) {
  const { count: views, increment } = useCounterBinding(
    `movie_${movie.id}_hero_impressions`,
    0
  );

  useEffect(() => {
    // Incrementar impressões quando slide aparecer
    increment();
  }, []);

  return (
    <div className="hero-slide">
      <h1>{movie.title}</h1>
      <p>{views.toLocaleString()} visualizações</p>
    </div>
  );
}
```

### 2. MyListPage - Conectar ao Supabase

```tsx
// components/MyListPage.tsx
import { useListBinding } from '../utils/supabaseBindings';

export function MyListPage() {
  const { items: myList, loading, removeItem } = useListBinding(
    'user_mylist',
    []
  );

  if (loading) return <Skeleton />;

  return (
    <div className="my-list-page">
      <h1>Minha Lista ({myList.length})</h1>
      <div className="grid">
        {myList.map((movie, index) => (
          <MovieCard 
            key={movie.id}
            movie={movie}
            onRemove={() => removeItem(index)}
          />
        ))}
      </div>
    </div>
  );
}
```

### 3. UserDashboard - Estatísticas

```tsx
// components/UserDashboard.tsx
import { useSupabaseBinding } from '../utils/supabaseBindings';

export function UserDashboard() {
  const { data: stats } = useSupabaseBinding({
    key: 'user_stats',
    defaultValue: {
      watchedMovies: 0,
      watchedSeries: 0,
      totalMinutes: 0,
      favoriteGenre: 'Ação'
    }
  });

  return (
    <div className="dashboard">
      <div className="stat-card">
        <h3>{stats.watchedMovies}</h3>
        <p>Filmes Assistidos</p>
      </div>
      <div className="stat-card">
        <h3>{stats.watchedSeries}</h3>
        <p>Séries Assistidas</p>
      </div>
      <div className="stat-card">
        <h3>{Math.round(stats.totalMinutes / 60)}h</h3>
        <p>Tempo Total</p>
      </div>
      <div className="stat-card">
        <h3>{stats.favoriteGenre}</h3>
        <p>Gênero Favorito</p>
      </div>
    </div>
  );
}
```

---

## 🧪 Testar os Exemplos

### Opção 1: Componente Demo Completo

```tsx
// No App.tsx, adicione temporariamente:
import { SupabaseBindingsDemoPage } from './components/examples/SupabaseBindingExamples';

// E renderize:
<SupabaseBindingsDemoPage />
```

### Opção 2: Console do Browser

```javascript
// Abra o console (F12) e teste:

// Ver cache
window.redflixBindings.getCacheStats()

// Limpar cache
window.redflixBindings.clearCache()
```

---

## 📊 Monitoramento

### Ver Dados no Supabase

1. Acesse: https://glnmajvrxdwfyedsuaxx.supabase.co
2. Vá em: Database → Tables → kv_store_2363f5d6
3. Veja todos os dados salvos com suas chaves

### Debug no Console

Todos os hooks logam automaticamente:
```
[Binding] ✅ "user_name" carregado do Supabase
[Binding] ✅ "movie_123_likes" atualizado com sucesso
[Binding] ⚠️ "xyz" não encontrado, usando valor padrão
```

---

## 🎓 Próximos Passos

1. **Integre em componentes existentes** seguindo os exemplos acima
2. **Teste a persistência** recarregando a página
3. **Monitore o Supabase** para ver os dados sendo salvos
4. **Customize as chaves** seguindo a estrutura recomendada
5. **Adicione real-time** onde faz sentido

---

## 💡 Dicas Finais

- ✅ Use chaves descritivas e únicas
- ✅ Sempre defina um `defaultValue` sensato
- ✅ Trate estados de `loading` e `error`
- ✅ Use o hook especializado apropriado
- ✅ Agrupe configurações relacionadas em um objeto
- ❌ Não abuse do real-time (só onde necessário)
- ❌ Não salve dados sensíveis sem criptografia
- ❌ Não use para dados muito grandes

---

**🎬 Sistema Completo e Pronto para Uso!**

Agora você pode conectar **qualquer componente** ao Supabase com apenas algumas linhas de código!
