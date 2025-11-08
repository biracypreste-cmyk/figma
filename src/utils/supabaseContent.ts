/**
 * 🎬 SISTEMA DE CONTEÚDO DO SUPABASE
 * 
 * Integração completa com as tabelas 'conteudo' e 'fontes' do Supabase
 * para exibir filmes, séries e canais no RedFlix
 * 
 * Projeto: Integrate Movie API Images
 * ID: glnmajvrxdwfyedsuaxx
 * 
 * @author RedFlix Platform
 * @version 1.0.0
 */

import { supabase } from './supabase/client';

// ============================================================================
// TIPOS E INTERFACES
// ============================================================================

export interface ConteudoItem {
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
  duracao?: string;
  diretor?: string;
  elenco?: string;
  backdrop?: string;
  trailer_url?: string;
  created_at?: string;
  updated_at?: string;
}

export interface FonteItem {
  id: number;
  nome: string;
  url: string;
  ativo: boolean;
  tipo?: 'm3u' | 'playlist' | 'api';
  descricao?: string;
  created_at?: string;
}

export interface ConteudoFilters {
  tipo?: 'filme' | 'serie' | 'canal';
  genero?: string;
  ano?: number;
  limit?: number;
  offset?: number;
  orderBy?: 'titulo' | 'popularidade' | 'avaliacao' | 'created_at';
  orderDirection?: 'asc' | 'desc';
}

// ============================================================================
// FUNÇÕES DE BUSCA DE CONTEÚDO
// ============================================================================

/**
 * Busca todo o conteúdo da tabela 'conteudo'
 * 
 * @param filters - Filtros opcionais para busca
 * @returns Array de itens de conteúdo
 * 
 * @example
 * ```ts
 * // Buscar todos os filmes
 * const filmes = await getAllConteudo({ tipo: 'filme' });
 * 
 * // Buscar séries ordenadas por popularidade
 * const series = await getAllConteudo({ 
 *   tipo: 'serie', 
 *   orderBy: 'popularidade',
 *   orderDirection: 'desc',
 *   limit: 20
 * });
 * ```
 */
export async function getAllConteudo(filters: ConteudoFilters = {}): Promise<ConteudoItem[]> {
  try {
    const {
      tipo,
      genero,
      ano,
      limit = 1000,
      offset = 0,
      orderBy = 'popularidade',
      orderDirection = 'desc'
    } = filters;

    console.log('[Supabase Content] 🔍 Buscando conteúdo:', filters);

    // Verificar se supabase está disponível
    if (!supabase) {
      console.warn('[Supabase Content] ⚠️ Cliente Supabase não disponível');
      return [];
    }

    let query = supabase
      .from('conteudo')
      .select('*');

    // Aplicar filtros
    if (tipo) {
      query = query.eq('tipo', tipo);
    }

    if (genero) {
      query = query.ilike('genero', `%${genero}%`);
    }

    if (ano) {
      query = query.eq('ano', ano);
    }

    // Ordenação
    query = query.order(orderBy, { ascending: orderDirection === 'asc' });

    // Paginação
    query = query.range(offset, offset + limit - 1);

    const { data, error } = await query;

    if (error) {
      console.warn('[Supabase Content] ⚠️ Tabela "conteudo" não acessível ou vazia:', error.message);
      return [];
    }

    console.log(`[Supabase Content] ✅ ${data?.length || 0} itens carregados`);
    return data || [];
  } catch (error) {
    const err = error as Error;
    console.warn('[Supabase Content] ⚠️ Supabase não disponível:', err.message);
    return [];
  }
}

/**
 * Busca todos os filmes
 */
export async function getFilmes(limit = 1000): Promise<ConteudoItem[]> {
  return getAllConteudo({ tipo: 'filme', limit });
}

/**
 * Busca todas as séries
 */
export async function getSeries(limit = 1000): Promise<ConteudoItem[]> {
  return getAllConteudo({ tipo: 'serie', limit });
}

/**
 * Busca todos os canais
 */
export async function getCanais(limit = 1000): Promise<ConteudoItem[]> {
  return getAllConteudo({ tipo: 'canal', limit });
}

