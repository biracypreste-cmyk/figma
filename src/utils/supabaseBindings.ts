/**
 * 🔗 SISTEMA DE DATA BINDINGS PARA SUPABASE
 * 
 * Sistema completo para conectar componentes React ao Supabase automaticamente
 * com suporte a:
 * - Leitura e escrita de dados
 * - Cache automático
 * - Real-time subscriptions
 * - Fallback local
 * - TypeScript completo
 * 
 * @author RedFlix Platform
 * @version 1.0.0
 */

import { useState, useEffect, useCallback } from 'react';
import { projectId, publicAnonKey } from './supabase/info';

// ============================================================================
// TIPOS E INTERFACES
// ============================================================================

export interface SupabaseBindingOptions<T> {
  /** Chave única para identificar o dado no KV Store */
  key: string;
  /** Valor inicial/default */
  defaultValue: T;
  /** Habilitar cache em memória (padrão: true) */
  enableCache?: boolean;
  /** Tempo de cache em ms (padrão: 5 minutos) */
  cacheTime?: number;
  /** Habilitar real-time sync (padrão: false) */
  realtime?: boolean;
  /** Intervalo de polling para real-time em ms (padrão: 5000) */
  pollingInterval?: number;
  /** Callback quando dados mudam */
  onChange?: (data: T) => void;
  /** Callback para erros */
  onError?: (error: Error) => void;
}

export interface SupabaseBindingResult<T> {
  /** Dados atuais */
  data: T;
  /** Se está carregando */
  loading: boolean;
  /** Erro se houver */
  error: Error | null;
  /** Atualizar dados no Supabase */
  update: (newData: T) => Promise<void>;
  /** Recarregar dados do Supabase */
  refresh: () => Promise<void>;
  /** Limpar cache local */
  clearCache: () => void;
  /** Fonte dos dados (supabase, cache ou default) */
  source: 'supabase' | 'cache' | 'default';
}

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

// ============================================================================
// CACHE EM MEMÓRIA
// ============================================================================

const memoryCache = new Map<string, CacheEntry<any>>();

function getCachedData<T>(key: string, cacheTime: number): T | null {
  const cached = memoryCache.get(key);
  if (!cached) return null;
  
  const now = Date.now();
  if (now - cached.timestamp > cacheTime) {
    memoryCache.delete(key);
    return null;
  }
  
  return cached.data;
}

function setCachedData<T>(key: string, data: T): void {
  memoryCache.set(key, {
    data,
    timestamp: Date.now()
  });
}

function clearCachedData(key: string): void {
  memoryCache.delete(key);
}

// ============================================================================
// CLIENTE SUPABASE KV STORE
// ============================================================================

const KV_TABLE = 'kv_store_2363f5d6';
const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-2363f5d6`;

async function kvGet<T>(key: string): Promise<T | null> {
  try {
    const response = await fetch(`${SERVER_URL}/kv/${encodeURIComponent(key)}`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      }
    });
    
    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const result = await response.json();
    return result.value as T;
  } catch (error) {
    console.error(`[KV] Erro ao ler chave "${key}":`, error);
    return null;
  }
}

async function kvSet<T>(key: string, value: T): Promise<void> {
  try {
    const response = await fetch(`${SERVER_URL}/kv/${encodeURIComponent(key)}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ value })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
  } catch (error) {
    console.error(`[KV] Erro ao escrever chave "${key}":`, error);
    throw error;
  }
}

// ============================================================================
// HOOK PRINCIPAL: useSupabaseBinding
// ============================================================================

/**
 * Hook principal para binding de dados com Supabase
 * 
 * @example
 * ```tsx
 * // Binding simples
 * const { data, loading, update } = useSupabaseBinding({
 *   key: 'user_preferences',
 *   defaultValue: { theme: 'dark', language: 'pt' }
 * });
 * 
 * // Com real-time
 * const { data, loading, update } = useSupabaseBinding({
 *   key: 'notifications_count',
 *   defaultValue: 0,
 *   realtime: true,
 *   onChange: (count) => console.log('New count:', count)
 * });
 * ```
 */
