# 🧪 TESTE RÁPIDO - Integração Supabase

## ✅ Como Testar a Integração

Este guia permite testar a integração com Supabase em **menos de 5 minutos**.

---

## 🚀 Teste 1: Verificar Conexão (1 minuto)

### No Console do Navegador

Abra o console (F12) e execute:

```javascript
// Importar função de verificação
const { checkSupabaseConnection } = await import('./utils/supabaseContent');

// Testar conexão
const connected = await checkSupabaseConnection();
console.log('Conexão:', connected ? '✅ OK' : '❌ FALHOU');
```

**Resultado Esperado:**
```
[Supabase Content] ✅ Conexão OK
Conexão: ✅ OK
```

---

## 🚀 Teste 2: Obter Estatísticas (1 minuto)

```javascript
// Importar função
const { getConteudoStats } = await import('./utils/supabaseContent');

// Buscar estatísticas
const stats = await getConteudoStats();
console.table(stats);
```

**Resultado Esperado:**
```
┌─────────────┬────────┐
│   (index)   │ Values │
├─────────────┼────────┤
│    total    │  1500  │
│   filmes    │   800  │
│   series    │   600  │
│   canais    │   100  │
└─────────────┴────────┘
```

---

## 🚀 Teste 3: Buscar Filmes (1 minuto)

```javascript
// Importar função
const { getFilmes } = await import('./utils/supabaseContent');

// Buscar primeiros 10 filmes
const filmes = await getFilmes(10);
console.log(`✅ ${filmes.length} filmes carregados`);
console.table(filmes.map(f => ({ id: f.id, titulo: f.titulo, avaliacao: f.avaliacao })));
```

**Resultado Esperado:**
```
[Supabase Content] 🔍 Buscando conteúdo: { tipo: 'filme', limit: 10 }
[Supabase Content] ✅ 10 itens carregados
✅ 10 filmes carregados

┌─────────┬─────┬───────────────────┬───────────┐
│ (index) │ id  │      titulo       │ avaliacao │
├─────────┼─────┼───────────────────┼───────────┤
│    0    │ 123 │   'Matrix'        │    8.7    │
│    1    │ 124 │   'Inception'     │    8.8    │
│   ...   │ ... │       ...         │    ...    │
└─────────┴─────┴───────────────────┴───────────┘
```

---

## 🚀 Teste 4: Buscar Séries (1 minuto)

```javascript
// Importar função
const { getSeries } = await import('./utils/supabaseContent');

// Buscar primeiras 10 séries
const series = await getSeries(10);
console.log(`✅ ${series.length} séries carregadas`);
console.table(series.map(s => ({ id: s.id, titulo: s.titulo, popularidade: s.popularidade })));
```

---

## 🚀 Teste 5: Buscar Canais (1 minuto)

```javascript
// Importar função
const { getCanais } = await import('./utils/supabaseContent');

// Buscar todos os canais
const canais = await getCanais();
console.log(`✅ ${canais.length} canais carregados`);
console.table(canais.map(c => ({ id: c.id, titulo: c.titulo, url: c.url })));
```

---

## 🚀 Teste 6: Buscar Conteúdo Popular (1 minuto)

```javascript
// Importar função
const { getConteudoPopular } = await import('./utils/supabaseContent');

// Buscar filmes populares
const popularFilmes = await getConteudoPopular('filme', 5);
console.log('🔥 Top 5 Filmes Populares:');
popularFilmes.forEach((f, i) => {
  console.log(`${i+1}. ${f.titulo} (Popularidade: ${f.popularidade?.toFixed(1)})`);
});

// Buscar séries populares
const popularSeries = await getConteudoPopular('serie', 5);
console.log('\n📺 Top 5 Séries Populares:');
popularSeries.forEach((s, i) => {
  console.log(`${i+1}. ${s.titulo} (Popularidade: ${s.popularidade?.toFixed(1)})`);
});
```

**Resultado Esperado:**
```
🔥 Top 5 Filmes Populares:
1. Avatar (Popularidade: 95.5)
2. Titanic (Popularidade: 93.2)
3. Matrix (Popularidade: 91.8)
4. Inception (Popularidade: 90.1)
5. Interstellar (Popularidade: 89.5)

📺 Top 5 Séries Populares:
1. Breaking Bad (Popularidade: 98.2)
2. Game of Thrones (Popularidade: 96.5)
3. Stranger Things (Popularidade: 95.1)
4. The Crown (Popularidade: 92.8)
5. The Mandalorian (Popularidade: 91.3)
```

---

## 🚀 Teste 7: Buscar por Título (1 minuto)

```javascript
// Importar função
const { searchConteudo } = await import('./utils/supabaseContent');

// Buscar por "Matrix"
const results = await searchConteudo('matrix');
console.log(`🔍 Resultados para "matrix": ${results.length} itens`);
console.table(results.map(r => ({ tipo: r.tipo, titulo: r.titulo, ano: r.ano })));
```

---

## 🚀 Teste 8: Buscar Fontes (1 minuto)

```javascript
// Importar função
const { getAllFontes } = await import('./utils/supabaseContent');

// Buscar todas as fontes ativas
const fontes = await getAllFontes(true);
console.log(`🌐 ${fontes.length} fontes ativas`);
console.table(fontes.map(f => ({ id: f.id, nome: f.nome, ativo: f.ativo })));
```

