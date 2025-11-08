# 📺 Canais IPTV RedFlix - Guia Rápido

## 🚀 Como Usar

### 1️⃣ Acessar Página de Canais

A página de canais carrega automaticamente o conteúdo da playlist M3U:

```
http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/m3u_plus
```

**Navegação:**
- Rota: `/canais` (se configurada)
- Ou importar o componente: `<ChannelsPage />`

### 2️⃣ Visualizar Canais

**Dois modos disponíveis:**

#### 📋 Lista (Padrão)
- Exibe canais em lista vertical
- Informações completas visíveis
- Ideal para leitura detalhada

#### 🎬 Grid (Netflix Style)
- Exibe canais em grade de logos
- Responsivo: 2, 3, 4 ou 6 colunas
- Ideal para navegação visual
- **👉 Clique no ícone de grid no header para alternar**

### 3️⃣ Buscar e Filtrar

**Busca:**
1. Digite no campo de busca no sidebar
2. Busca por nome do canal
3. Case insensitive (maiúsculas/minúsculas)

**Filtrar por Categoria:**
- **TODO**: Todos os canais
- **LISTA DE FAVORITOS**: Seus favoritos salvos
- **4K**: Apenas canais em 4K
- **ESPORTE**: Canais esportivos
- **FILMES & SÉRIES**: Canais de entretenimento
- **ABERTOS**: Canais de TV aberta
- **INFANTIL**: Canais kids
- **VARIEDADES**: Entretenimento geral
- **CULTURA**: Documentários, educação
- **NOTÍCIAS**: Jornalismo

### 4️⃣ Assistir Canal

**3 formas de abrir o player:**

1. **Clicar no card do canal** (qualquer lugar)
2. **Clicar no botão "Assistir"** (vermelho)
3. **Clicar no logo** (apenas na view de lista)

**O que acontece:**
- Modal abre em fullscreen
- Vídeo inicia automaticamente (autoplay)
- Controles aparecem (play, pause, volume, fullscreen)

**Fechar player:**
- Clicar no **X** no canto superior direito
- Pressionar **ESC** no teclado

### 5️⃣ Favoritar Canais

1. **Clicar no ícone de coração** ❤️
2. Canal é salvo no **localStorage**
3. Acessar favoritos: categoria **"LISTA DE FAVORITOS"**

**Remover favorito:**
- Clicar novamente no coração do canal favoritado

### 6️⃣ Informações dos Canais

Cada canal exibe:
- **Nome**: Nome do canal
- **Logo**: Imagem/logo do canal (244x137px)
- **Categoria**: Tipo de conteúdo
- **Qualidade**: Badge com 4K, HD ou SD
- **Status**: "AO VIVO" indica transmissão ao vivo

## 🎨 Layout Responsivo

### 📱 Mobile (< 768px)
- Grid: **2 colunas**
- Sidebar colapsável
- Touch-friendly

### 📟 Tablet (768px - 1024px)
- Grid: **3 colunas**
- Sidebar visível

### 💻 Desktop (> 1024px)
- Grid: **4-6 colunas**
- Layout completo com sidebar fixa

## ⚡ Atalhos de Teclado

| Tecla | Ação |
|-------|------|
| **ESC** | Fechar player |
| **Space** | Play/Pause (quando player aberto) |
| **F** | Fullscreen (quando player aberto) |
| **M** | Mute/Unmute (quando player aberto) |

## 🔧 Configurações

### Alterar View Padrão

Editar `ChannelsPage.tsx`:

```typescript
// Lista por padrão
const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

// Grid por padrão (recomendado para IPTV)
const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');
```

### Alterar Categoria Inicial

```typescript
// Todos os canais (padrão)
const [activeCategory, setActiveCategory] = useState<string>('TODO');

// Canais esportivos
const [activeCategory, setActiveCategory] = useState<string>('ESPORTE');

// Favoritos
const [activeCategory, setActiveCategory] = useState<string>('LISTA DE FAVORITOS');
```

## 📊 Estatísticas

Ao carregar, o console exibe:

```
📺 Total de canais: 150
🖼️ Com logo: 145
📂 Categorias: 7
⚡ Tempo de carregamento: 2.3s
```

## 🎯 Dicas de Uso

### ✅ Para melhor experiência:

1. **Use Grid View** para navegação rápida por logos
2. **Favorite canais frequentes** para acesso rápido
3. **Use busca** se souber o nome do canal
4. **Filtre por categoria** para explorar conteúdo similar
5. **Teste em fullscreen** para melhor imersão

### ❌ Evite:

1. **Não clique múltiplas vezes** no mesmo canal (aguarde o player abrir)
2. **Não feche o player enquanto está carregando**
3. **Não tente abrir múltiplos players simultaneamente**

## 🐛 Problemas Comuns

### Canais não carregam
→ Aguarde alguns segundos, o sistema usa fallback automático

### Player não reproduz
→ Tente outro canal, algumas URLs podem estar offline

### Logos não aparecem
→ Sistema usa fallback com iniciais do canal

### Busca não funciona
→ Certifique-se de ter digitado corretamente

## 📞 Suporte

**Logs úteis para debug:**
1. Abrir console (F12)
2. Buscar por: `📺 CANAIS`
3. Copiar toda a saída
4. Enviar para análise

**Informações necessárias:**
- Navegador e versão
- Sistema operacional
- Mensagens de erro do console
- Canal específico que não funciona (se aplicável)

## 🎬 Exemplo de Fluxo Completo

```
1. Usuário acessa /canais
   ↓
2. Sistema carrega M3U da URL remota
   ↓
3. Parser converte M3U em objetos Channel
   ↓
4. Interface exibe 150 canais em grid
   ↓
5. Usuário busca "ESPN"
   ↓
6. 5 canais ESPN aparecem
   ↓
7. Usuário clica em "ESPN HD"
   ↓
8. Player modal abre com stream
   ↓
9. Vídeo reproduz automaticamente
   ↓
10. Usuário assiste ao conteúdo
   ↓
11. Usuário fecha o player (ESC)
   ↓
12. Volta para lista de canais
```

## 🎉 Pronto!

Agora você já sabe usar o sistema completo de canais IPTV da RedFlix!

**Aproveite centenas de canais ao vivo com qualidade HD e 4K!**

---

**Versão:** 2.3.1  
**Última atualização:** 08/11/2025
