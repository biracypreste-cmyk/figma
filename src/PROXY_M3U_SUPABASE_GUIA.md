# 🚀 PROXY M3U VIA SUPABASE - GUIA COMPLETO

**Objetivo:** Resolver CORS e ativar M3U definitivamente  
**Método:** Criar proxy no Supabase Edge Function  
**Tempo:** 10 minutos  
**Dificuldade:** Fácil

---

## 🎯 POR QUE USAR PROXY?

### **Problema:**
```
❌ CORS Error ao acessar:
http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/m3u_plus
```

### **Solução:**
```
✅ Criar proxy no Supabase que:
   1. Faz fetch do M3U (backend, sem CORS)
   2. Adiciona headers CORS corretos
   3. Retorna para o frontend
```

### **Fluxo:**
```
Frontend → Supabase Edge Function → api.cdnapp.fun → Supabase → Frontend
          (sem CORS)                (pode ter CORS)    (com CORS)
```

---

## 📝 IMPLEMENTAÇÃO

### **PASSO 1: Modificar Supabase Edge Function**

**Arquivo:** `/supabase/functions/server/index.tsx`

Adicionar esta rota ANTES de `Deno.serve(app.fetch)`:

```typescript
/**
 * Proxy M3U - Resolve CORS
 */
app.get('/make-server-2363f5d6/m3u-proxy', async (c) => {
  console.log('🎬 M3U Proxy: Requisição recebida');
  
  try {
    const M3U_SOURCE = 'http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/m3u_plus';
    
    console.log(`📥 Fetching M3U: ${M3U_SOURCE}`);
    
    // Fetch com timeout de 60 segundos
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 60000);
    
    const response = await fetch(M3U_SOURCE, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; RedFlix/1.0)',
        'Accept': '*/*',
      }
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const m3uText = await response.text();
    const sizeKB = Math.round(m3uText.length / 1024);
    
    console.log(`✅ M3U baixado: ${sizeKB}KB`);
    
    // Retornar com headers CORS corretos
    return new Response(m3uText, {
      status: 200,
      headers: {
        'Content-Type': 'application/x-mpegURL; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Cache-Control': 'public, max-age=300', // Cache de 5 minutos
        'X-Content-Size': `${sizeKB}KB`,
      }
    });
    
  } catch (error) {
    console.error('❌ Erro no M3U Proxy:', error);
    
    return c.json({ 
      error: 'Failed to fetch M3U',
      message: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, 500);
  }
});

// Rota OPTIONS para CORS preflight
app.options('/make-server-2363f5d6/m3u-proxy', (c) => {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    }
  });
});
```

---

### **PASSO 2: Modificar m3uContentLoader.ts**

**Arquivo:** `/utils/m3uContentLoader.ts`

Localizar onde está comentado:
```typescript
const M3U_URL = 'http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/m3u_plus';
```

Substituir por:
```typescript
// Importar info do Supabase
import { projectId } from './supabase/info';

// Usar proxy Supabase ao invés de link direto
const M3U_URL = `https://${projectId}.supabase.co/functions/v1/make-server-2363f5d6/m3u-proxy`;
```

---

### **PASSO 3: Descomentar código M3U**

No mesmo arquivo `/utils/m3uContentLoader.ts`:

**DELETAR este bloco:**
```typescript
// DESABILITADO TEMPORARIAMENTE PARA DEBUG
// Retornar vazio imediatamente - sistema usará TMDB
console.log('⚠️ M3U temporariamente desabilitado - usando TMDB');

if (!m3uCache) {
  m3uCache = {
    filmes: [],
    series: [],
    canais: [],
    timestamp: Date.now(),
  };
}

return m3uCache;
```

**DESCOMENTAR o bloco:**
```typescript
/* REMOVER ESTES SÍMBOLOS -> */  /* ... código ... */  /* <- REMOVER */
```

---

### **PASSO 4: Testar**

1. **Salvar todos os arquivos**

2. **Recarregar a página**

3. **Abrir console (F12)**

4. **Procurar por:**
   ```
   🎬 Carregando conteúdo M3U do servidor...
   🔗 Fetching: https://[projeto].supabase.co/functions/v1/...
   📥 M3U baixado: [X]KB
   ✅ M3U carregado com sucesso!
   ```

5. **Se funcionar:**
   ```
   ✅ HOME carrega do M3U
   ✅ FILMES carrega do M3U
   ✅ SÉRIES carrega do M3U
   ✅ Sem erros CORS
   ```

---

## 🎁 BÔNUS: Cache Inteligente

Adicionar cache no Supabase para M3U não refazer fetch toda hora:

```typescript
// Cache em memória (5 minutos)
let m3uProxyCache: { text: string; timestamp: number } | null = null;
const PROXY_CACHE_DURATION = 5 * 60 * 1000; // 5 minutos

