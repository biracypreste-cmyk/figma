# 🧪 TESTE RÁPIDO - Integração Supabase nas Páginas

## ✅ Como Testar (5 Minutos)

### Passo 1: Abrir Console (F12)

1. Abra o navegador
2. Pressione **F12** para abrir DevTools
3. Clique na aba **Console**

---

### Passo 2: Testar Página de Filmes

1. **Navegue para:** Filmes (no menu principal)

2. **Observe o console**, você deve ver:

```
🎬 [MoviesPage] Carregando filmes...
[Supabase Content] 🔍 Buscando conteúdo: { tipo: 'filme' }
[Supabase Content] ✅ 150 itens carregados
[useSupabaseFilmes] ✅ 150 itens carregados
✅ [MoviesPage] 150 filmes populares do Supabase
🎉 [MoviesPage] Total de 150 filmes carregados
```

3. **Se ver dados do TMDB** (fallback):
```
⚠️ [MoviesPage] Supabase vazio, usando TMDB fallback...
✅ [MoviesPage] 20 filmes do TMDB
```

4. **Resultado Esperado:**
   - ✅ Lista de filmes aparece na tela
   - ✅ Posters carregam corretamente
   - ✅ Informações (título, ano, nota) aparecem

---

### Passo 3: Testar Filtro de Gênero

1. **Na página de Filmes**, clique no dropdown de gênero
2. **Selecione:** Ação
3. **Observe o console:**

```
✅ [MoviesPage] 45 filmes do gênero 28
🎉 [MoviesPage] Total de 45 filmes carregados
```

4. **Resultado Esperado:**
   - ✅ Lista filtra para mostrar apenas filmes de ação
   - ✅ Contador atualiza: "45 filmes - Ação"

---

### Passo 4: Testar Página de Séries

1. **Navegue para:** Séries (no menu principal)

2. **Observe o console:**

```
📺 [SeriesPage] Carregando séries...
[Supabase Content] 🔍 Buscando conteúdo: { tipo: 'serie' }
[Supabase Content] ✅ 120 itens carregados
[useSupabaseSeries] ✅ 120 itens carregados
✅ [SeriesPage] 120 séries populares do Supabase
🎉 [SeriesPage] Total de 120 séries carregadas
```

3. **Se ver M3U** (fallback nível 2):
```
⚠️ [SeriesPage] Supabase vazio, tentando M3U...
✅ [SeriesPage] 80 séries do M3U
```

4. **Se ver TMDB** (fallback nível 3):
```
⚠️ [SeriesPage] Usando TMDB fallback...
✅ [SeriesPage] 20 séries do TMDB
```

5. **Resultado Esperado:**
   - ✅ Lista de séries aparece
   - ✅ Posters carregam
   - ✅ Informações corretas

---

### Passo 5: Testar Click em Item

1. **Clique em qualquer filme ou série**

2. **O que deve acontecer:**
   - ✅ Modal de detalhes abre
   - ✅ Informações completas aparecem
   - ✅ Botão "Assistir" disponível

3. **Para verificar URL de streaming:**

```javascript
// Cole no console:
const movie = document.querySelector('[data-movie-id]');
console.log('URL:', movie?.dataset?.url);
```

---

## 🎯 Checklist Rápido

Marque conforme testa:

### Página de Filmes
- [ ] Filmes carregam do Supabase
- [ ] Ou fallback TMDB funciona
- [ ] Filtro por gênero funciona
- [ ] Click em filme abre detalhes
- [ ] Logs aparecem no console

### Página de Séries
- [ ] Séries carregam do Supabase
- [ ] Ou fallback M3U funciona
- [ ] Ou fallback TMDB funciona
- [ ] Filtro por gênero funciona
- [ ] Click em série abre detalhes
- [ ] Logs aparecem no console

### Geral
- [ ] Sem erros no console
- [ ] Posters carregam
- [ ] Animações funcionam
- [ ] View mode (Grid/List) funciona

---

## 🔍 Verificar Dados do Supabase

### Teste no Console

