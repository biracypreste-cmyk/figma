# 📊 FONTES DE DADOS - DE ONDE CARREGA CADA PÁGINA

## 🎯 RESUMO EXECUTIVO

**IMPORTANTE:** Atualmente o sistema carrega de **DUAS fontes principais**:

1. **API TMDB** (The Movie Database) - Filmes e séries reais
2. **Links M3U** locais em `canaislink.tsx` - 71 canais brasileiros

**VOCÊ QUER:** Carregar tudo de `http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/m3u_plus`

---

## 📍 MAPA COMPLETO DAS FONTES ATUAIS

### 🏠 **PÁGINA HOME (App.tsx)**

**Arquivo:** `/App.tsx` (linha 602)

**Fonte Atual:**
```typescript
const quickContent = await quickLoadContent();
```

**O que faz:**
- Chama `quickLoadContent()` de `/utils/quickContentLoader.ts`
- Que chama `loadStaticContent()` de `/utils/staticContent.ts`
- Que tenta carregar de múltiplas fontes em cascata:

#### 🔄 Sistema de Fallback em 4 Níveis:

1. **Nível 1:** JSONs remotos do Supabase (DESABILITADO atualmente)
   - `http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/filmes.json`
   - `http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/series.json`

2. **Nível 2:** JSONs locais (se existirem)
   - `/public/data/filmes.json`
   - `/public/data/series.json`

3. **Nível 3:** API TMDB direto (ATIVO)
   - `https://api.themoviedb.org/3/trending/all/week`
   - `https://api.themoviedb.org/3/movie/popular`
   - `https://api.themoviedb.org/3/tv/popular`

4. **Nível 4:** Fallback interno hardcoded
   - 10 filmes clássicos (Shawshank, Godfather, etc.)
   - 10 séries populares (Breaking Bad, Game of Thrones, etc.)

**Resultado:** 
- ✅ Carrega filmes e séries do TMDB
- ✅ Mostra posters e info reais
- ❌ NÃO carrega do link M3U que você quer

---

### 🎬 **PÁGINA FILMES (FilmesPage.tsx)**

**Arquivo:** `/components/FilmesPage.tsx` (linha 20)

**Fonte Atual:**
```typescript
const res = await fetch(
  "https://api.themoviedb.org/3/movie/popular?language=pt-BR&page=1",
  { headers: { Authorization: `Bearer [TMDB_TOKEN]` } }
);
```

**O que carrega:**
- ✅ API TMDB direto
- ✅ Filmes populares em português
- ✅ Posters e informações reais
- ❌ NÃO usa o link M3U

---

### 📺 **PÁGINA SÉRIES (SeriesPage.tsx)**

**Arquivo:** `/components/SeriesPage.tsx`

**Fonte Atual:**
- Similar ao FilmesPage
- ✅ API TMDB: `https://api.themoviedb.org/3/tv/popular`
- ❌ NÃO usa o link M3U

---

### 📡 **PÁGINA CANAIS (ChannelsPage.tsx)**

**Arquivo:** `/components/ChannelsPage.tsx` (linha 5)

**Fonte Atual:**
```typescript
import { CANAIS_BRASILEIROS } from './canaislink';
```

**O que carrega:**
- ✅ Array hardcoded em `/components/canaislink.tsx`
- ✅ 71 canais brasileiros
- ✅ Links m3u8 reais: `http://api.cdnapp.fun:80/new_app/Q24Wb98eYc/[1-71].m3u8`
- ✅ Logos de todos os canais
- ✅ Funcionando 100%

**Este SIM usa o servidor correto!**

---

## 🔗 LINK M3U QUE VOCÊ QUER USAR

```
http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/m3u_plus
```

### 📝 O que este link provavelmente contém:

Um arquivo M3U playlist com:
- Canais de TV ao vivo
- Filmes
- Séries
- VOD (Video on Demand)

**Formato esperado:**
```m3u
#EXTM3U
#EXTINF:-1 tvg-id="" tvg-name="Globo SP HD" tvg-logo="..." group-title="ABERTOS",Globo SP HD
http://api.cdnapp.fun:80/new_app/Q24Wb98eYc/1.m3u8
#EXTINF:-1 tvg-id="" tvg-name="Vingadores" tvg-logo="..." group-title="FILMES",Vingadores
http://api.cdnapp.fun:80/new_app/Q24Wb98eYc/filme_123.m3u8
```