export function useSupabaseBinding<T>(
  options: SupabaseBindingOptions<T>
): SupabaseBindingResult<T> {
  const {
    key,
    defaultValue,
    enableCache = true,
    cacheTime = 5 * 60 * 1000, // 5 minutos
    realtime = false,
    pollingInterval = 5000,
    onChange,
    onError
  } = options;

  const [data, setData] = useState<T>(defaultValue);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const [source, setSource] = useState<'supabase' | 'cache' | 'default'>('default');

  // ====== CARREGAR DADOS ======
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // 1. Verificar cache
      if (enableCache) {
        const cached = getCachedData<T>(key, cacheTime);
        if (cached !== null) {
          setData(cached);
          setSource('cache');
          setLoading(false);
          console.log(`[Binding] ✅ "${key}" carregado do cache`);
          return;
        }
      }

      // 2. Buscar do Supabase
      const value = await kvGet<T>(key);
      
      if (value !== null) {
        setData(value);
        setSource('supabase');
        if (enableCache) {
          setCachedData(key, value);
        }
        if (onChange) {
          onChange(value);
        }
        console.log(`[Binding] ✅ "${key}" carregado do Supabase`);
      } else {
        // 3. Usar valor padrão
        setData(defaultValue);
        setSource('default');
        console.log(`[Binding] ⚠️ "${key}" não encontrado, usando valor padrão`);
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Erro desconhecido');
      setError(error);
      setData(defaultValue);
      setSource('default');
      if (onError) {
        onError(error);
      }
      console.error(`[Binding] ❌ Erro ao carregar "${key}":`, error);
    } finally {
      setLoading(false);
    }
  }, [key, defaultValue, enableCache, cacheTime, onChange, onError]);

  // ====== ATUALIZAR DADOS ======
  const update = useCallback(async (newData: T) => {
    try {
      setLoading(true);
      setError(null);

      // 1. Atualizar no Supabase
      await kvSet(key, newData);

      // 2. Atualizar state local
      setData(newData);
      setSource('supabase');

      // 3. Atualizar cache
      if (enableCache) {
        setCachedData(key, newData);
      }

      // 4. Callback
      if (onChange) {
        onChange(newData);
      }

      console.log(`[Binding] ✅ "${key}" atualizado com sucesso`);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Erro ao atualizar');
      setError(error);
      if (onError) {
        onError(error);
      }
      console.error(`[Binding] ❌ Erro ao atualizar "${key}":`, error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [key, enableCache, onChange, onError]);

  // ====== REFRESH MANUAL ======
  const refresh = useCallback(async () => {
    if (enableCache) {
      clearCachedData(key);
    }
    await loadData();
  }, [key, enableCache, loadData]);

  // ====== LIMPAR CACHE ======
  const clearCache = useCallback(() => {
    clearCachedData(key);
    console.log(`[Binding] 🗑️ Cache de "${key}" limpo`);
  }, [key]);

  // ====== CARREGAR DADOS INICIALMENTE ======
  useEffect(() => {
    loadData();
  }, [loadData]);

  // ====== REAL-TIME POLLING ======
  useEffect(() => {
    if (!realtime) return;

    const interval = setInterval(() => {
      loadData();
    }, pollingInterval);

    return () => clearInterval(interval);
  }, [realtime, pollingInterval, loadData]);

  return {
    data,
    loading,
    error,
    update,
    refresh,
    clearCache,
    source
  };
}

// ============================================================================
// HOOKS ESPECIALIZADOS
// ============================================================================

/**
 * Binding para contador simples
 * 
 * @example
 * ```tsx
 * const { count, increment, decrement, reset } = useCounterBinding('likes_count');
 * ```
 */
export function useCounterBinding(key: string, initialValue = 0) {
  const { data, loading, update } = useSupabaseBinding({
    key,
    defaultValue: initialValue
  });

  const increment = useCallback(async (amount = 1) => {
    await update(data + amount);
  }, [data, update]);

  const decrement = useCallback(async (amount = 1) => {
    await update(data - amount);
  }, [data, update]);

  const reset = useCallback(async () => {
    await update(initialValue);
  }, [initialValue, update]);

  return {
    count: data,
    loading,
    increment,
    decrement,
    reset,
    setValue: update
  };
}

/**
 * Binding para lista de items
 * 
 * @example
 * ```tsx
 * const { items, addItem, removeItem, updateItem } = useListBinding('my_list', []);
 * ```
 */
export function useListBinding<T>(key: string, defaultValue: T[] = []) {
  const { data, loading, update } = useSupabaseBinding({
    key,
    defaultValue
  });

  const addItem = useCallback(async (item: T) => {
    await update([...data, item]);
  }, [data, update]);

  const removeItem = useCallback(async (index: number) => {
    const newList = data.filter((_, i) => i !== index);
    await update(newList);
  }, [data, update]);

  const updateItem = useCallback(async (index: number, newItem: T) => {
    const newList = [...data];
    newList[index] = newItem;
    await update(newList);
  }, [data, update]);

  const clear = useCallback(async () => {
    await update([]);
  }, [update]);

  return {
    items: data,
    loading,
    addItem,
    removeItem,
    updateItem,
    clear,
    setItems: update
  };
}

/**
 * Binding para objeto/configurações
 * 
 * @example
 * ```tsx
 * const { config, updateConfig, resetConfig } = useConfigBinding('user_settings', {
 *   theme: 'dark',
 *   language: 'pt'
 * });
 * 
 * // Atualizar campo específico
 * await updateConfig('theme', 'light');
 * ```
 */
export function useConfigBinding<T extends Record<string, any>>(
  key: string,
  defaultValue: T
) {
  const { data, loading, update } = useSupabaseBinding({
    key,
    defaultValue
  });

  const updateConfig = useCallback(async <K extends keyof T>(
    field: K,
    value: T[K]
  ) => {
    await update({ ...data, [field]: value });
  }, [data, update]);

  const resetConfig = useCallback(async () => {
    await update(defaultValue);
  }, [defaultValue, update]);

  return {
    config: data,
    loading,
    updateConfig,
    resetConfig,
    setConfig: update
  };
}

/**
 * Binding para toggle/boolean
 * 
 * @example
 * ```tsx
 * const { enabled, toggle, enable, disable } = useToggleBinding('notifications_enabled');
 * ```
 */
export function useToggleBinding(key: string, defaultValue = false) {
  const { data, loading, update } = useSupabaseBinding({
    key,
    defaultValue
  });

  const toggle = useCallback(async () => {
    await update(!data);
  }, [data, update]);

  const enable = useCallback(async () => {
    await update(true);
  }, [update]);

  const disable = useCallback(async () => {
    await update(false);
  }, [update]);

  return {
    enabled: data,
    loading,
    toggle,
    enable,
    disable,
    setValue: update
  };
}

// ============================================================================
// UTILITÁRIOS
// ============================================================================

/**
 * Limpa todo o cache de bindings
 */
export function clearAllBindingsCache() {
  memoryCache.clear();
  console.log('[Bindings] 🗑️ Todo cache limpo');
}

/**
 * Obtém estatísticas do cache
 */
export function getBindingsCacheStats() {
  return {
    size: memoryCache.size,
    keys: Array.from(memoryCache.keys())
  };
}

// Expor globalmente em desenvolvimento
if (typeof window !== 'undefined') {
  (window as any).redflixBindings = {
    clearCache: clearAllBindingsCache,
    getCacheStats: getBindingsCacheStats
  };
}
