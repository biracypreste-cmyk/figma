/**
 * Remote Sync - Utilitários para sincronizar dados da fonte remota Supabase
 * com o banco de dados local
 */

import { parseM3UComplete, isValidM3U, M3UEntry } from './m3uParser';
import { supabase, Filme, Serie, Canal } from './supabase/client';

export interface SyncResult {
  success: boolean;
  type: 'filmes' | 'series' | 'canais';
  total: number;
  inserted: number;
  updated: number;
  errors: string[];
}

export interface SyncProgress {
  step: string;
  progress: number;
  message: string;
}

/**
 * URL da fonte única de conteúdo (pasta fontes no Supabase)
 */
const REMOTE_SOURCE_URL = 'http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/m3u_plus';

/**
 * Busca conteúdo da fonte remota
 */
export async function fetchRemoteContent(): Promise<string> {
  try {
    console.log(`📡 Buscando conteúdo de: ${REMOTE_SOURCE_URL}`);
    
    const response = await fetch(REMOTE_SOURCE_URL);
    
    if (!response.ok) {
      throw new Error(`Erro ao buscar conteúdo: ${response.status} ${response.statusText}`);
    }
    
    const content = await response.text();
    console.log(`✅ Conteúdo baixado com sucesso (${content.length} bytes)`);
    
    return content;
  } catch (error) {
    console.error(`❌ Erro ao buscar conteúdo da fonte remota:`, error);
    throw error;
  }
}

/**
 * Sincroniza filmes com o Supabase
 */
async function syncFilmes(entries: M3UEntry[]): Promise<SyncResult> {
  const result: SyncResult = {
    success: true,
    type: 'filmes',
    total: entries.length,
    inserted: 0,
    updated: 0,
    errors: [],
  };
  
  try {
    console.log(`🎬 Sincronizando ${entries.length} filmes...`);
    
    // Converter para formato Filme
    const filmes: Omit<Filme, 'id' | 'created_at'>[] = entries.map(entry => ({
      nome: entry.nome,
      logo: entry.logo,
      categoria: entry.categoria,
      url: entry.url,
    }));
    
    // Fazer upsert em lotes de 100
    const batchSize = 100;
    for (let i = 0; i < filmes.length; i += batchSize) {
      const batch = filmes.slice(i, i + batchSize);
      
      const { data, error } = await supabase
        .from('filmes')
        .upsert(batch, { 
          onConflict: 'nome',
          ignoreDuplicates: false 
        })
        .select();
      
      if (error) {
        console.error(`❌ Erro ao inserir lote ${i / batchSize + 1}:`, error);
        result.errors.push(`Lote ${i / batchSize + 1}: ${error.message}`);
      } else {
        result.inserted += data?.length || 0;
        console.log(`✅ Lote ${i / batchSize + 1} inserido (${data?.length || 0} itens)`);
      }
    }
    
    console.log(`✅ ${result.inserted} filmes sincronizados com sucesso!`);
  } catch (error) {
    console.error('❌ Erro ao sincronizar filmes:', error);
    result.success = false;
    result.errors.push(error instanceof Error ? error.message : 'Erro desconhecido');
  }
  
  return result;
}

/**
 * Sincroniza séries com o Supabase
 */
async function syncSeries(entries: M3UEntry[]): Promise<SyncResult> {
  const result: SyncResult = {
    success: true,
    type: 'series',
    total: entries.length,
    inserted: 0,
    updated: 0,
    errors: [],
  };
  
  try {
    console.log(`📺 Sincronizando ${entries.length} séries...`);
    
    // Converter para formato Serie
    const series: Omit<Serie, 'id' | 'created_at'>[] = entries.map(entry => ({
      nome: entry.nome,
      logo: entry.logo,
      categoria: entry.categoria,
      url: entry.url,
    }));
    
    // Fazer upsert em lotes de 100
    const batchSize = 100;
    for (let i = 0; i < series.length; i += batchSize) {
      const batch = series.slice(i, i + batchSize);
      
      const { data, error } = await supabase
        .from('series')
        .upsert(batch, { 
          onConflict: 'nome',
          ignoreDuplicates: false 
        })
        .select();
      
      if (error) {
        console.error(`❌ Erro ao inserir lote ${i / batchSize + 1}:`, error);
        result.errors.push(`Lote ${i / batchSize + 1}: ${error.message}`);
      } else {
        result.inserted += data?.length || 0;
        console.log(`✅ Lote ${i / batchSize + 1} inserido (${data?.length || 0} itens)`);
      }
    }
    
    console.log(`✅ ${result.inserted} séries sincronizadas com sucesso!`);
  } catch (error) {
    console.error('❌ Erro ao sincronizar séries:', error);
    result.success = false;
    result.errors.push(error instanceof Error ? error.message : 'Erro desconhecido');
  }
  
  return result;
}

/**
 * Sincroniza canais com o Supabase
 */
