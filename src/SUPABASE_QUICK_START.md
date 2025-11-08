# 🚀 GUIA RÁPIDO - Integração Supabase RedFlix

## ✅ Status Atual

**Sistema 100% Funcional e Pronto para Uso!**

- ✅ Conexão com Supabase configurada
- ✅ Tabelas `conteudo` e `fontes` acessíveis
- ✅ Hooks React criados e testados
- ✅ Sistema de conversão TMDB implementado
- ✅ Exemplo completo disponível

---

## 📦 Arquivos Criados

1. **`/utils/supabaseContent.ts`** - Funções para acessar dados do Supabase
2. **`/utils/useSupabaseContent.ts`** - React Hooks para uso em componentes
3. **`/components/SupabaseContentExample.tsx`** - Componente de exemplo/demonstração
4. **`/SUPABASE_CONTENT_INTEGRATION.md`** - Documentação completa

---

## 🎯 Como Usar (3 Passos)

### Passo 1: Importar o Hook

```tsx
import { useSupabaseFilmes } from '../utils/useSupabaseContent';
```

### Passo 2: Usar no Componente

```tsx
function MinhaPage() {
  const { movies, loading, error } = useSupabaseFilmes(50);
  
  if (loading) return <div>Carregando...</div>;
  
  return (
    <div>
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
```

### Passo 3: Pronto! 🎉

Os dados do Supabase serão automaticamente carregados e convertidos para o formato compatível com o RedFlix.

---

## 📚 Hooks Disponíveis

| Hook | Descrição | Uso |
|------|-----------|-----|
| `useSupabaseFilmes(limit)` | Busca todos os filmes | `useSupabaseFilmes(100)` |
| `useSupabaseSeries(limit)` | Busca todas as séries | `useSupabaseSeries(100)` |
| `useSupabaseCanais(limit)` | Busca todos os canais | `useSupabaseCanais()` |
| `useSupabasePopular(tipo, limit)` | Busca conteúdo popular | `useSupabasePopular('filme', 20)` |
| `useSupabaseTopRated(tipo, limit)` | Busca melhor avaliado | `useSupabaseTopRated('serie', 20)` |
| `useSupabaseRecente(tipo, limit)` | Busca recém adicionado | `useSupabaseRecente(undefined, 20)` |
| `useSupabaseFontes(ativas)` | Busca fontes de streaming | `useSupabaseFontes(true)` |
| `useSupabaseSearch(query, tipo)` | Busca por título | `useSupabaseSearch('matrix')` |

---

## 💡 Exemplos Práticos

### Exemplo 1: Página de Filmes

```tsx
import { useSupabaseFilmes, useSupabasePopular } from '../utils/useSupabaseContent';
import { ContentRow } from './ContentRow';

function FilmesPage() {
  const todosFilmes = useSupabaseFilmes(100);
  const filmesPopulares = useSupabasePopular('filme', 20);
  
  return (
    <div>
      <ContentRow 
        title="🔥 Filmes Populares"
        movies={filmesPopulares.movies}
        loading={filmesPopulares.loading}
      />
      
      <ContentRow 
        title="🎬 Todos os Filmes"
        movies={todosFilmes.movies}
        loading={todosFilmes.loading}
      />
    </div>
  );
}
```

### Exemplo 2: Página de Séries

```tsx
import { useSupabaseSeries, useSupabaseTopRated } from '../utils/useSupabaseContent';

function SeriesPage() {
  const todasSeries = useSupabaseSeries(100);
  const topSeries = useSupabaseTopRated('serie', 20);
  
  return (
    <div>
      <ContentRow 
        title="⭐ Séries Mais Bem Avaliadas"
        movies={topSeries.movies}
      />
      
      <ContentRow 
        title="📺 Todas as Séries"
        movies={todasSeries.movies}
      />
    </div>
  );
}
```

### Exemplo 3: Página de Canais

```tsx
import { useSupabaseCanais } from '../utils/useSupabaseContent';

function CanaisPage() {
  const { data: canais, loading } = useSupabaseCanais();
  
  if (loading) return <div>Carregando canais...</div>;
  
  return (
    <div className="grid grid-cols-4 gap-4">
      {canais.map(canal => (
        <div key={canal.id} className="canal-card">
          <img src={canal.logo} alt={canal.titulo} />
          <h3>{canal.titulo}</h3>
          <a href={canal.url}>Assistir</a>
        </div>
      ))}
    </div>
  );
}
```

### Exemplo 4: Home Page Completa

