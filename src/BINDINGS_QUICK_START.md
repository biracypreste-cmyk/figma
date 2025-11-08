# 🚀 Quick Start - Data Bindings

## ⚡ Setup em 2 Minutos

### 1️⃣ Import
```tsx
import { useSupabaseBinding } from './utils/supabaseBindings';
```

### 2️⃣ Use
```tsx
function MyComponent() {
  const { data, loading, update } = useSupabaseBinding({
    key: 'my_data',
    defaultValue: 'inicial'
  });

  return (
    <div>
      {loading ? 'Carregando...' : data}
      <button onClick={() => update('novo valor')}>
        Atualizar
      </button>
    </div>
  );
}
```

### 3️⃣ Done! 🎉

Os dados estão **automaticamente** sincronizados com o Supabase!

---

## 📖 5 Casos de Uso Comuns

### 1. Contador de Likes
```tsx
import { useCounterBinding } from './utils/supabaseBindings';

function LikeButton() {
  const { count, increment } = useCounterBinding('likes', 0);
  
  return (
    <button onClick={() => increment()}>
      ❤️ {count}
    </button>
  );
}
```

### 2. Minha Lista
```tsx
import { useListBinding } from './utils/supabaseBindings';

function MyList() {
  const { items, addItem, removeItem } = useListBinding('movies', []);
  
  return (
    <div>
      {items.map((movie, i) => (
        <div key={i}>
          {movie.title}
          <button onClick={() => removeItem(i)}>✕</button>
        </div>
      ))}
      <button onClick={() => addItem({ title: 'Novo Filme' })}>
        Adicionar
      </button>
    </div>
  );
}
```

### 3. Configurações
```tsx
import { useConfigBinding } from './utils/supabaseBindings';

function Settings() {
  const { config, updateConfig } = useConfigBinding('settings', {
    theme: 'dark',
    language: 'pt'
  });
  
  return (
    <div>
      <select 
        value={config.theme}
        onChange={(e) => updateConfig('theme', e.target.value)}
      >
        <option value="dark">Escuro</option>
        <option value="light">Claro</option>
      </select>
    </div>
  );
}
```

### 4. Toggle/Switch
```tsx
import { useToggleBinding } from './utils/supabaseBindings';

function PremiumToggle() {
  const { enabled, toggle } = useToggleBinding('premium', false);
  
  return (
    <button onClick={() => toggle()}>
      {enabled ? '👑 Premium' : '🔒 Grátis'}
    </button>
  );
}
```

### 5. Real-time
```tsx
import { useSupabaseBinding } from './utils/supabaseBindings';

function LiveCounter() {
  const { data: viewers } = useSupabaseBinding({
    key: 'live_viewers',
    defaultValue: 0,
    realtime: true,  // ⚡ Auto-atualiza!
    pollingInterval: 3000  // A cada 3 segundos
  });
  
  return <div>👥 {viewers} assistindo agora</div>;
}
```

---

## 🎯 Hooks Disponíveis

| Hook | Uso |
|------|-----|
| `useSupabaseBinding` | Qualquer tipo de dado |
| `useCounterBinding` | Números com increment/decrement |
| `useListBinding` | Arrays com add/remove/update |
| `useConfigBinding` | Objetos com update por campo |
| `useToggleBinding` | Booleanos com toggle/enable/disable |

---

## 🔍 Cheat Sheet

### Ler Dados
```tsx
const { data } = useSupabaseBinding({ key: 'x', defaultValue: 'y' });
```

### Atualizar Dados
```tsx
const { update } = useSupabaseBinding({ ... });
await update('novo valor');
```

### Loading State
```tsx
const { loading } = useSupabaseBinding({ ... });
if (loading) return <Spinner />;
```

### Error Handling
```tsx
const { error } = useSupabaseBinding({ ... });
if (error) return <Error message={error.message} />;
```

### Refresh Manual
```tsx
const { refresh } = useSupabaseBinding({ ... });
<button onClick={refresh}>Atualizar</button>
```

### Cache Control
```tsx
// Desabilitar cache
const { data } = useSupabaseBinding({
  key: 'x',
  defaultValue: 'y',
  enableCache: false
});

// Limpar cache
const { clearCache } = useSupabaseBinding({ ... });
clearCache();
```

---

## 💡 Dicas

### ✅ Use TypeScript
```tsx
interface User {
  name: string;
  email: string;
}

const { data } = useSupabaseBinding<User>({
  key: 'user',
  defaultValue: { name: '', email: '' }
});

// data é tipado como User! 🎉
```

### ✅ Callbacks
```tsx
const { data } = useSupabaseBinding({
  key: 'notifications',
  defaultValue: 0,
  onChange: (count) => {
    console.log('Novas notificações:', count);
  },
  onError: (error) => {
    console.error('Erro:', error);
  }
});
```

### ✅ Source Tracking
```tsx
const { data, source } = useSupabaseBinding({ ... });

console.log(source);
// 'supabase' = do servidor
// 'cache' = do cache local
// 'default' = valor padrão
```

---

## 🐛 Debug

### Console
```javascript
// Ver cache
window.redflixBindings.getCacheStats()

// Limpar cache
window.redflixBindings.clearCache()
```

### Network
Abra DevTools → Network → Filtro: `make-server-2363f5d6`

---

## 📚 Documentação Completa

Veja o guia completo em: [`SUPABASE_BINDINGS_GUIDE.md`](./SUPABASE_BINDINGS_GUIDE.md)

---

## 🎯 Exemplo Completo

```tsx
import { useSupabaseBinding, useCounterBinding, useListBinding } from './utils/supabaseBindings';

function MovieCard({ movieId }: { movieId: number }) {
  // Nome do usuário
  const { data: username } = useSupabaseBinding({
    key: 'username',
    defaultValue: 'Visitante'
  });

  // Contador de likes
  const { count: likes, increment } = useCounterBinding(
    `movie_${movieId}_likes`,
    0
  );

  // Lista de favoritos
  const { items: favorites, addItem } = useListBinding(
    'my_favorites',
    []
  );

  const handleLike = async () => {
    await increment();
  };

  const handleAddToFavorites = async () => {
    await addItem({ id: movieId, addedAt: new Date().toISOString() });
  };

  return (
    <div className="movie-card">
      <h3>Olá, {username}!</h3>
      
      <button onClick={handleLike}>
        ❤️ {likes} Likes
      </button>

      <button onClick={handleAddToFavorites}>
        ⭐ Adicionar aos Favoritos
      </button>

      <div>
        Você tem {favorites.length} favoritos
      </div>
    </div>
  );
}
```

---

**🎬 RedFlix Platform - Data Bindings**

*Conecte seus componentes ao Supabase em segundos!*