---

## 🛠️ ARQUIVOS RESPONSÁVEIS POR CARREGAR DADOS

### 1. **quickContentLoader.ts** (`/utils/quickContentLoader.ts`)
- **Usado por:** HOME (App.tsx)
- **O que faz:** Carrega conteúdo rápido
- **Fonte atual:** TMDB via staticContent.ts
- **Status:** ❌ NÃO usa M3U

### 2. **staticContent.ts** (`/utils/staticContent.ts`)
- **Usado por:** quickContentLoader.ts
- **O que faz:** Sistema de fallback em cascata
- **Fontes:** Supabase → JSONs locais → TMDB → Fallback
- **Status:** ❌ NÃO usa M3U

### 3. **m3uContentLoader.ts** (`/utils/m3uContentLoader.ts`)
- **Usado por:** NINGUÉM (desabilitado)
- **O que faz:** Parser de arquivos M3U
- **Fonte:** `/public/data/lista.m3u` (local)
- **Status:** 🟡 EXISTE mas está desabilitado (linha 129-131)
- **Problema:** Fetch direto desabilitado, retorna vazio

### 4. **m3uParser.ts** (`/utils/m3uParser.ts`)
- **Usado por:** m3uContentLoader.ts
- **O que faz:** Parser de formato M3U
- **Status:** 🟢 Funcionando, mas não é usado

### 5. **tmdb.ts** (`/utils/tmdb.ts`)
- **Usado por:** FilmesPage, SeriesPage, MoviesPage
- **O que faz:** Fetches diretos na API TMDB
- **Fonte:** `https://api.themoviedb.org/3/...`
- **Status:** ✅ Funcionando

### 6. **canaislink.tsx** (`/components/canaislink.tsx`)
- **Usado por:** ChannelsPage.tsx
- **O que faz:** Array hardcoded de 71 canais
- **Fonte:** Links m3u8 manuais
- **Status:** ✅ Funcionando 100%

---

## 🎯 PROBLEMA IDENTIFICADO

### HOME carrega de:
❌ TMDB (deveria ser M3U)

### FILMES carrega de:
❌ TMDB (deveria ser M3U)

### SÉRIES carrega de:
❌ TMDB (deveria ser M3U)

### CANAIS carrega de:
✅ Links M3U corretos (hardcoded em canaislink.tsx)

---

## ✅ SOLUÇÃO: O QUE PRECISA SER FEITO

### Para carregar TUDO do link M3U:

1. **Ativar m3uContentLoader.ts**
   - Remover bloqueio da linha 129-131
   - Fazer fetch do link: `http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/m3u_plus`

2. **Modificar quickContentLoader.ts**
   - Substituir `loadStaticContent()` por `loadM3UContent()`
   - Garantir que HOME carregue do M3U

3. **Modificar FilmesPage.tsx**
   - Substituir fetch TMDB por `loadM3UFilmes()`
   - Filtrar apenas itens do tipo "movie"

4. **Modificar SeriesPage.tsx**
   - Substituir fetch TMDB por `loadM3USeries()`
   - Filtrar apenas itens do tipo "tv"

5. **Manter ChannelsPage.tsx**
   - Já está funcionando
   - Opcionalmente, substituir array hardcoded por `loadM3UCanais()`

---

## 📋 CÓDIGO NECESSÁRIO

### 1. Ativar m3uContentLoader (URGENTE)

**Abra:** `/utils/m3uContentLoader.ts`

**Linha 119-146, substituir por:**

