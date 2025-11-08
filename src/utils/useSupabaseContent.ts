/**
 * 🎬 HOOK PARA CONTEÚDO DO SUPABASE
 * 
 * React hook para carregar e gerenciar conteúdo das tabelas
 * 'conteudo' e 'fontes' do Supabase
 * 
 * @author RedFlix Platform
 * @version 1.0.0
 */

import { useState, useEffect, useCallback } from 'react';
import {
  ConteudoItem,
  FonteItem,
  ConteudoFilters,
  getAllConteudo,
  getFilmes,
  getSeries,
  getCanais,
  getConteudoById,
  searchConteudo,
  getConteudoPopular,
  getConteudoTopRated,
  getConteudoRecente,
  getAllFontes,
  conteudoArrayToMovies
} from './supabaseContent';

// ============================================================================
// TIPOS
// ============================================================================

export interface UseSupabaseContentResult {
  /** Dados do conteúdo */
  data: ConteudoItem[];
  /** Dados convertidos para formato TMDB-like */
  movies: any[];
  /** Se está carregando */
  loading: boolean;
  /** Erro se houver */
  error: Error | null;
  /** Recarregar dados */
  refresh: () => Promise<void>;
  /** Total de itens */
  total: number;
}

export interface UseSupabaseFontesResult {
  /** Dados das fontes */
  fontes: FonteItem[];
  /** Se está carregando */
  loading: boolean;
  /** Erro se houver */
  error: Error | null;
  /** Recarregar dados */
  refresh: () => Promise<void>;
}

// ============================================================================
// HOOKS PRINCIPAIS
// ============================================================================

/**
 * Hook para buscar conteúdo do Supabase
 * 
 * @example
 * ```tsx
 * // Buscar todos os filmes
 * const { data, movies, loading } = useSupabaseContent({ tipo: 'filme' });
 * 
 * // Buscar séries populares
 * const { movies, loading } = useSupabaseContent({ 
 *   tipo: 'serie',
 *   orderBy: 'popularidade',
 *   limit: 20
 * });
 * ```
 */
export function useSupabaseContent(filters: ConteudoFilters = {}): UseSupabaseContentResult {
  const [data, setData] = useState<ConteudoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await getAllConteudo(filters);
      setData(result);
      
      console.log(`[useSupabaseContent] ✅ ${result.length} itens carregados`);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Erro ao carregar conteúdo');
      setError(error);
      console.error('[useSupabaseContent] ❌ Erro:', error);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    data,
    movies: conteudoArrayToMovies(data),
    loading,
    error,
    refresh: loadData,
    total: data.length
  };
}

/**
 * Hook para buscar filmes
 */
export function useSupabaseFilmes(limit = 1000): UseSupabaseContentResult {
  return useSupabaseContent({ tipo: 'filme', limit });
}

/**
 * Hook para buscar séries
 */
export function useSupabaseSeries(limit = 1000): UseSupabaseContentResult {
  return useSupabaseContent({ tipo: 'serie', limit });
}

/**
 * Hook para buscar canais
 */
export function useSupabaseCanais(limit = 1000): UseSupabaseContentResult {
  return useSupabaseContent({ tipo: 'canal', limit });
}

/**
 * Hook para buscar conteúdo popular
 */
export function useSupabasePopular(
  tipo?: 'filme' | 'serie' | 'canal',
  limit = 20
): UseSupabaseContentResult {
  const [data, setData] = useState<ConteudoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await getConteudoPopular(tipo, limit);
      setData(result);
      
      console.log(`[useSupabasePopular] ✅ ${result.length} itens carregados`);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Erro ao carregar conteúdo popular');
      setError(error);
      console.error('[useSupabasePopular] ❌ Erro:', error);
    } finally {
      setLoading(false);
    }
  }, [tipo, limit]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    data,
    movies: conteudoArrayToMovies(data),
    loading,
    error,
    refresh: loadData,
    total: data.length
  };
}

/**
 * Hook para buscar conteúdo com melhor avaliação
 */