---

## 🚀 Teste 9: Conversão para TMDB (1 minuto)

```javascript
// Importar funções
const { getFilmes, conteudoArrayToMovies } = await import('./utils/supabaseContent');

// Buscar filmes
const filmes = await getFilmes(5);
console.log('📊 Dados do Supabase (ConteudoItem):');
console.table(filmes.map(f => ({ id: f.id, titulo: f.titulo, tipo: f.tipo })));

// Converter para formato TMDB
const movies = conteudoArrayToMovies(filmes);
console.log('\n🎬 Convertido para TMDB (Movie):');
console.table(movies.map(m => ({ id: m.id, title: m.title, media_type: m.media_type })));
```

**Resultado Esperado:**
```
📊 Dados do Supabase (ConteudoItem):
┌─────────┬─────┬──────────────┬────────┐
│ (index) │ id  │    titulo    │  tipo  │
├─────────┼─────┼──────────────┼────────┤
│    0    │ 123 │   'Matrix'   │ 'filme'│
└─────────┴─────┴──────────────┴────────┘

🎬 Convertido para TMDB (Movie):
┌─────────┬─────┬──────────────┬────────────┐
│ (index) │ id  │    title     │ media_type │
├─────────┼─────┼──────────────┼────────────┤
│    0    │ 123 │   'Matrix'   │  'movie'   │
└─────────┴─────┴──────────────┴────────────┘
```

---

## 🎯 Teste Completo em Componente React

Crie um componente de teste simples:

```tsx
import { useSupabaseFilmes } from '../utils/useSupabaseContent';

function TesteSupabase() {
  const { data, movies, loading, error, total } = useSupabaseFilmes(10);
  
  if (loading) return <div>⏳ Carregando...</div>;
  if (error) return <div>❌ Erro: {error.message}</div>;
  
  return (
    <div className="p-8 bg-gray-900 text-white">
      <h1 className="text-2xl font-bold mb-4">
        ✅ Teste de Integração Supabase
      </h1>
      
      <p className="mb-4">
        Total de filmes carregados: <strong>{total}</strong>
      </p>
      
      <div className="space-y-2">
        {movies.map((movie) => (
          <div key={movie.id} className="bg-gray-800 p-4 rounded">
            <h3 className="font-bold">{movie.title}</h3>
            <p className="text-sm text-gray-400">
              ID: {movie.id} | Avaliação: ⭐ {movie.vote_average?.toFixed(1)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

---

## ✅ Checklist de Testes

Marque cada teste conforme for executando:

- [ ] **Teste 1**: Verificar conexão
- [ ] **Teste 2**: Obter estatísticas
- [ ] **Teste 3**: Buscar filmes
- [ ] **Teste 4**: Buscar séries
- [ ] **Teste 5**: Buscar canais
- [ ] **Teste 6**: Buscar conteúdo popular
- [ ] **Teste 7**: Buscar por título
- [ ] **Teste 8**: Buscar fontes
- [ ] **Teste 9**: Conversão para TMDB
- [ ] **Teste 10**: Componente React

---

## 🔍 Debugging

### Se algo não funcionar:

1. **Verificar console do navegador**
   - Procure por erros em vermelho
   - Verifique logs do Supabase

2. **Verificar conexão de rede**
   - Abra DevTools > Network
   - Procure por requisições para `glnmajvrxdwfyedsuaxx.supabase.co`

3. **Verificar dados no Supabase**
   - Acesse: https://glnmajvrxdwfyedsuaxx.supabase.co
   - Verifique se as tabelas `conteudo` e `fontes` existem e têm dados

4. **Verificar imports**
   - Certifique-se de que os arquivos foram criados corretamente
   - Verifique se não há erros de TypeScript

---

## 📊 Resultados Esperados

Após executar todos os testes, você deve ver:

✅ **Conexão estabelecida**  
✅ **Estatísticas carregadas**  
✅ **Filmes carregados**  
✅ **Séries carregadas**  
✅ **Canais carregados**  
✅ **Conteúdo popular carregado**  
✅ **Busca funcionando**  
✅ **Fontes carregadas**  
✅ **Conversão funcionando**  
✅ **Componente React funcionando**  

---

## 🎉 Testes Bem-Sucedidos?

Se todos os testes passarem, a integração com Supabase está **100% funcional**!

Você pode agora:
1. Integrar os hooks nas páginas do RedFlix
2. Substituir dados mockados por dados reais
3. Começar a usar o sistema em produção

---

## 📝 Notas Importantes

- Todos os testes podem ser executados no console do navegador
- Não é necessário modificar código para testar
- Os testes são não-destrutivos (apenas leitura)
- Execute os testes em ordem para melhor compreensão

---

## 🚨 Problemas Comuns

### Erro: "Cannot find module"
**Solução**: Verifique se todos os arquivos foram criados corretamente

### Erro: "Connection refused"
**Solução**: Verifique a conexão de internet e se o Supabase está online

### Erro: "Table does not exist"
**Solução**: Verifique se as tabelas `conteudo` e `fontes` existem no Supabase

### Nenhum dado retornado
**Solução**: Verifique se as tabelas têm dados no Supabase

---

**✨ Boa sorte com os testes!**

**Desenvolvido com ❤️ pela equipe RedFlix**