/**
 * Busca conteúdo por ID
 */
export async function getConteudoById(id: number): Promise<ConteudoItem | null> {
  try {
    console.log('[Supabase Content] 🔍 Buscando conteúdo por ID:', id);

    const { data, error } = await supabase
      .from('conteudo')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('[Supabase Content] ❌ Erro ao buscar conteúdo por ID:', error);
      return null;
    }

    console.log('[Supabase Content] ✅ Conteúdo encontrado:', data?.titulo);
    return data;
  } catch (error) {
    console.error('[Supabase Content] ❌ Erro fatal ao buscar conteúdo por ID:', error);
    return null;
  }
}

/**
 * Busca conteúdo por título (busca parcial)
 */
export async function searchConteudo(titulo: string, tipo?: 'filme' | 'serie' | 'canal'): Promise<ConteudoItem[]> {
  try {
    console.log('[Supabase Content] 🔍 Buscando conteúdo por título:', titulo);

    let query = supabase
      .from('conteudo')
      .select('*')
      .ilike('titulo', `%${titulo}%`);

    if (tipo) {
      query = query.eq('tipo', tipo);
    }

    query = query.order('popularidade', { ascending: false }).limit(50);

    const { data, error } = await query;

    if (error) {
      console.error('[Supabase Content] ❌ Erro ao buscar conteúdo:', error);
      return [];
    }

    console.log(`[Supabase Content] ✅ ${data?.length || 0} resultados encontrados`);
    return data || [];
  } catch (error) {
    console.error('[Supabase Content] ❌ Erro fatal ao buscar conteúdo:', error);
    return [];
  }
}

/**
 * Busca conteúdo mais popular
 */
export async function getConteudoPopular(tipo?: 'filme' | 'serie' | 'canal', limit = 20): Promise<ConteudoItem[]> {
  return getAllConteudo({
    tipo,
    orderBy: 'popularidade',
    orderDirection: 'desc',
    limit
  });
}

/**
 * Busca conteúdo com melhor avaliação
 */
export async function getConteudoTopRated(tipo?: 'filme' | 'serie' | 'canal', limit = 20): Promise<ConteudoItem[]> {
  return getAllConteudo({
    tipo,
    orderBy: 'avaliacao',
    orderDirection: 'desc',
    limit
  });
}

/**
 * Busca conteúdo recente
 */
export async function getConteudoRecente(tipo?: 'filme' | 'serie' | 'canal', limit = 20): Promise<ConteudoItem[]> {
  return getAllConteudo({
    tipo,
    orderBy: 'created_at',
    orderDirection: 'desc',
    limit
  });
}

// ============================================================================
// FUNÇÕES DE BUSCA DE FONTES
// ============================================================================

/**
 * Busca todas as fontes ativas
 */
export async function getAllFontes(apenasAtivas = true): Promise<FonteItem[]> {
  try {
    console.log('[Supabase Content] 🔍 Buscando fontes');

    let query = supabase
      .from('fontes')
      .select('*')
      .order('nome', { ascending: true });

    if (apenasAtivas) {
      query = query.eq('ativo', true);
    }

    const { data, error } = await query;

    if (error) {
      console.error('[Supabase Content] ❌ Erro ao buscar fontes:', error);
      throw error;
    }

    console.log(`[Supabase Content] ✅ ${data?.length || 0} fontes carregadas`);
    return data || [];
  } catch (error) {
    console.error('[Supabase Content] ❌ Erro fatal ao buscar fontes:', error);
    return [];
  }
}

/**
 * Busca fonte por ID
 */
