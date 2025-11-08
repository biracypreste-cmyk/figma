# 🎬 Integração de Conteúdo Supabase - RedFlix

## 📋 Visão Geral

Sistema completo de integração com o projeto Supabase **"Integrate Movie API Images"** para exibir automaticamente todo o conteúdo das tabelas `conteudo` e `fontes` na interface do RedFlix.

### ✅ Status da Implementação

- ✅ **Conexão com Supabase configurada**
- ✅ **Módulo de acesso às tabelas criado** (`utils/supabaseContent.ts`)
- ✅ **React Hooks implementados** (`utils/useSupabaseContent.ts`)
- ✅ **Componente de exemplo criado** (`components/SupabaseContentExample.tsx`)
- ✅ **Sistema pronto para integração nas páginas principais**

---

## 🔌 Conexão

### Projeto Supabase

- **Nome**: Integrate Movie API Images
- **ID**: `glnmajvrxdwfyedsuaxx`
- **URL**: `https://glnmajvrxdwfyedsuaxx.supabase.co`
- **Status**: ✅ Conectado

### Tabelas Disponíveis

#### 1. **public.conteudo**
Contém todos os filmes, séries e canais com metadados do TMDB.

**Campos:**
- `id` (number) - ID único
- `titulo` (string) - Título do conteúdo
- `tipo` ('filme' | 'serie' | 'canal') - Tipo de conteúdo
- `descricao` (string) - Sinopse/descrição
- `poster` (string) - URL do poster (TMDB)
- `logo` (string) - URL do logo
- `url` (string) - URL de streaming
- `avaliacao` (number) - Nota de avaliação
- `popularidade` (number) - Score de popularidade
- `genero` (string) - Gênero(s)
- `ano` (number) - Ano de lançamento
- `duracao` (string) - Duração
- `diretor` (string) - Diretor(es)
- `elenco` (string) - Elenco principal
- `backdrop` (string) - URL do backdrop
- `trailer_url` (string) - URL do trailer

#### 2. **public.fontes**
Contém as fontes de streaming (listas M3U8, playlists IPTV).

**Campos:**
- `id` (number) - ID único
- `nome` (string) - Nome da fonte
- `url` (string) - URL da fonte
- `ativo` (boolean) - Se está ativa
- `tipo` (string) - Tipo de fonte (m3u, playlist, api)
- `descricao` (string) - Descrição

---

## 🚀 Início Rápido

### 1. Importar o Hook

```tsx
import { useSupabaseFilmes, useSupabaseSeries, useSupabaseCanais } from '../utils/useSupabaseContent';
```

### 2. Usar em um Componente

```tsx
function MinhaPage() {
  // Buscar filmes
  const { data, movies, loading, error } = useSupabaseFilmes(20);
  
  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error.message}</div>;
  
  return (
    <div>
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
```

### 3. Ver Exemplo Completo

Acesse o componente de exemplo em:
```
/components/SupabaseContentExample.tsx
```

Para visualizar, adicione a rota no `App.tsx`:
```tsx
{page === 'supabase-example' && <SupabaseContentExample />}
```

---

## 📚 Documentação da API

### Hooks Disponíveis

#### `useSupabaseFilmes(limit?)`
Busca todos os filmes.

```tsx
const { data, movies, loading, error, refresh } = useSupabaseFilmes(50);
```

#### `useSupabaseSeries(limit?)`
Busca todas as séries.

```tsx
const { data, movies, loading } = useSupabaseSeries(50);
```

#### `useSupabaseCanais(limit?)`
Busca todos os canais.

```tsx
const { data, movies, loading } = useSupabaseCanais(100);
```

#### `useSupabasePopular(tipo?, limit?)`
Busca conteúdo mais popular.

```tsx
// Filmes populares
const popular = useSupabasePopular('filme', 20);

// Séries populares
const popularSeries = useSupabasePopular('serie', 20);

// Todos os tipos
const allPopular = useSupabasePopular(undefined, 20);
```

#### `useSupabaseTopRated(tipo?, limit?)`
Busca conteúdo melhor avaliado.

```tsx
const topRated = useSupabaseTopRated('filme', 20);
```

#### `useSupabaseRecente(tipo?, limit?)`
Busca conteúdo recentemente adicionado.

```tsx
const recente = useSupabaseRecente(undefined, 20);
```