```typescript
export async function loadM3UContent(forceRefresh = false): Promise<CachedM3UData> {
  // Verificar cache
  if (!forceRefresh && m3uCache && Date.now() - m3uCache.timestamp < CACHE_DURATION) {
    console.log('📦 Usando cache M3U');
    return m3uCache;
  }
  
  console.log('🎬 Carregando conteúdo M3U do servidor...');
  
  try {
    // URL DO SEU SERVIDOR M3U
    const M3U_URL = 'http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/m3u_plus';
    
    const response = await fetch(M3U_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const m3uText = await response.text();
    const entries = parseM3U(m3uText);
    
    console.log(`📥 Processando ${entries.length} entradas do M3U...`);
    
    // Separar por tipo
    const filmes: M3UContent[] = [];
    const series: M3UContent[] = [];
    const canais: M3UEntry[] = [];
    
    entries.forEach((entry, index) => {
      const type = detectType(entry);
      
      if (type === 'movie') {
        filmes.push(entryToContent(entry, index, 'movie'));
      } else if (type === 'tv') {
        series.push(entryToContent(entry, index, 'tv'));
      } else {
        canais.push(entry);
      }
    });
    
    m3uCache = {
      filmes,
      series,
      canais,
      timestamp: Date.now(),
    };
    
    console.log(`✅ M3U carregado: ${filmes.length} filmes, ${series.length} séries, ${canais.length} canais`);
    return m3uCache;
    
  } catch (error) {
    console.error('❌ Erro ao carregar M3U:', error);
    
    // Retornar cache anterior se existir
    if (m3uCache) {
      console.log('⚠️ Usando cache antigo');
      return m3uCache;
    }
    
    // Fallback vazio
    m3uCache = {
      filmes: [],
      series: [],
      canais: [],
      timestamp: Date.now(),
    };
    
    return m3uCache;
  }
}
```

---

### 2. Modificar quickContentLoader.ts

**Abra:** `/utils/quickContentLoader.ts`

**Linha 21-48, substituir por:**

```typescript
export async function quickLoadContent(): Promise<Movie[]> {
  console.log('⚡ Quick Load: Loading content from M3U...');
  
  try {
    // CARREGAR DO M3U PRIMEIRO
    const { filmes, series } = await loadM3UContent();
    
    console.log(`⚡ M3U Loaded: ${filmes.length} filmes + ${series.length} séries`);
    
    // Se M3U retornou vazio, usar fallback
    if (filmes.length === 0 && series.length === 0) {
      console.log('⚠️ M3U vazio, usando fallback TMDB');
      const { filmes: tmdbFilmes, series: tmdbSeries } = await loadStaticContent();
      
      if (tmdbFilmes.length === 0 && tmdbSeries.length === 0) {
        console.log('✅ Loading curated selection (20 popular items)');
        return getInternalFallback();
      }
      
      return [
        ...convertToMovies(tmdbFilmes.slice(0, 150), 'movie', 0),
        ...convertToMovies(tmdbSeries.slice(0, 150), 'tv', 10000)
      ];
    }

    // Converter M3U para formato Movie
    const mockMovies: Movie[] = [
      ...filmes.map((f, i) => ({
        id: f.id,
        title: f.title,
        poster_path: f.poster_path || '/placeholder.jpg',
        backdrop_path: f.backdrop_path || f.poster_path || '/placeholder.jpg',
        overview: f.overview || '',
        vote_average: f.vote_average || 0,
        release_date: f.release_date || '',
        genre_ids: f.genre_ids || [],
        media_type: 'movie' as const,
        streamUrl: f.streamUrl, // IMPORTANTE: URL do stream
      })),
      ...series.map((s, i) => ({
        id: s.id,
        name: s.name || s.title,
        poster_path: s.poster_path || '/placeholder.jpg',
        backdrop_path: s.backdrop_path || s.poster_path || '/placeholder.jpg',
        overview: s.overview || '',
        vote_average: s.vote_average || 0,
        first_air_date: s.release_date || '',
        genre_ids: s.genre_ids || [],
        media_type: 'tv' as const,
        streamUrl: s.streamUrl, // IMPORTANTE: URL do stream
      }))
    ];
    
    console.log(`✅ Quick Load SUCCESS: ${mockMovies.length} items from M3U!`);
    return mockMovies;
  } catch (error) {
    console.error('❌ Erro no Quick Load:', error);
    console.log('✅ Loading curated selection (20 popular items)');
    return getInternalFallback();
  }
}
```

**ADICIONAR IMPORT:**
```typescript
import { loadM3UContent } from './m3uContentLoader';
```

---

### 3. Modificar FilmesPage.tsx

**Abra:** `/components/FilmesPage.tsx`

**Linha 1-39, substituir por:**