app.get('/make-server-2363f5d6/m3u-proxy', async (c) => {
  console.log('🎬 M3U Proxy: Requisição recebida');
  
  // Verificar cache
  if (m3uProxyCache && Date.now() - m3uProxyCache.timestamp < PROXY_CACHE_DURATION) {
    console.log('📦 Usando cache do proxy');
    return new Response(m3uProxyCache.text, {
      status: 200,
      headers: {
        'Content-Type': 'application/x-mpegURL; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Cache-Control': 'public, max-age=300',
        'X-Cache': 'HIT',
      }
    });
  }
  
  try {
    const M3U_SOURCE = 'http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/m3u_plus';
    
    console.log(`📥 Fetching M3U: ${M3U_SOURCE}`);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 60000);
    
    const response = await fetch(M3U_SOURCE, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; RedFlix/1.0)',
        'Accept': '*/*',
      }
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const m3uText = await response.text();
    const sizeKB = Math.round(m3uText.length / 1024);
    
    console.log(`✅ M3U baixado: ${sizeKB}KB`);
    
    // Atualizar cache
    m3uProxyCache = {
      text: m3uText,
      timestamp: Date.now()
    };
    
    return new Response(m3uText, {
      status: 200,
      headers: {
        'Content-Type': 'application/x-mpegURL; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Cache-Control': 'public, max-age=300',
        'X-Cache': 'MISS',
        'X-Content-Size': `${sizeKB}KB`,
      }
    });
    
  } catch (error) {
    console.error('❌ Erro no M3U Proxy:', error);
    
    // Se temos cache antigo, usar ele
    if (m3uProxyCache) {
      console.log('⚠️ Usando cache antigo após erro');
      return new Response(m3uProxyCache.text, {
        status: 200,
        headers: {
          'Content-Type': 'application/x-mpegURL; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
          'X-Cache': 'STALE',
        }
      });
    }
    
    return c.json({ 
      error: 'Failed to fetch M3U',
      message: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, 500);
  }
});
```

---

## 🔍 VERIFICAÇÃO

### **Teste o proxy diretamente:**

Abra no navegador:
```
https://[seu-projeto].supabase.co/functions/v1/make-server-2363f5d6/m3u-proxy
```

**Deve:**
- ✅ Baixar arquivo .m3u
- ✅ OU mostrar conteúdo M3U no navegador
- ✅ SEM erro CORS
- ✅ Header `Access-Control-Allow-Origin: *`

---

### **Teste no console:**

```javascript
fetch('https://[projeto].supabase.co/functions/v1/make-server-2363f5d6/m3u-proxy')
  .then(r => r.text())
  .then(text => {
    console.log('✅ Proxy funcionando!');
    console.log(`Tamanho: ${(text.length / 1024).toFixed(2)}KB`);
    console.log(`Primeiras linhas:`, text.substring(0, 300));
  })
  .catch(err => {
    console.error('❌ Erro:', err.message);
  });
```

---

## 📊 LOGS ESPERADOS

### **No Console do Navegador:**
```
⚡ Quick Load: Tentando M3U primeiro...
🎬 Carregando conteúdo M3U do servidor...
🔗 Fetching: https://[projeto].supabase.co/functions/v1/make-server-2363f5d6/m3u-proxy
📥 M3U baixado: 1234KB
📊 Processando 500 entradas do M3U...
✅ M3U carregado com sucesso!
   📺 250 filmes
   📺 200 séries
   📡 50 canais
✅ M3U carregado: 250 filmes + 200 séries
✅ Quick Load SUCCESS (M3U): 450 items!
```

### **Nos Logs do Supabase:**
```
🎬 M3U Proxy: Requisição recebida
📥 Fetching M3U: http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/m3u_plus
✅ M3U baixado: 1234KB
```

---

## ⚠️ TROUBLESHOOTING

### **1. Erro 500 no proxy**

**Logs do Supabase mostram:**
```
❌ Erro no M3U Proxy: Failed to fetch
```

**Causa:**  
Link M3U original não existe ou servidor está offline

**Solução:**  
Verificar se o link está correto manualmente

---

### **2. Timeout no proxy**

**Logs do Supabase mostram:**
```
❌ Erro no M3U Proxy: The operation was aborted
```

**Causa:**  
Arquivo M3U muito grande (demora mais de 60s)

**Solução:**  
Aumentar timeout:
```typescript
setTimeout(() => controller.abort(), 120000); // 2 minutos
```

---

### **3. CORS ainda aparece**

**Console mostra:**
```
❌ CORS policy error
```

**Causa:**  
Headers CORS não foram adicionados corretamente

**Solução:**  
Verificar se a rota OPTIONS foi criada

---

## 🎉 RESULTADO FINAL

Após implementar o proxy:

### ✅ **VANTAGENS:**
- Sem erros CORS
- Cache de 5 minutos (performance)
- Controle total sobre o M3U
- Logs centralizados
- Fallback se M3U falhar

### 📊 **PERFORMANCE:**
- **Primeira carga:** ~3-5 segundos
- **Cargas seguintes:** ~100ms (cache)
- **Válido por:** 5 minutos
- **Fallback:** TMDB se falhar

### 🎬 **FONTES DE DADOS:**
- HOME: M3U ✅ (fallback TMDB)
- FILMES: M3U ✅ (fallback TMDB)
- SÉRIES: M3U ✅ (fallback TMDB)
- CANAIS: M3U ✅ (já funcionava)

---

## 📋 CHECKLIST

- [ ] Adicionar rota proxy no `/supabase/functions/server/index.tsx`
- [ ] Adicionar rota OPTIONS para CORS preflight
- [ ] Modificar URL em `/utils/m3uContentLoader.ts`
- [ ] Descomentar código M3U
- [ ] Remover bloco de desabilitação
- [ ] Salvar arquivos
- [ ] Testar proxy diretamente no navegador
- [ ] Testar aplicação completa
- [ ] Verificar logs do console
- [ ] Verificar conteúdo carregando

---

**Status:** 📝 Guia pronto para implementação  
**Tempo:** ~10 minutos  
**Resultado:** M3U funcionando 100% via proxy Supabase
