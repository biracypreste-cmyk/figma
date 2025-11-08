/**
 * 📘 EXEMPLOS DE USO DO SISTEMA DE DATA BINDINGS
 * 
 * Este arquivo contém exemplos práticos de como usar o sistema de bindings
 * do Supabase para conectar componentes React aos dados.
 */

import { useState } from 'react';
import {
  useSupabaseBinding,
  useCounterBinding,
  useListBinding,
  useConfigBinding,
  useToggleBinding
} from '../../utils/supabaseBindings';

// ============================================================================
// EXEMPLO 1: BINDING BÁSICO
// ============================================================================

export function ExemploBindingBasico() {
  const { data: username, loading, update } = useSupabaseBinding({
    key: 'user_name',
    defaultValue: 'Visitante'
  });

  const [inputValue, setInputValue] = useState('');

  const handleSave = async () => {
    await update(inputValue);
    setInputValue('');
  };

  return (
    <div className="bg-[#181818] p-6 rounded-lg">
      <h3 className="text-white text-xl mb-4">Binding Básico</h3>
      
      {loading ? (
        <div className="text-gray-400">Carregando...</div>
      ) : (
        <div className="space-y-4">
          <div className="text-white">
            Olá, <span className="text-[#E50914] font-bold">{username}</span>!
          </div>
          
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Novo nome"
              className="flex-1 bg-[#333] text-white px-4 py-2 rounded"
            />
            <button
              onClick={handleSave}
              className="bg-[#E50914] text-white px-6 py-2 rounded hover:bg-[#f40612]"
            >
              Salvar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// EXEMPLO 2: CONTADOR
// ============================================================================

export function ExemploContador() {
  const { count, loading, increment, decrement, reset } = useCounterBinding(
    'views_count',
    0
  );

  return (
    <div className="bg-[#181818] p-6 rounded-lg">
      <h3 className="text-white text-xl mb-4">Contador de Visualizações</h3>
      
      {loading ? (
        <div className="text-gray-400">Carregando...</div>
      ) : (
        <div className="space-y-4">
          <div className="text-center">
            <div className="text-5xl font-bold text-[#E50914] mb-2">
              {count.toLocaleString()}
            </div>
            <div className="text-gray-400">visualizações</div>
          </div>
          
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => increment()}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              +1
            </button>
            <button
              onClick={() => decrement()}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              -1
            </button>
            <button
              onClick={() => reset()}
              className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// EXEMPLO 3: LISTA (MINHA LISTA DE FILMES)
// ============================================================================

interface MovieInList {
  id: number;
  title: string;
  addedAt: string;
}

export function ExemploMinhaLista() {
  const { items: movies, loading, addItem, removeItem } = useListBinding<MovieInList>(
    'my_movie_list',
    []
  );

  const [newTitle, setNewTitle] = useState('');

  const handleAdd = async () => {
    if (!newTitle.trim()) return;
    
    const newMovie: MovieInList = {
      id: Date.now(),
      title: newTitle,
      addedAt: new Date().toISOString()
    };
    
    await addItem(newMovie);
    setNewTitle('');
  };

  return (
    <div className="bg-[#181818] p-6 rounded-lg">
      <h3 className="text-white text-xl mb-4">Minha Lista</h3>
      
      {loading ? (
        <div className="text-gray-400">Carregando...</div>
      ) : (
        <div className="space-y-4">
          {/* Input para adicionar */}
          <div className="flex gap-2">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
              placeholder="Nome do filme"
              className="flex-1 bg-[#333] text-white px-4 py-2 rounded"
            />
            <button
              onClick={handleAdd}
              className="bg-[#E50914] text-white px-6 py-2 rounded hover:bg-[#f40612]"
            >
              Adicionar
            </button>
          </div>

          {/* Lista de filmes */}
          <div className="space-y-2">
            {movies.length === 0 ? (
              <div className="text-gray-500 text-center py-8">
                Nenhum filme na lista
              </div>
            ) : (
              movies.map((movie, index) => (
                <div
                  key={movie.id}
                  className="bg-[#2a2a2a] p-4 rounded flex items-center justify-between"
                >
                  <div>
                    <div className="text-white font-medium">{movie.title}</div>
                    <div className="text-gray-400 text-sm">
                      Adicionado em {new Date(movie.addedAt).toLocaleDateString('pt-BR')}
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(index)}
                    className="text-red-500 hover:text-red-400 px-3 py-1"
                  >
                    Remover
                  </button>
                </div>
              ))
            )}
          </div>

          {movies.length > 0 && (
            <div className="text-gray-400 text-sm text-center">
              {movies.length} filme{movies.length !== 1 ? 's' : ''} na lista
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// EXEMPLO 4: CONFIGURAÇÕES
// ============================================================================

interface UserSettings {
  theme: 'dark' | 'light';
  language: 'pt' | 'en' | 'es';
  notifications: boolean;
  autoplay: boolean;
}

export function ExemploConfiguracoes() {
  const { config, loading, updateConfig, resetConfig } = useConfigBinding<UserSettings>(
    'user_settings',
    {
      theme: 'dark',
      language: 'pt',
      notifications: true,
      autoplay: false
    }
  );

  return (
    <div className="bg-[#181818] p-6 rounded-lg">
      <h3 className="text-white text-xl mb-4">Configurações</h3>
      
      {loading ? (
        <div className="text-gray-400">Carregando...</div>
      ) : (
        <div className="space-y-4">
          {/* Tema */}
          <div className="flex items-center justify-between">
            <span className="text-white">Tema</span>
            <select
              value={config.theme}
              onChange={(e) => updateConfig('theme', e.target.value as 'dark' | 'light')}
              className="bg-[#333] text-white px-4 py-2 rounded"
            >
              <option value="dark">Escuro</option>
              <option value="light">Claro</option>
            </select>
          </div>

          {/* Idioma */}
          <div className="flex items-center justify-between">
            <span className="text-white">Idioma</span>
            <select
              value={config.language}
              onChange={(e) => updateConfig('language', e.target.value as 'pt' | 'en' | 'es')}
              className="bg-[#333] text-white px-4 py-2 rounded"
            >
              <option value="pt">Português</option>
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
          </div>

          {/* Notificações */}
          <div className="flex items-center justify-between">
            <span className="text-white">Notificações</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={config.notifications}
                onChange={(e) => updateConfig('notifications', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#E50914]"></div>
            </label>
          </div>

          {/* Autoplay */}
          <div className="flex items-center justify-between">
            <span className="text-white">Autoplay</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={config.autoplay}
                onChange={(e) => updateConfig('autoplay', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#E50914]"></div>
            </label>
          </div>

          {/* Botão Reset */}
          <button
            onClick={() => resetConfig()}
            className="w-full bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 mt-4"
          >
            Restaurar Padrões
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// EXEMPLO 5: TOGGLE/BOOLEAN
// ============================================================================

export function ExemploToggle() {
  const { enabled, loading, toggle, enable, disable } = useToggleBinding(
    'premium_mode',
    false
  );

  return (
    <div className="bg-[#181818] p-6 rounded-lg">
      <h3 className="text-white text-xl mb-4">Modo Premium</h3>
      
      {loading ? (
        <div className="text-gray-400">Carregando...</div>
      ) : (
        <div className="space-y-4">
          <div className="text-center">
            <div className={`text-6xl mb-4 ${enabled ? 'text-yellow-500' : 'text-gray-500'}`}>
              {enabled ? '👑' : '🔒'}
            </div>
            <div className="text-white text-lg">
              Status: {enabled ? (
                <span className="text-yellow-500 font-bold">PREMIUM</span>
              ) : (
                <span className="text-gray-400">Gratuito</span>
              )}
            </div>
          </div>

          <div className="flex gap-2 justify-center">
            <button
              onClick={() => toggle()}
              className={`px-6 py-2 rounded font-bold ${
                enabled 
                  ? 'bg-yellow-600 hover:bg-yellow-700' 
                  : 'bg-[#E50914] hover:bg-[#f40612]'
              } text-white`}
            >
              {enabled ? 'Desativar' : 'Ativar'} Premium
            </button>
          </div>

          {enabled && (
            <div className="bg-yellow-900/20 border border-yellow-500/30 rounded p-4">
              <h4 className="text-yellow-500 font-bold mb-2">Benefícios Premium:</h4>
              <ul className="text-gray-300 text-sm space-y-1 list-disc list-inside">
                <li>Sem anúncios</li>
                <li>Downloads ilimitados</li>
                <li>Qualidade 4K Ultra HD</li>
                <li>4 telas simultâneas</li>
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// COMPONENTE DEMO COMPLETO
// ============================================================================

export function SupabaseBindingsDemoPage() {
  return (
    <div className="min-h-screen bg-black py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            🔗 Sistema de Data Bindings
          </h1>
          <p className="text-gray-400 text-lg">
            Exemplos práticos de como conectar componentes ao Supabase
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ExemploBindingBasico />
          <ExemploContador />
          <ExemploMinhaLista />
          <ExemploConfiguracoes />
          <ExemploToggle />
          
          {/* Informações */}
          <div className="bg-[#181818] p-6 rounded-lg md:col-span-2">
            <h3 className="text-white text-xl mb-4">ℹ️ Como Usar</h3>
            <div className="text-gray-300 space-y-2 text-sm">
              <p>
                <strong className="text-[#E50914]">1. Binding Básico:</strong> Use <code className="bg-[#333] px-2 py-1 rounded">useSupabaseBinding</code> para qualquer tipo de dado
              </p>
              <p>
                <strong className="text-[#E50914]">2. Contador:</strong> Use <code className="bg-[#333] px-2 py-1 rounded">useCounterBinding</code> para números com increment/decrement
              </p>
              <p>
                <strong className="text-[#E50914]">3. Lista:</strong> Use <code className="bg-[#333] px-2 py-1 rounded">useListBinding</code> para arrays com add/remove/update
              </p>
              <p>
                <strong className="text-[#E50914]">4. Configurações:</strong> Use <code className="bg-[#333] px-2 py-1 rounded">useConfigBinding</code> para objetos com update por campo
              </p>
              <p>
                <strong className="text-[#E50914]">5. Toggle:</strong> Use <code className="bg-[#333] px-2 py-1 rounded">useToggleBinding</code> para boolean com toggle/enable/disable
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
