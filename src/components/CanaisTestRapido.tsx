/**
 * 🧪 COMPONENTE DE TESTE RÁPIDO - SISTEMA DE CANAIS
 * 
 * Este componente testa se os canais estão sendo importados e carregados corretamente.
 * 
 * COMO USAR:
 * 1. Importe no App.tsx: import { CanaisTestRapido } from './components/CanaisTestRapido';
 * 2. Adicione no render: <CanaisTestRapido />
 * 3. Abra o console do navegador (F12)
 * 4. Veja os resultados do teste
 */

import { useEffect, useState } from 'react';
import { CANAIS_BRASILEIROS } from './canaislink';

export function CanaisTestRapido() {
  const [testResult, setTestResult] = useState<string>('Executando testes...');

  useEffect(() => {
    console.log('🧪 ========================================');
    console.log('🧪 TESTE RÁPIDO - SISTEMA DE CANAIS');
    console.log('🧪 ========================================');

    // Teste 1: Importação
    console.log('\n📦 TESTE 1: Importação do arquivo');
    const teste1 = typeof CANAIS_BRASILEIROS !== 'undefined';
    console.log(teste1 ? '✅ CANAIS_BRASILEIROS importado' : '❌ ERRO: CANAIS_BRASILEIROS não importado');

    // Teste 2: Tipo correto
    console.log('\n🔍 TESTE 2: Tipo de dados');
    const teste2 = Array.isArray(CANAIS_BRASILEIROS);
    console.log(teste2 ? '✅ É um array' : '❌ ERRO: Não é um array');
    console.log('   Tipo:', typeof CANAIS_BRASILEIROS);

    // Teste 3: Quantidade
    console.log('\n📊 TESTE 3: Quantidade de canais');
    const quantidade = CANAIS_BRASILEIROS?.length || 0;
    const teste3 = quantidade > 0;
    console.log(teste3 ? `✅ ${quantidade} canais encontrados` : '❌ ERRO: Array vazio');

    // Teste 4: Estrutura dos dados
    console.log('\n🏗️ TESTE 4: Estrutura dos dados');
    if (CANAIS_BRASILEIROS && CANAIS_BRASILEIROS.length > 0) {
      const primeiroCanal = CANAIS_BRASILEIROS[0];
      const temNome = !!primeiroCanal.nome;
      const temLogo = !!primeiroCanal.logo;
      const temLink = !!primeiroCanal.link;
      const linkValido = primeiroCanal.link?.includes('m3u8');

      console.log(temNome ? '✅ Propriedade "nome" presente' : '❌ Propriedade "nome" ausente');
      console.log(temLogo ? '✅ Propriedade "logo" presente' : '❌ Propriedade "logo" ausente');
      console.log(temLink ? '✅ Propriedade "link" presente' : '❌ Propriedade "link" ausente');
      console.log(linkValido ? '✅ Link é m3u8' : '❌ Link não é m3u8');

      console.log('\n📝 Exemplo do primeiro canal:');
      console.log('   Nome:', primeiroCanal.nome);
      console.log('   Logo:', primeiroCanal.logo?.substring(0, 50) + '...');
      console.log('   Link:', primeiroCanal.link?.substring(0, 50) + '...');
    }

    // Teste 5: Categorização
    console.log('\n🎯 TESTE 5: Distribuição por categoria');
    const categorias: { [key: string]: number } = {};
    CANAIS_BRASILEIROS?.forEach(canal => {
      const nome = canal.nome.toLowerCase();
      let categoria = 'OUTROS';
      
      if (nome.includes('globo') || nome.includes('sbt') || nome.includes('record') || nome.includes('band')) {
        categoria = 'ABERTOS';
      } else if (nome.includes('espn') || nome.includes('sportv') || nome.includes('premiere')) {
        categoria = 'ESPORTE';
      } else if (nome.includes('hbo') || nome.includes('telecine')) {
        categoria = 'FILMES';
      } else if (nome.includes('cartoon') || nome.includes('discovery kids') || nome.includes('nick')) {
        categoria = 'INFANTIL';
      }

      categorias[categoria] = (categorias[categoria] || 0) + 1;
    });

    console.log('   Distribuição:');
    Object.entries(categorias).forEach(([cat, count]) => {
      console.log(`   - ${cat}: ${count} canais`);
    });

    // Teste 6: URLs válidas
    console.log('\n🔗 TESTE 6: Validação de URLs');
    const urlsValidas = CANAIS_BRASILEIROS?.filter(c => c.link?.includes('m3u8')).length || 0;
    const teste6 = urlsValidas === quantidade;
    console.log(teste6 ? `✅ Todas as ${urlsValidas} URLs são m3u8` : `⚠️ ${urlsValidas}/${quantidade} URLs são m3u8`);

    // Teste 7: Logos presentes
    console.log('\n🖼️ TESTE 7: Logos');
    const comLogo = CANAIS_BRASILEIROS?.filter(c => c.logo && c.logo.trim() !== '').length || 0;
    console.log(`   ${comLogo}/${quantidade} canais com logo (${Math.round((comLogo/quantidade)*100)}%)`);

    // Resultado final
    console.log('\n🏁 RESULTADO FINAL:');
    const todosTestesPassaram = teste1 && teste2 && teste3 && teste6;
    
    if (todosTestesPassaram) {
      console.log('✅ ✅ ✅ TODOS OS TESTES PASSARAM! ✅ ✅ ✅');
      console.log('🎉 O sistema de canais está funcionando corretamente!');
      console.log('📺 Acesse a página "Canais" para visualizar.');
      setTestResult('✅ TODOS OS TESTES PASSARAM!');
    } else {
      console.log('❌ ALGUNS TESTES FALHARAM');
      console.log('🔧 Verifique os logs acima para identificar o problema.');
      setTestResult('❌ Testes falharam - veja o console');
    }

    console.log('🧪 ========================================\n');

  }, []);

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      background: testResult.includes('✅') ? '#10b981' : '#ef4444',
      color: 'white',
      padding: '12px 20px',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: 'bold',
      zIndex: 9999,
      boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
      fontFamily: 'monospace'
    }}>
      🧪 {testResult}
    </div>
  );
}