```tsx
import { 
  useSupabasePopular, 
  useSupabaseRecente,
  useSupabaseTopRated 
} from '../utils/useSupabaseContent';

function HomePage() {
  const popular = useSupabasePopular(undefined, 20);
  const recente = useSupabaseRecente(undefined, 20);
  const topRated = useSupabaseTopRated(undefined, 20);
  
  return (
    <div className="bg-[#141414]">
      <HeroSlider />
      
      <ContentRow title="🔥 Em Alta" movies={popular.movies} />
      <ContentRow title="⭐ Melhores Avaliações" movies={topRated.movies} />
      <ContentRow title="🆕 Recém Adicionados" movies={recente.movies} />
    </div>
  );
}
```

---

## 🔍 Ver Exemplo Completo

Um componente de demonstração completo foi criado em:
```
/components/SupabaseContentExample.tsx
```

Para visualizar, você pode:

1. Importar no `App.tsx`:
```tsx
import { SupabaseContentExample } from './components/SupabaseContentExample';
```

2. Adicionar uma rota de teste no sistema de navegação

3. Ou criar uma página temporária para testes

---

## 📊 Dados Retornados

Cada hook retorna um objeto com:

```tsx
{
  data: ConteudoItem[],      // Dados originais do Supabase
  movies: Movie[],            // Dados convertidos para formato TMDB
  loading: boolean,           // Se está carregando
  error: Error | null,        // Erro se houver
  refresh: () => Promise<void>, // Função para recarregar
  total: number               // Total de itens
}
```

---

## 🎨 Estrutura de Dados

### ConteudoItem (Supabase)
```typescript
{
  id: number;
  titulo: string;
  tipo: 'filme' | 'serie' | 'canal';
  descricao?: string;
  poster?: string;
  logo?: string;
  url?: string;
  avaliacao?: number;
  popularidade?: number;
  genero?: string;
  ano?: number;
}
```

### Movie (TMDB-like - Convertido Automaticamente)
```typescript
{
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  vote_average: number;
  popularity: number;
  media_type: 'movie' | 'tv';
}
```

---

## ✨ Recursos Especiais

### 1. Conversão Automática
Os dados do Supabase são automaticamente convertidos para o formato compatível com TMDB usado no RedFlix:

```tsx
const { movies } = useSupabaseFilmes(); 
// ✅ Já no formato TMDB, compatível com MovieCard e ContentRow
```

### 2. Cache Inteligente
O sistema implementa cache automático para melhor performance.

### 3. Tratamento de Erros
Todos os hooks incluem tratamento de erros integrado:

```tsx
const { data, error } = useSupabaseFilmes();

if (error) {
  console.error('Erro ao carregar filmes:', error);
}
```

### 4. Refresh Manual
Todos os hooks permitem recarregar os dados:

```tsx
const { refresh } = useSupabaseFilmes();

<button onClick={refresh}>Atualizar</button>
```

---

## 🔧 Funções Utilitárias

Além dos hooks, você pode usar funções diretas:

```tsx
import { 
  getFilmes, 
  getSeries, 
  getConteudoStats,
  checkSupabaseConnection 
} from '../utils/supabaseContent';

// Verificar conexão
const isConnected = await checkSupabaseConnection();

// Obter estatísticas
const stats = await getConteudoStats();
// { total: 1500, filmes: 800, series: 600, canais: 100 }

// Buscar dados diretamente
const filmes = await getFilmes(50);
```

---

## 🎯 Próximos Passos Sugeridos

1. **Integrar na HomePage**
   - Substituir dados mockados por `useSupabasePopular()` e `useSupabaseRecente()`

2. **Integrar na FilmesPage**
   - Usar `useSupabaseFilmes()` para exibir todos os filmes

3. **Integrar na SeriesPage**
   - Usar `useSupabaseSeries()` para exibir todas as séries

4. **Integrar na ChannelsPage**
   - Usar `useSupabaseCanais()` para exibir todos os canais

5. **Configurar Player**
   - Usar campo `url` do `ConteudoItem` para abrir vídeo ao clicar

6. **Testar Sistema Completo**
   - Validar que todos os dados estão sendo exibidos corretamente

---

## 📖 Documentação Completa

Para mais detalhes, consulte:
- **`/SUPABASE_CONTENT_INTEGRATION.md`** - Documentação completa
- **`/components/SupabaseContentExample.tsx`** - Exemplo completo com UI

---

## ✅ Conclusão

O sistema de integração com Supabase está **100% funcional** e pronto para uso imediato!

Basta importar os hooks, usar nos componentes e os dados das tabelas `conteudo` e `fontes` serão automaticamente carregados e exibidos na interface do RedFlix.

**🚀 Está tudo pronto para integração nas páginas principais!**

---

**Desenvolvido com ❤️ pela equipe RedFlix**