```typescript
import { useEffect, useState } from "react";
import { loadM3UFilmes } from '../utils/m3uContentLoader';

interface Filme {
  id: number;
  title: string;
  poster_path?: string;
  release_date?: string;
  vote_average?: number;
  overview?: string;
  streamUrl: string;
}

export default function FilmesPage() {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const fetchFilmes = async () => {
      try {
        console.log('🎬 Carregando filmes do M3U...');
        const filmesM3U = await loadM3UFilmes();
        
        console.log(`✅ ${filmesM3U.length} filmes carregados do M3U`);
        setFilmes(filmesM3U);
      } catch (error) {
        console.error("Erro ao carregar filmes:", error);
        // Fallback para TMDB se M3U falhar
        try {
          const res = await fetch(
            "https://api.themoviedb.org/3/movie/popular?language=pt-BR&page=1",
            {
              headers: {
                Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9...`,
              },
            }
          );
          const data = await res.json();
          setFilmes(data.results || []);
        } catch (fallbackError) {
          console.error("Erro no fallback TMDB:", fallbackError);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFilmes();
  }, []);
```

---

## 🚀 FLUXO FINAL DESEJADO

```
┌─────────────────┐
│  HOME (App.tsx) │
└────────┬────────┘
         │
         ├──> quickLoadContent()
         │    └──> loadM3UContent()
         │         └──> Fetch: http://api.cdnapp.fun/.../m3u_plus
         │         └──> Parser M3U
         │         └──> Retorna filmes + séries
         │
┌────────┴──────────┐
│ FilmesPage.tsx    │
└────────┬──────────┘
         │
         └──> loadM3UFilmes()
              └──> Filtra apenas filmes
              
┌───────────────────┐
│ SeriesPage.tsx    │
└────────┬──────────┘
         │
         └──> loadM3USeries()
              └──> Filtra apenas séries
              
┌───────────────────┐
│ ChannelsPage.tsx  │
└────────┬──────────┘
         │
         └──> CANAIS_BRASILEIROS (já funciona)
              OU loadM3UCanais()
```

---

## 📊 COMPARAÇÃO

| Página | Fonte ATUAL | Fonte DESEJADA | Arquivo |
|--------|-------------|----------------|---------|
| HOME | ❌ TMDB | ✅ M3U | App.tsx |
| FILMES | ❌ TMDB | ✅ M3U | FilmesPage.tsx |
| SÉRIES | ❌ TMDB | ✅ M3U | SeriesPage.tsx |
| CANAIS | ✅ M3U (hardcoded) | ✅ M3U | ChannelsPage.tsx |

---

## ⚠️ IMPORTANTE

### Por que o M3U está desabilitado?

**Linha 129-131 do m3uContentLoader.ts:**
```typescript
// NUNCA fazer fetch direto - isso causa problemas de memória
// Retornar cache vazio e deixar o sistema usar fallback
throw new Error('Fetch direto desabilitado - usando fallback');
```

**Motivo:** Provavelmente causava problemas de:
- ⚠️ Memória (arquivo M3U muito grande)
- ⚠️ CORS (política de origem cruzada)
- ⚠️ Timeout (arquivo demora muito para carregar)

### Solução para CORS:

Se der erro de CORS, você precisa:

1. **Adicionar headers CORS no servidor** (api.cdnapp.fun)
2. **Usar proxy** no Supabase Edge Function
3. **Baixar e hospedar** o arquivo M3U localmente

---

## 🎯 RESUMO FINAL

**Para fazer tudo carregar do link M3U:**

1. ✅ **Abrir** `/utils/m3uContentLoader.ts`
2. ✅ **Remover** o bloqueio (linhas 129-131)
3. ✅ **Adicionar** fetch do link M3U
4. ✅ **Modificar** quickContentLoader.ts para usar M3U
5. ✅ **Modificar** FilmesPage.tsx para usar M3U
6. ✅ **Modificar** SeriesPage.tsx para usar M3U

**Status atual:**
- CANAIS: ✅ Funcionando com M3U
- FILMES: ❌ Usando TMDB
- SÉRIES: ❌ Usando TMDB  
- HOME: ❌ Usando TMDB

**Você quer que eu implemente essas mudanças agora?**