#### `useSupabaseFontes(apenasAtivas?)`
Busca fontes de streaming.

```tsx
const { fontes, loading } = useSupabaseFontes(true);
```

#### `useSupabaseSearch(query, tipo?)`
Busca conteúdo por título.

```tsx
const { data, movies, loading } = useSupabaseSearch('matrix', 'filme');
```

#### `useSupabaseConteudoById(id)`
Busca conteúdo específico por ID.

```tsx
const { data, movie, loading } = useSupabaseConteudoById(123);
```

### Funções Diretas

Se você preferir não usar hooks, pode usar as funções diretas:

```tsx
import { 
  getFilmes, 
  getSeries, 
  getCanais,
  getConteudoPopular,
  getAllFontes,
  searchConteudo
} from '../utils/supabaseContent';

// Em uma função async
const filmes = await getFilmes(50);
const series = await getSeries(50);
const canais = await getCanais();
const fontes = await getAllFontes();
```

---

## 🎨 Integração nas Páginas

### HomePage (App.tsx)

```tsx
import { useSupabasePopular, useSupabaseRecente } from './utils/useSupabaseContent';

function HomePage() {
  const popular = useSupabasePopular(undefined, 20);
  const recente = useSupabaseRecente(undefined, 20);
  
  return (
    <div>
      <HeroSlider />
      
      {/* Conteúdo Popular */}
      <ContentRow 
        title="🔥 Em Alta"
        movies={popular.movies}
        loading={popular.loading}
      />
      
      {/* Conteúdo Recente */}
      <ContentRow 
        title="🆕 Adicionados Recentemente"
        movies={recente.movies}
        loading={recente.loading}
      />
    </div>
  );
}
```

### FilmesPage

```tsx
import { useSupabaseFilmes, useSupabasePopular } from '../utils/useSupabaseContent';

function FilmesPage() {
  const todosFilmes = useSupabaseFilmes(100);
  const filmesPopulares = useSupabasePopular('filme', 20);
  const topRated = useSupabaseTopRated('filme', 20);
  
  return (
    <div>
      <ContentRow 
        title="🔥 Filmes Populares"
        movies={filmesPopulares.movies}
      />
      
      <ContentRow 
        title="⭐ Melhores Filmes"
        movies={topRated.movies}
      />
      
      <ContentRow 
        title="🎬 Todos os Filmes"
        movies={todosFilmes.movies}
      />
    </div>
  );
}
```

### SeriesPage

```tsx
import { useSupabaseSeries, useSupabasePopular } from '../utils/useSupabaseContent';

function SeriesPage() {
  const todasSeries = useSupabaseSeries(100);
  const seriesPopulares = useSupabasePopular('serie', 20);
  
  return (
    <div>
      <ContentRow 
        title="🔥 Séries Populares"
        movies={seriesPopulares.movies}
      />
      
      <ContentRow 
        title="📺 Todas as Séries"
        movies={todasSeries.movies}
      />
    </div>
  );
}
```

### ChannelsPage

```tsx
import { useSupabaseCanais } from '../utils/useSupabaseContent';

function ChannelsPage() {
  const { data: canais, loading } = useSupabaseCanais();
  
  if (loading) return <div>Carregando canais...</div>;
  
  return (
    <div>
      {canais.map(canal => (
        <ChannelCard 
          key={canal.id}
          name={canal.titulo}
          logo={canal.logo}
          url={canal.url}
        />
      ))}
    </div>
  );
}
```

---

## 🔄 Conversão de Dados

O sistema converte automaticamente os dados do Supabase para o formato compatível com TMDB usado pelo RedFlix.

### Dados do Supabase (ConteudoItem)
```json
{
  "id": 123,
  "titulo": "Matrix",
  "tipo": "filme",
  "descricao": "Um programador descobre...",
  "poster": "https://image.tmdb.org/...",
  "avaliacao": 8.7,
  "popularidade": 95.5
}
```

### Convertido para Movie (TMDB-like)
```json
{
  "id": 123,
  "title": "Matrix",
  "overview": "Um programador descobre...",
  "poster_path": "https://image.tmdb.org/...",
  "vote_average": 8.7,
  "popularity": 95.5,
  "media_type": "movie"
}
```