export async function getFonteById(id: number): Promise<FonteItem | null> {
  try {
    const { data, error } = await supabase
      .from('fontes')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('[Supabase Content] ❌ Erro ao buscar fonte:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('[Supabase Content] ❌ Erro fatal ao buscar fonte:', error);
    return null;
  }
}

/**
 * Busca URL de streaming para um conteúdo
 */
export async function getStreamingUrl(conteudoId: number): Promise<string | null> {
  try {
    const conteudo = await getConteudoById(conteudoId);
    
    if (!conteudo) {
      console.error('[Supabase Content] ❌ Conteúdo não encontrado');
      return null;
    }

    // Se o conteúdo já tem URL direta, retornar
    if (conteudo.url) {
      console.log('[Supabase Content] ✅ URL direta encontrada');
      return conteudo.url;
    }

    // Caso contrário, buscar na tabela fontes
    // (Assumindo que existe uma relação ou lógica para mapear conteúdo -> fonte)
    console.log('[Supabase Content] ⚠️ URL não encontrada no conteúdo');
    return null;
  } catch (error) {
    console.error('[Supabase Content] ❌ Erro ao buscar URL de streaming:', error);
    return null;
  }
}

// ============================================================================
// CONVERSÃO PARA FORMATO TMDB-LIKE
// ============================================================================

/**
 * Converte ConteudoItem para formato Movie (compatível com TMDB)
 */
export function conteudoToMovie(item: ConteudoItem): any {
  return {
    id: item.id,
    title: item.titulo,
    name: item.titulo, // Para séries
    overview: item.descricao || '',
    poster_path: item.poster || '',
    backdrop_path: item.backdrop || item.poster || '',
    vote_average: item.avaliacao || 0,
    popularity: item.popularidade || 0,
    release_date: item.ano ? `${item.ano}-01-01` : '',
    first_air_date: item.ano ? `${item.ano}-01-01` : '',
    genre_ids: [],
    original_language: 'pt',
    original_title: item.titulo,
    video: false,
    adult: false,
    media_type: item.tipo === 'serie' ? 'tv' : 'movie',
    // Campos extras do RedFlix
    logo: item.logo,
    url: item.url,
    tipo: item.tipo,
    duracao: item.duracao,
    diretor: item.diretor,
    elenco: item.elenco,
    trailer_url: item.trailer_url
  };
}

/**
 * Converte array de ConteudoItem para formato Movie[]
 */
export function conteudoArrayToMovies(items: ConteudoItem[]): any[] {
  return items.map(conteudoToMovie);
}

// ============================================================================
// UTILITÁRIOS
// ============================================================================

/**
 * Obtém estatísticas do conteúdo
 */
export async function getConteudoStats() {
  try {
    const [filmes, series, canais] = await Promise.all([
      getFilmes(),
      getSeries(),
      getCanais()
    ]);

    return {
      total: filmes.length + series.length + canais.length,
      filmes: filmes.length,
      series: series.length,
      canais: canais.length
    };
  } catch (error) {
    console.error('[Supabase Content] ❌ Erro ao obter estatísticas:', error);
    return {
      total: 0,
      filmes: 0,
      series: 0,
      canais: 0
    };
  }
}

/**
 * Verifica se as tabelas estão acessíveis
 */
export async function checkSupabaseConnection(): Promise<boolean> {
  try {
    if (!supabase) {
      console.warn('[Supabase Content] ⚠️ Cliente Supabase não disponível');
      return false;
    }

    const { error } = await supabase
      .from('conteudo')
      .select('id')
      .limit(1);

    if (error) {
      console.warn('[Supabase Content] ⚠️ Tabela "conteudo" não acessível:', error.message);
      return false;
    }

    console.log('[Supabase Content] ✅ Conexão OK');
    return true;
  } catch (error) {
    const err = error as Error;
    console.warn('[Supabase Content] ⚠️ Erro de conexão:', err.message);
    return false;
  }
}

// ============================================================================
// EXPORTAÇÕES
// ============================================================================

export default {
  // Busca de conteúdo
  getAllConteudo,
  getFilmes,
  getSeries,
  getCanais,
  getConteudoById,
  searchConteudo,
  getConteudoPopular,
  getConteudoTopRated,
  getConteudoRecente,
  
  // Busca de fontes
  getAllFontes,
  getFonteById,
  getStreamingUrl,
  
  // Conversões
  conteudoToMovie,
  conteudoArrayToMovies,
  
  // Utilitários
  getConteudoStats,
  checkSupabaseConnection
};
