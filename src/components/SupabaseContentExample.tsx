/**
 * 📖 EXEMPLO DE USO DO SISTEMA DE CONTEÚDO SUPABASE
 * 
 * Este componente demonstra como usar os hooks e funções
 * para integrar dados das tabelas 'conteudo' e 'fontes'
 * 
 * @author RedFlix Platform
 * @version 1.0.0
 */

import { useState } from 'react';
import {
  useSupabaseFilmes,
  useSupabaseSeries,
  useSupabaseCanais,
  useSupabasePopular,
  useSupabaseTopRated,
  useSupabaseRecente,
  useSupabaseFontes
} from '../utils/useSupabaseContent';
import { getConteudoStats, checkSupabaseConnection } from '../utils/supabaseContent';

export function SupabaseContentExample() {
  const [showStats, setShowStats] = useState(false);
  const [stats, setStats] = useState<any>(null);
  const [connectionStatus, setConnectionStatus] = useState<boolean | null>(null);

  // Exemplos de uso dos hooks
  const filmes = useSupabaseFilmes(10);
  const series = useSupabaseSeries(10);
  const canais = useSupabaseCanais(10);
  const popular = useSupabasePopular('filme', 5);
  const topRated = useSupabaseTopRated('serie', 5);
  const recente = useSupabaseRecente(undefined, 5);
  const fontes = useSupabaseFontes();

  const handleCheckConnection = async () => {
    const isConnected = await checkSupabaseConnection();
    setConnectionStatus(isConnected);
  };

  const handleGetStats = async () => {
    const statsData = await getConteudoStats();
    setStats(statsData);
    setShowStats(true);
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">
            🎬 Sistema de Conteúdo Supabase - RedFlix
          </h1>
          <p className="text-gray-400 mb-6">
            Demonstração de integração com as tabelas 'conteudo' e 'fontes' do Supabase
          </p>

          {/* Connection & Stats */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={handleCheckConnection}
              className="px-6 py-2 bg-[#E50914] hover:bg-[#F40612] rounded transition-colors"
            >
              Verificar Conexão
            </button>
            <button
              onClick={handleGetStats}
              className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded transition-colors"
            >
              Obter Estatísticas
            </button>
          </div>

          {/* Connection Status */}
          {connectionStatus !== null && (
            <div className={`p-4 rounded mb-4 ${connectionStatus ? 'bg-green-900/50' : 'bg-red-900/50'}`}>
              {connectionStatus ? (
                <p>✅ Conexão com Supabase estabelecida com sucesso!</p>
              ) : (
                <p>❌ Erro ao conectar com Supabase</p>
              )}
            </div>
          )}

          {/* Stats */}
          {showStats && stats && (
            <div className="bg-gray-800 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-bold mb-4">📊 Estatísticas do Conteúdo</h3>
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-gray-700 p-4 rounded">
                  <p className="text-gray-400 text-sm">Total</p>
                  <p className="text-3xl font-bold">{stats.total}</p>
                </div>
                <div className="bg-gray-700 p-4 rounded">
                  <p className="text-gray-400 text-sm">Filmes</p>
                  <p className="text-3xl font-bold">{stats.filmes}</p>
                </div>
                <div className="bg-gray-700 p-4 rounded">
                  <p className="text-gray-400 text-sm">Séries</p>
                  <p className="text-3xl font-bold">{stats.series}</p>
                </div>
                <div className="bg-gray-700 p-4 rounded">
                  <p className="text-gray-400 text-sm">Canais</p>
                  <p className="text-3xl font-bold">{stats.canais}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Content Sections */}
        <div className="space-y-8">
          {/* Filmes */}
          <Section
            title="🎬 Filmes (10 primeiros)"
            loading={filmes.loading}
            error={filmes.error}
            count={filmes.total}
            onRefresh={filmes.refresh}
          >
            <ItemsList items={filmes.data} />
          </Section>

          {/* Séries */}
          <Section
            title="📺 Séries (10 primeiras)"
            loading={series.loading}
            error={series.error}
            count={series.total}
            onRefresh={series.refresh}
          >
            <ItemsList items={series.data} />
          </Section>

          {/* Canais */}
          <Section
            title="📡 Canais (10 primeiros)"
            loading={canais.loading}
            error={canais.error}
            count={canais.total}
            onRefresh={canais.refresh}
          >
            <ItemsList items={canais.data} />
          </Section>

          {/* Popular */}
          <Section
            title="🔥 Filmes Populares (Top 5)"
            loading={popular.loading}
            error={popular.error}
            count={popular.total}
            onRefresh={popular.refresh}
          >
            <ItemsList items={popular.data} showRating />
          </Section>

          {/* Top Rated */}
          <Section
            title="⭐ Séries Mais Bem Avaliadas (Top 5)"
            loading={topRated.loading}
            error={topRated.error}
            count={topRated.total}
            onRefresh={topRated.refresh}
          >
            <ItemsList items={topRated.data} showRating />
          </Section>

          {/* Recentes */}
          <Section
            title="🆕 Adicionados Recentemente (5 últimos)"
            loading={recente.loading}
            error={recente.error}
            count={recente.total}
            onRefresh={recente.refresh}
          >
            <ItemsList items={recente.data} />
          </Section>

          {/* Fontes */}
          <Section
            title="🌐 Fontes de Streaming"
            loading={fontes.loading}
            error={fontes.error}
            count={fontes.fontes.length}
            onRefresh={fontes.refresh}
          >
            <div className="space-y-2">
              {fontes.fontes.map((fonte) => (
                <div key={fonte.id} className="bg-gray-700 p-4 rounded">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold">{fonte.nome}</h4>
                      <p className="text-sm text-gray-400 truncate max-w-lg">{fonte.url}</p>
                    </div>
                    <span className={`px-3 py-1 rounded text-sm ${fonte.ativo ? 'bg-green-600' : 'bg-red-600'}`}>
                      {fonte.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Code Example */}
        <div className="mt-12 bg-gray-900 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-4">💻 Exemplo de Código</h3>
          <pre className="text-sm text-green-400 overflow-x-auto">
{`import { useSupabaseFilmes, useSupabaseSeries } from '../utils/useSupabaseContent';

function MyComponent() {
  // Buscar filmes
  const { data, movies, loading, error } = useSupabaseFilmes(20);
  
  // Buscar séries populares
  const popular = useSupabasePopular('serie', 10);
  
  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error.message}</div>;
  
  return (
    <div>
      {movies.map(movie => (
        <div key={movie.id}>{movie.title}</div>
      ))}
    </div>
  );
}`}
          </pre>
        </div>
      </div>
    </div>
  );
}

// Helper Components
function Section({ title, loading, error, count, onRefresh, children }: any) {
  return (
    <div className="bg-gray-800 p-6 rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm">{count} itens</span>
          <button
            onClick={onRefresh}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded transition-colors text-sm"
          >
            🔄 Atualizar
          </button>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin h-8 w-8 border-4 border-[#E50914] border-t-transparent rounded-full"></div>
        </div>
      )}

      {error && (
        <div className="bg-red-900/50 p-4 rounded">
          <p>❌ Erro: {error.message}</p>
        </div>
      )}

      {!loading && !error && children}
    </div>
  );
}

function ItemsList({ items, showRating = false }: any) {
  if (items.length === 0) {
    return <p className="text-gray-400 py-4">Nenhum item encontrado</p>;
  }

  return (
    <div className="space-y-2">
      {items.map((item: any, index: number) => (
        <div key={item.id} className="bg-gray-700 p-4 rounded flex items-center justify-between hover:bg-gray-600 transition-colors">
          <div className="flex items-center gap-4">
            <span className="text-gray-400 font-mono text-sm">#{index + 1}</span>
            <div>
              <h4 className="font-bold">{item.titulo}</h4>
              <p className="text-sm text-gray-400">
                {item.tipo} {item.ano && `• ${item.ano}`}
                {showRating && item.avaliacao && ` • ⭐ ${item.avaliacao.toFixed(1)}`}
                {item.popularidade && ` • 🔥 ${item.popularidade.toFixed(0)}`}
              </p>
            </div>
          </div>
          {item.poster && (
            <img 
              src={item.poster} 
              alt={item.titulo}
              className="h-16 w-auto rounded"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