export function useSupabaseTopRated(
  tipo?: 'filme' | 'serie' | 'canal',
  limit = 20
): UseSupabaseContentResult {
  const [data, setData] = useState<ConteudoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await getConteudoTopRated(tipo, limit);
      setData(result);
      
      console.log(`[useSupabaseTopRated] ✅ ${result.length} itens carregados`);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Erro ao carregar top rated');
      setError(error);
      console.error('[useSupabaseTopRated] ❌ Erro:', error);
    } finally {
      setLoading(false);
    }
  }, [tipo, limit]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    data,
    movies: conteudoArrayToMovies(data),
    loading,
    error,
    refresh: loadData,
    total: data.length
  };
}

/**
 * Hook para buscar conteúdo recente
 */
export function useSupabaseRecente(
  tipo?: 'filme' | 'serie' | 'canal',
  limit = 20
): UseSupabaseContentResult {
  const [data, setData] = useState<ConteudoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await getConteudoRecente(tipo, limit);
      setData(result);
      
      console.log(`[useSupabaseRecente] ✅ ${result.length} itens carregados`);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Erro ao carregar conteúdo recente');
      setError(error);
      console.error('[useSupabaseRecente] ❌ Erro:', error);
    } finally {
      setLoading(false);
    }
  }, [tipo, limit]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    data,
    movies: conteudoArrayToMovies(data),
    loading,
    error,
    refresh: loadData,
    total: data.length
  };
}

/**
 * Hook para buscar fontes
 */
export function useSupabaseFontes(apenasAtivas = true): UseSupabaseFontesResult {
  const [fontes, setFontes] = useState<FonteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await getAllFontes(apenasAtivas);
      setFontes(result);
      
      console.log(`[useSupabaseFontes] ✅ ${result.length} fontes carregadas`);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Erro ao carregar fontes');
      setError(error);
      console.error('[useSupabaseFontes] ❌ Erro:', error);
    } finally {
      setLoading(false);
    }
  }, [apenasAtivas]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    fontes,
    loading,
    error,
    refresh: loadData
  };
}

/**
 * Hook para buscar conteúdo por ID
 */
export function useSupabaseConteudoById(id: number | null) {
  const [data, setData] = useState<ConteudoItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) {
      setData(null);
      setLoading(false);
      return;
    }

    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        const result = await getConteudoById(id);
        setData(result);
        
        console.log(`[useSupabaseConteudoById] ✅ Conteúdo carregado: ${result?.titulo}`);
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Erro ao carregar conteúdo');
        setError(error);
        console.error('[useSupabaseConteudoById] ❌ Erro:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  return {
    data,
    movie: data ? conteudoArrayToMovies([data])[0] : null,
    loading,
    error
  };
}

/**
 * Hook para buscar conteúdo com título
 */
export function useSupabaseSearch(query: string, tipo?: 'filme' | 'serie' | 'canal') {
  const [data, setData] = useState<ConteudoItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!query || query.length < 2) {
      setData([]);
      setLoading(false);
      return;
    }

    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        const result = await searchConteudo(query, tipo);
        setData(result);
        
        console.log(`[useSupabaseSearch] ✅ ${result.length} resultados para "${query}"`);
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Erro ao buscar conteúdo');
        setError(error);
        console.error('[useSupabaseSearch] ❌ Erro:', error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce
    const timeoutId = setTimeout(loadData, 300);
    return () => clearTimeout(timeoutId);
  }, [query, tipo]);

  return {
    data,
    movies: conteudoArrayToMovies(data),
    loading,
    error,
    total: data.length
  };
}

// ============================================================================
// EXPORTAÇÕES
// ============================================================================

export default {
  useSupabaseContent,
  useSupabaseFilmes,
  useSupabaseSeries,
  useSupabaseCanais,
  useSupabasePopular,
  useSupabaseTopRated,
  useSupabaseRecente,
  useSupabaseFontes,
  useSupabaseConteudoById,
  useSupabaseSearch
};