```javascript
// 1. Verificar conexão
const { checkSupabaseConnection } = await import('./utils/supabaseContent');
const connected = await checkSupabaseConnection();
console.log('Conexão:', connected ? '✅ OK' : '❌ FALHOU');

// 2. Buscar filmes
const { getFilmes } = await import('./utils/supabaseContent');
const filmes = await getFilmes(5);
console.log('Filmes do Supabase:', filmes);
console.table(filmes.map(f => ({ titulo: f.titulo, url: f.url })));

// 3. Buscar séries
const { getSeries } = await import('./utils/supabaseContent');
const series = await getSeries(5);
console.log('Séries do Supabase:', series);
console.table(series.map(s => ({ titulo: s.titulo, url: s.url })));
```

---

## 📊 Resultados Esperados

### ✅ Cenário Ideal (Supabase com Dados)

```
🎬 MoviesPage
├── 150+ filmes do Supabase
├── Filtros funcionando
├── URLs de streaming disponíveis
└── Performance rápida (cache)

📺 SeriesPage
├── 120+ séries do Supabase
├── Filtros funcionando
├── URLs de streaming disponíveis
└── Performance rápida (cache)
```

### ⚠️ Cenário com Fallback

```
🎬 MoviesPage
├── 20 filmes do TMDB
├── Filtros funcionando
├── URLs de trailers (não streaming)
└── Funcional mas limitado

📺 SeriesPage
├── 20 séries do TMDB
├── Filtros funcionando
├── URLs de trailers (não streaming)
└── Funcional mas limitado
```

---

## 🚨 Problemas Comuns

### 1. "Nenhum filme/série encontrado"

**Causa:** Tabelas Supabase vazias  
**Solução:** Verificar se tabelas têm dados

```javascript
// Verificar no console
const { getConteudoStats } = await import('./utils/supabaseContent');
const stats = await getConteudoStats();
console.table(stats);
```

### 2. "Erro ao carregar"

**Causa:** Problema de conexão  
**Solução:** Verificar internet e status do Supabase

```javascript
const { checkSupabaseConnection } = await import('./utils/supabaseContent');
await checkSupabaseConnection();
```

### 3. "Usando TMDB fallback"

**Causa:** Normal se Supabase vazio  
**Solução:** Não é erro, é fallback funcionando!

### 4. Imagens não carregam

**Causa:** URLs inválidas  
**Solução:** Verificar campo `poster` no Supabase

```javascript
const { getFilmes } = await import('./utils/supabaseContent');
const filmes = await getFilmes(1);
console.log('Poster URL:', filmes[0].poster);
```

---

## 💡 Dicas de Teste

### 1. Teste com Internet Lenta
- Ative throttling no DevTools (Network tab)
- Selecione "Slow 3G"
- Veja o loading state funcionando

### 2. Teste Sem Cache
- Hard Reload: Ctrl+Shift+R (ou Cmd+Shift+R no Mac)
- Veja dados sendo carregados do zero

### 3. Teste em Mobile
- Abra DevTools > Toggle Device Toolbar
- Teste em diferentes resoluções
- Veja responsividade

### 4. Monitore Performance
- DevTools > Performance tab
- Record durante navegação
- Veja tempos de carregamento

---

## ✅ Teste Passou?

Se você viu:

✅ Logs corretos no console  
✅ Filmes e séries carregando  
✅ Filtros funcionando  
✅ Sem erros  

**Então a integração está 100% funcional!** 🎉

---

## 📝 Reportar Problemas

Se algo não funcionou, anote:

1. **Qual página:** Filmes ou Séries?
2. **O que aconteceu:** Descreva o problema
3. **Logs do console:** Copie as mensagens
4. **Quando:** Ao carregar? Ao filtrar? Ao clicar?

---

## 🎊 Próximo Passo

Após confirmar que tudo funciona:

1. ✅ Testar integração na HomePage
2. ✅ Testar ChannelsPage
3. ✅ Configurar VideoPlayer para usar URLs

---

**✨ Boa sorte com os testes!**

**Desenvolvido com ❤️ pela equipe RedFlix**