async function syncCanais(entries: M3UEntry[]): Promise<SyncResult> {
  const result: SyncResult = {
    success: true,
    type: 'canais',
    total: entries.length,
    inserted: 0,
    updated: 0,
    errors: [],
  };
  
  try {
    console.log(`📡 Sincronizando ${entries.length} canais...`);
    
    // Converter para formato Canal
    const canais: Omit<Canal, 'id' | 'created_at'>[] = entries.map(entry => ({
      nome: entry.nome,
      logo: entry.logo,
      categoria: entry.categoria,
      url: entry.url,
    }));
    
    // Fazer upsert em lotes de 100
    const batchSize = 100;
    for (let i = 0; i < canais.length; i += batchSize) {
      const batch = canais.slice(i, i + batchSize);
      
      const { data, error } = await supabase
        .from('canais')
        .upsert(batch, { 
          onConflict: 'nome',
          ignoreDuplicates: false 
        })
        .select();
      
      if (error) {
        console.error(`❌ Erro ao inserir lote ${i / batchSize + 1}:`, error);
        result.errors.push(`Lote ${i / batchSize + 1}: ${error.message}`);
      } else {
        result.inserted += data?.length || 0;
        console.log(`✅ Lote ${i / batchSize + 1} inserido (${data?.length || 0} itens)`);
      }
    }
    
    console.log(`✅ ${result.inserted} canais sincronizados com sucesso!`);
  } catch (error) {
    console.error('❌ Erro ao sincronizar canais:', error);
    result.success = false;
    result.errors.push(error instanceof Error ? error.message : 'Erro desconhecido');
  }
  
  return result;
}

/**
 * Sincroniza conteúdo da fonte remota com o Supabase
 */
export async function syncFromRemoteSource(
  onProgress?: (progress: SyncProgress) => void
): Promise<SyncResult[]> {
  const results: SyncResult[] = [];
  
  try {
    console.log('🚀 Iniciando sincronização da fonte remota...');
    
    // Buscar conteúdo
    onProgress?.({
      step: 'download',
      progress: 0,
      message: `📡 Baixando conteúdo da fonte remota...`,
    });
    
    const content = await fetchRemoteContent();
    
    onProgress?.({
      step: 'parse',
      progress: 33,
      message: `📄 Processando arquivo M3U...`,
    });
    
    // Processar M3U
    if (!isValidM3U(content)) {
      throw new Error('Conteúdo inválido - não é um arquivo M3U válido');
    }
    
    console.log('📝 Arquivo M3U detectado, convertendo para JSON...');
    const parsed = parseM3UComplete(content, 'playlist.m3u');
    const entries = parsed.entries;
    console.log(`✅ ${entries.length} entradas extraídas do M3U`);
    
    if (entries.length === 0) {
      throw new Error('Nenhuma entrada encontrada no arquivo M3U');
    }
    
    // Separar por tipo
    const filmes = entries.filter(e => {
      const nome = e.nome.toLowerCase();
      const cat = (e.categoria || '').toLowerCase();
      return cat.includes('filme') || cat.includes('movie') || 
             (!cat.includes('serie') && !cat.includes('canal') && !cat.includes('tv'));
    });
    
    const series = entries.filter(e => {
      const nome = e.nome.toLowerCase();
      const cat = (e.categoria || '').toLowerCase();
      return cat.includes('serie') || cat.includes('series') || 
             nome.includes(' s0') || nome.includes(' s1') || nome.includes('temporada');
    });
    
    const canais = entries.filter(e => {
      const cat = (e.categoria || '').toLowerCase();
      return cat.includes('canal') || cat.includes('tv') || cat.includes('channel');
    });
    
    console.log(`📊 Distribuição: ${filmes.length} filmes, ${series.length} séries, ${canais.length} canais`);
    
    onProgress?.({
      step: 'sync',
      progress: 66,
      message: `💾 Sincronizando com Supabase...`,
    });
    
    // Sincronizar cada tipo
    if (filmes.length > 0) {
      const filmesResult = await syncFilmes(filmes);
      results.push(filmesResult);
    }
    
    if (series.length > 0) {
      const seriesResult = await syncSeries(series);
      results.push(seriesResult);
    }
    
    if (canais.length > 0) {
      const canaisResult = await syncCanais(canais);
      results.push(canaisResult);
    }
    
    onProgress?.({
      step: 'complete',
      progress: 100,
      message: `✅ Sincronização completa!`,
    });
    
    // Resumo final
    const totalInserted = results.reduce((sum, r) => sum + r.inserted, 0);
    const totalErrors = results.reduce((sum, r) => sum + r.errors.length, 0);
    
    console.log('');
    console.log('========================================');
    console.log('📊 RESUMO DA SINCRONIZAÇÃO');
    console.log('========================================');
    console.log(`✅ ${totalInserted} registros sincronizados`);
    console.log(`❌ ${totalErrors} erros encontrados`);
    console.log('========================================');
    
    return results;
  } catch (error) {
    console.error('❌ Erro na sincronização:', error);
    return [{
      success: false,
      type: 'canais',
      total: 0,
      inserted: 0,
      updated: 0,
      errors: [error instanceof Error ? error.message : 'Erro desconhecido'],
    }];
  }
}

/**
 * Alias para compatibilidade com código existente
 */
export const syncAllFromFIGMA1 = syncFromRemoteSource;
export const syncFile = async (
  owner: string,
  repo: string,
  path: string,
  type: 'filmes' | 'series' | 'canais',
  onProgress?: (progress: SyncProgress) => void
): Promise<SyncResult> => {
  // Ignora parâmetros GitHub e usa fonte remota
  const results = await syncFromRemoteSource(onProgress);
  return results.find(r => r.type === type) || {
    success: false,
    type,
    total: 0,
    inserted: 0,
    updated: 0,
    errors: ['Tipo não encontrado'],
  };
};
