# 🔗 Guia Completo de Data Bindings com Supabase

## 📋 Índice

1. [Introdução](#introdução)
2. [Instalação e Setup](#instalação-e-setup)
3. [Hooks Disponíveis](#hooks-disponíveis)
4. [Exemplos Práticos](#exemplos-práticos)
5. [API Completa](#api-completa)
6. [Melhores Práticas](#melhores-práticas)
7. [Troubleshooting](#troubleshooting)

---

## 🎯 Introdução

O sistema de **Data Bindings** do RedFlix permite conectar componentes React ao Supabase de forma simples e automática, com:

✅ **Cache automático** em memória  
✅ **TypeScript completo** com type-safety  
✅ **Real-time sync** opcional  
✅ **Fallback** automático  
✅ **API simplificada** para casos comuns  
✅ **Zero configuração** necessária  

---

## 🚀 Instalação e Setup

### Pré-requisitos

- Supabase configurado (`/utils/supabase/info.tsx`)
- Servidor Hono rodando (`/supabase/functions/server/index.tsx`)
- Tabela `kv_store_2363f5d6` criada

### Como Usar

Basta importar o hook desejado:

```tsx
import { useSupabaseBinding } from '../utils/supabaseBindings';
```

**Pronto!** Não precisa de configuração adicional.

---

## 🎣 Hooks Disponíveis

### 1. `useSupabaseBinding<T>` - Hook Principal

Para qualquer tipo de dado (string, number, object, array, etc).

```tsx
const { data, loading, update, refresh } = useSupabaseBinding({
  key: 'minha_chave',
  defaultValue: 'valor_padrão'
});
```

### 2. `useCounterBinding` - Contador

Para números com increment/decrement.

```tsx
const { count, increment, decrement, reset } = useCounterBinding('contador', 0);
```

### 3. `useListBinding<T>` - Listas/Arrays

Para arrays com add/remove/update.

```tsx
const { items, addItem, removeItem, updateItem } = useListBinding('lista', []);
```

### 4. `useConfigBinding<T>` - Configurações/Objetos

Para objetos com update por campo.

```tsx
const { config, updateConfig, resetConfig } = useConfigBinding('config', {
  tema: 'dark',
  idioma: 'pt'
});
```

### 5. `useToggleBinding` - Boolean/Toggle

Para booleanos com toggle/enable/disable.

```tsx
const { enabled, toggle, enable, disable } = useToggleBinding('premium', false);
```

---

## 💡 Exemplos Práticos

### Exemplo 1: Nome do Usuário

```tsx
function UserProfile() {
  const { data: username, loading, update } = useSupabaseBinding({
    key: 'user_name',
    defaultValue: 'Visitante'
  });

  return (
    <div>
      {loading ? (
        <span>Carregando...</span>
      ) : (
        <h1>Olá, {username}!</h1>
      )}
      <button onClick={() => update('Novo Nome')}>
        Mudar Nome
      </button>
    </div>
  );
}
```

### Exemplo 2: Contador de Likes

```tsx
function LikeButton({ movieId }: { movieId: number }) {
  const { count, increment } = useCounterBinding(`likes_${movieId}`, 0);

  return (
    <button onClick={() => increment()}>
      ❤️ {count} Likes
    </button>
  );
}
```

### Exemplo 3: Minha Lista de Filmes

```tsx
interface Movie {
  id: number;
  title: string;
}

function MyList() {
  const { items: movies, addItem, removeItem } = useListBinding<Movie>(
    'my_movie_list',
    []
  );

  const addMovie = async (movie: Movie) => {
    await addItem(movie);
  };

  return (
    <div>
      <h2>Minha Lista ({movies.length})</h2>
      {movies.map((movie, index) => (
        <div key={movie.id}>
          {movie.title}
          <button onClick={() => removeItem(index)}>Remover</button>
        </div>
      ))}
    </div>
  );
}
```

### Exemplo 4: Configurações do Usuário

```tsx
interface Settings {
  theme: 'dark' | 'light';
  language: 'pt' | 'en';
  notifications: boolean;
}

function SettingsPage() {
  const { config, updateConfig } = useConfigBinding<Settings>(
    'user_settings',
    {
      theme: 'dark',
      language: 'pt',
      notifications: true
    }
  );

  return (
    <div>
      <select 
        value={config.theme}
        onChange={(e) => updateConfig('theme', e.target.value as 'dark' | 'light')}
      >
        <option value="dark">Escuro</option>
        <option value="light">Claro</option>
      </select>

      <label>
        <input
          type="checkbox"
          checked={config.notifications}
          onChange={(e) => updateConfig('notifications', e.target.checked)}
        />
        Notificações
      </label>
    </div>
  );
}
```

### Exemplo 5: Modo Premium (Toggle)

```tsx
function PremiumToggle() {
  const { enabled, toggle } = useToggleBinding('premium_mode', false);

  return (
    <div>
      <h2>Status: {enabled ? '👑 PREMIUM' : '🔒 Gratuito'}</h2>
      <button onClick={() => toggle()}>
        {enabled ? 'Desativar' : 'Ativar'} Premium
      </button>
    </div>
  );
}
```

### Exemplo 6: Real-time (Atualização Automática)

```tsx
function NotificationBadge() {
  const { data: count } = useSupabaseBinding({
    key: 'notifications_count',
    defaultValue: 0,
    realtime: true,  // ⚡ Real-time habilitado!
    pollingInterval: 3000,  // Atualiza a cada 3 segundos
    onChange: (newCount) => {
      console.log('Novas notificações:', newCount);
    }
  });

  return (
    <div className="badge">
      🔔 {count}
    </div>
  );
}
```

---

## 📚 API Completa

### `useSupabaseBinding<T>(options)`

#### Options

| Propriedade | Tipo | Default | Descrição |
|------------|------|---------|-----------|
| `key` | `string` | **required** | Chave única no KV Store |
| `defaultValue` | `T` | **required** | Valor padrão/inicial |
| `enableCache` | `boolean` | `true` | Habilitar cache em memória |
| `cacheTime` | `number` | `300000` | Tempo de cache (ms) |
| `realtime` | `boolean` | `false` | Habilitar sync em tempo real |
| `pollingInterval` | `number` | `5000` | Intervalo de polling (ms) |
| `onChange` | `(data: T) => void` | - | Callback quando dados mudam |
| `onError` | `(error: Error) => void` | - | Callback para erros |

#### Retorno

| Propriedade | Tipo | Descrição |
|------------|------|-----------|
| `data` | `T` | Dados atuais |
| `loading` | `boolean` | Se está carregando |
| `error` | `Error \| null` | Erro se houver |
| `source` | `'supabase' \| 'cache' \| 'default'` | Fonte dos dados |
| `update` | `(newData: T) => Promise<void>` | Atualizar dados |
| `refresh` | `() => Promise<void>` | Recarregar do Supabase |
| `clearCache` | `() => void` | Limpar cache local |

### `useCounterBinding(key, initialValue?)`

```tsx
const {
  count: number,           // Valor atual
  loading: boolean,        // Se está carregando
  increment: (amount?: number) => Promise<void>,  // Incrementar
  decrement: (amount?: number) => Promise<void>,  // Decrementar
  reset: () => Promise<void>,                     // Resetar
  setValue: (value: number) => Promise<void>      // Definir valor
} = useCounterBinding(key, 0);
```

### `useListBinding<T>(key, defaultValue?)`

```tsx
const {
  items: T[],                              // Array atual
  loading: boolean,                        // Se está carregando
  addItem: (item: T) => Promise<void>,     // Adicionar item
  removeItem: (index: number) => Promise<void>,  // Remover item
  updateItem: (index: number, newItem: T) => Promise<void>,  // Atualizar item
  clear: () => Promise<void>,              // Limpar lista
  setItems: (items: T[]) => Promise<void>  // Definir lista
} = useListBinding<T>(key, []);
```

### `useConfigBinding<T>(key, defaultValue)`

```tsx
const {
  config: T,                                     // Objeto atual
  loading: boolean,                              // Se está carregando
  updateConfig: (field: keyof T, value: T[field]) => Promise<void>,  // Atualizar campo
  resetConfig: () => Promise<void>,              // Resetar config
  setConfig: (config: T) => Promise<void>        // Definir config
} = useConfigBinding<T>(key, defaultConfig);
```

### `useToggleBinding(key, defaultValue?)`

```tsx
const {
  enabled: boolean,                // Valor atual
  loading: boolean,                // Se está carregando
  toggle: () => Promise<void>,     // Alternar valor
  enable: () => Promise<void>,     // Habilitar (true)
  disable: () => Promise<void>,    // Desabilitar (false)
  setValue: (value: boolean) => Promise<void>  // Definir valor
} = useToggleBinding(key, false);
```

---

## 🎯 Melhores Práticas

### 1. Use Chaves Descritivas

```tsx
// ✅ BOM
useSupabaseBinding({ key: 'user_preferences_theme', ... })
useCounterBinding('movie_123_likes')

// ❌ EVITE
useSupabaseBinding({ key: 'data', ... })
useCounterBinding('x')
```

### 2. Defina Valores Padrão Apropriados

```tsx
// ✅ BOM - Valor padrão que faz sentido
const { data: username } = useSupabaseBinding({
  key: 'username',
  defaultValue: 'Visitante'  // 👍 Mostra algo útil
});

// ❌ EVITE - Valor que pode quebrar a UI
const { data: username } = useSupabaseBinding({
  key: 'username',
  defaultValue: ''  // 👎 Pode causar UI vazia
});
```

### 3. Use o Hook Especializado Apropriado

```tsx
// ✅ BOM - Hook especializado
const { count, increment } = useCounterBinding('likes');

// ❌ EVITE - Hook genérico para caso específico
const { data: count, update } = useSupabaseBinding({
  key: 'likes',
  defaultValue: 0
});
await update(count + 1);  // Mais verboso
```

### 4. Trate Loading e Errors

```tsx
function MovieCard() {
  const { data: movie, loading, error } = useSupabaseBinding({
    key: 'movie_featured',
    defaultValue: null
  });

  if (loading) return <Skeleton />;
  if (error) return <ErrorMessage error={error} />;
  if (!movie) return <EmptyState />;

  return <div>{movie.title}</div>;
}
```

### 5. Use Real-time com Moderação

```tsx
// ✅ BOM - Real-time para dados críticos
const { data: liveCount } = useSupabaseBinding({
  key: 'live_viewers_count',
  defaultValue: 0,
  realtime: true,
  pollingInterval: 5000  // A cada 5 segundos
});

// ❌ EVITE - Real-time para dados estáticos
const { data: userBio } = useSupabaseBinding({
  key: 'user_bio',
  defaultValue: '',
  realtime: true  // ❌ Desnecessário
});
```

### 6. Agrupe Configurações Relacionadas

```tsx
// ✅ BOM - Um objeto com todas as configurações
const { config, updateConfig } = useConfigBinding('user_settings', {
  theme: 'dark',
  language: 'pt',
  notifications: true,
  autoplay: false
});

// ❌ EVITE - Múltiplos bindings para dados relacionados
const { data: theme } = useSupabaseBinding({ key: 'theme', ... });
const { data: language } = useSupabaseBinding({ key: 'language', ... });
const { data: notifications } = useSupabaseBinding({ key: 'notifications', ... });
// ❌ 3 requisições em vez de 1!
```

---

## 🐛 Troubleshooting

### Problema: Dados não estão salvando

**Causa:** Servidor não está rodando ou URL incorreta.

**Solução:**
```bash
# Verificar se o servidor está rodando
curl https://glnmajvrxdwfyedsuaxx.supabase.co/functions/v1/make-server-2363f5d6/health

# Ver logs no console
console.log('Server URL:', `https://${projectId}.supabase.co/functions/v1/make-server-2363f5d6`);
```

### Problema: Cache não está funcionando

**Causa:** Cache desabilitado ou tempo muito curto.

**Solução:**
```tsx
const { data } = useSupabaseBinding({
  key: 'mykey',
  defaultValue: null,
  enableCache: true,        // ✅ Habilitar cache
  cacheTime: 5 * 60 * 1000  // ✅ 5 minutos
});
```

### Problema: Componente não atualiza

**Causa:** State não está sendo atualizado corretamente.

**Solução:**
```tsx
// ✅ Use o método update
const { data, update } = useSupabaseBinding({ ... });
await update(newValue);  // Atualiza state + Supabase

// ❌ NÃO tente mudar data diretamente
data = newValue;  // Isso não vai funcionar!
```

### Problema: Muitas requisições

**Causa:** Real-time com intervalo muito curto ou múltiplos componentes.

**Solução:**
```tsx
// ✅ Intervalo razoável
realtime: true,
pollingInterval: 5000  // 5 segundos

// ✅ Compartilhar estado entre componentes
// Em vez de cada componente ter seu binding,
// use um binding no componente pai e passe via props
```

### Limpar Cache Manualmente

```tsx
// No componente
import { clearAllBindingsCache } from '../utils/supabaseBindings';

// Limpar todo cache
clearAllBindingsCache();

// Ou limpar cache específico
const { clearCache } = useSupabaseBinding({ ... });
clearCache();
```

### Debug no Console

```tsx
// Ver estatísticas do cache
window.redflixBindings.getCacheStats()
// { size: 5, keys: ['user_name', 'likes_123', ...] }

// Limpar todo cache
window.redflixBindings.clearCache()
```

---

## 🎓 Tutoriais Avançados

### Compartilhar Estado entre Componentes

```tsx
// contexts/UserContext.tsx
import { createContext, useContext } from 'react';
import { useSupabaseBinding } from '../utils/supabaseBindings';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const userBinding = useSupabaseBinding({
    key: 'current_user',
    defaultValue: null
  });

  return (
    <UserContext.Provider value={userBinding}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}

// Usar em qualquer componente
function Header() {
  const { data: user } = useUser();
  return <div>Olá, {user?.name}!</div>;
}
```

### Sincronizar com Local Storage

```tsx
function usePersistentBinding<T>(key: string, defaultValue: T) {
  const binding = useSupabaseBinding({
    key,
    defaultValue,
    onChange: (data) => {
      // Salvar no localStorage também
      localStorage.setItem(key, JSON.stringify(data));
    }
  });

  // Carregar do localStorage na primeira vez
  useEffect(() => {
    const cached = localStorage.getItem(key);
    if (cached && !binding.loading) {
      try {
        const parsed = JSON.parse(cached);
        binding.update(parsed);
      } catch (e) {}
    }
  }, []);

  return binding;
}
```

---

## 📊 Performance

### Cache Strategy

O sistema usa cache em **3 níveis**:

1. **Memory Cache** (5 minutos) - Mais rápido
2. **Supabase KV Store** - Fonte da verdade
3. **Default Value** - Fallback

### Otimizações Automáticas

- ✅ Deduplicação de requisições
- ✅ Throttling de updates
- ✅ Batch updates quando possível
- ✅ Lazy loading de dados

---

## 🚀 Próximos Passos

1. ✅ Adicionar suporte a WebSockets para real-time verdadeiro
2. ✅ Implementar optimistic updates
3. ✅ Adicionar middleware system
4. ✅ Suporte a transações
5. ✅ Query builder integrado

---

## 📞 Suporte

Dúvidas? Entre em contato:

- 📧 Email: suporte@redflix.com
- 💬 Discord: RedFlix Community
- 📚 Docs: https://docs.redflix.com/bindings

---

**🎬 RedFlix Platform - Data Bindings v1.0.0**

*"Conectando dados, simplificando código."*