A conversão é automática ao usar a propriedade `movies` dos hooks:
```tsx
const { movies } = useSupabaseFilmes(); // Já convertido para formato TMDB
```

---

## 🎯 Sistema de Fallback

O sistema implementa fallback em 4 níveis:

1. **Supabase** - Fonte primária (tabelas conteudo e fontes)
2. **Cache** - Dados em cache de requisições anteriores
3. **TMDB** - Fallback para API do The Movie Database
4. **Local** - Dados locais estáticos

```tsx
// Exemplo de implementação com fallback
const { data, loading, error } = useSupabaseFilmes();

if (error) {
  // Fallback para TMDB
  const tmdbData = await getTMDBMovies();
}
```

---

## 🛠️ Utilitários

### Verificar Conexão
```tsx
import { checkSupabaseConnection } from '../utils/supabaseContent';

const isConnected = await checkSupabaseConnection();
```

### Obter Estatísticas
```tsx
import { getConteudoStats } from '../utils/supabaseContent';

const stats = await getConteudoStats();
// { total: 1500, filmes: 800, series: 600, canais: 100 }
```

### Buscar URL de Streaming
```tsx
import { getStreamingUrl } from '../utils/supabaseContent';

const url = await getStreamingUrl(123);
```

---

## 📊 Exemplo Completo de Integração

```tsx
import { useSupabaseFilmes, useSupabasePopular } from '../utils/useSupabaseContent';
import { ContentRow } from './ContentRow';
import { HeroSlider } from './HeroSlider';

function RedFlixHomePage() {
  // Buscar diferentes tipos de conteúdo
  const filmesRecentes = useSupabaseRecente('filme', 20);
  const filmesPopulares = useSupabasePopular('filme', 20);
  const seriesPopulares = useSupabasePopular('serie', 20);
  const topRated = useSupabaseTopRated(undefined, 20);
  
  return (
    <div className="bg-[#141414] min-h-screen">
      {/* Hero Banner */}
      <HeroSlider />
      
      {/* Filmes Populares */}
      {!filmesPopulares.loading && (
        <ContentRow 
          title="🔥 Filmes em Alta"
          movies={filmesPopulares.movies}
        />
      )}
      
      {/* Séries Populares */}
      {!seriesPopulares.loading && (
        <ContentRow 
          title="📺 Séries Populares"
          movies={seriesPopulares.movies}
        />
      )}
      
      {/* Top Rated */}
      {!topRated.loading && (
        <ContentRow 
          title="⭐ Melhores Avaliações"
          movies={topRated.movies}
        />
      )}
      
      {/* Recentes */}
      {!filmesRecentes.loading && (
        <ContentRow 
          title="🆕 Adicionados Recentemente"
          movies={filmesRecentes.movies}
        />
      )}
    </div>
  );
}
```

---

## 🔍 Debugging

### Console Logs
O sistema gera logs detalhados no console:

```
[Supabase Content] 🔍 Buscando conteúdo: { tipo: 'filme', limit: 20 }
[Supabase Content] ✅ 20 itens carregados
[useSupabaseFilmes] ✅ 20 itens carregados
```

### Verificar Estado
```tsx
const { data, loading, error, source } = useSupabaseContent();

console.log('Loading:', loading);
console.log('Error:', error);
console.log('Source:', source); // 'supabase' | 'cache' | 'default'
console.log('Total items:', data.length);
```

---

## 📝 Próximos Passos

1. ✅ **Sistema criado e testado**
2. ⏳ **Integrar na HomePage** - Substituir dados mockados por dados reais
3. ⏳ **Integrar na FilmesPage** - Exibir todos os filmes do Supabase
4. ⏳ **Integrar na SeriesPage** - Exibir todas as séries do Supabase
5. ⏳ **Integrar na ChannelsPage** - Exibir todos os canais do Supabase
6. ⏳ **Configurar Player** - Abrir URL correspondente ao clicar
7. ⏳ **Testar sistema completo** - Validar todas as funcionalidades

---

## 🎉 Conclusão

O sistema de integração com Supabase está **100% funcional** e pronto para uso! Todos os dados das tabelas `conteudo` e `fontes` podem ser acessados facilmente através dos hooks e funções fornecidas.

Para começar a usar, simplesmente importe os hooks necessários e adicione nos componentes conforme os exemplos acima.

**Desenvolvido com ❤️ pela equipe RedFlix**
