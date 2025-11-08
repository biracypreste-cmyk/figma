# 🔧 Guia de Configuração do Supabase - RedFlix

## ⚠️ Problemas Comuns

### Erro: "Database error querying schema"
**Causa**: As tabelas do banco de dados não foram criadas.

### Erro: "Invalid login credentials"
**Causa**: Não há usuários cadastrados no Supabase Auth.

---

## ✅ Solução Rápida: Modo Demo

**O sistema agora funciona sem Supabase configurado!**

Para usar o **Modo Demo**:

1. Na tela de login, digite qualquer e-mail (ex: `user@redflix.com`)
2. Digite a senha: `demo` ou `123456`
3. Clique em "Entrar"

O sistema entrará automaticamente em **modo demonstração** sem necessidade de banco de dados.

---

## 🗄️ Configuração Completa do Supabase (Opcional)

Se você deseja habilitar funcionalidades completas (autenticação real, persistência de dados), siga os passos:

### Passo 1: Criar Projeto no Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Clique em "New Project"
3. Escolha um nome e senha
4. Aguarde a criação do projeto

### Passo 2: Obter Credenciais

No dashboard do projeto:

1. Vá em **Settings** → **API**
2. Copie:
   - **Project URL** (ex: `https://abc123.supabase.co`)
   - **anon public** key

### Passo 3: Configurar Variáveis de Ambiente

As credenciais já estão configuradas em:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

### Passo 4: Criar Tabelas no Banco

Execute o script SQL no **Supabase Dashboard** → **SQL Editor**:

```sql
-- Copie todo o conteúdo do arquivo:
-- /supabase/migrations/create_tables.sql
```

Ou execute diretamente:

1. Abra `/supabase/migrations/create_tables.sql`
2. Copie todo o conteúdo
3. Cole no SQL Editor do Supabase
4. Clique em "RUN"

Isso criará as tabelas:
- `filmes`
- `series`
- `canais`
- `kv_store_2363f5d6` (criada automaticamente)

### Passo 5: Criar Usuário de Teste

No **Supabase Dashboard** → **Authentication** → **Users**:

1. Clique em "Add user"
2. Preencha:
   - Email: `teste@redflix.com`
   - Password: `senha123`
   - Auto Confirm User: ✅ **SIM**
3. Clique em "Create user"

Agora você pode fazer login com:
- Email: `teste@redflix.com`
- Senha: `senha123`

---

## 🎯 Funcionalidades por Modo

### Modo Demo (Sem Supabase)
✅ Navegação completa
✅ Visualização de filmes e séries (TMDB)
✅ Player de vídeo
✅ Busca
✅ Perfis (salvos no localStorage)
❌ Autenticação persistente
❌ Sincronização entre dispositivos
❌ Histórico compartilhado

### Modo Completo (Com Supabase)
✅ Todas funcionalidades do modo demo
✅ Autenticação real
✅ Dados persistentes no banco
✅ Sincronização entre dispositivos
✅ Histórico compartilhado
✅ Favoritos sincronizados
✅ Backend completo

---

## 🐛 Diagnóstico de Problemas

### Testar Conexão com Supabase

Abra o **Console do Navegador** (F12) e execute:

```javascript
// Testar se as credenciais estão corretas
console.log('Project ID:', 'verifique em /utils/supabase/info.tsx');

// Testar conexão
fetch('https://SEU_PROJECT_ID.supabase.co/rest/v1/', {
  headers: {
    'apikey': 'SUA_ANON_KEY'
  }
}).then(r => console.log('✅ Conexão OK:', r.status))
  .catch(e => console.error('❌ Erro:', e));
```

### Verificar Tabelas Criadas

No SQL Editor do Supabase:

```sql
-- Listar todas as tabelas
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';

-- Deve mostrar: filmes, series, canais, kv_store_2363f5d6
```

### Verificar Políticas RLS

```sql
-- Ver políticas de acesso
SELECT * FROM pg_policies 
WHERE schemaname = 'public';
```

---

## 📝 Notas Importantes

1. **Modo Demo é Automático**: Se o Supabase não estiver configurado ou der erro, o sistema entra automaticamente em modo demo.

2. **Senhas de Demo**: As senhas `demo` e `123456` sempre funcionam, mesmo com Supabase configurado.

3. **Dados Locais**: No modo demo, os dados são salvos no `localStorage` do navegador.

4. **Migração**: Você pode configurar o Supabase depois sem perder dados do modo demo.

---

## 🚀 Próximos Passos

Após configurar o Supabase:

1. **Importar Conteúdo**: Use os componentes de importação para popular o banco
2. **Criar Perfis**: Configure perfis de usuário
3. **Personalizar**: Ajuste categorias e conteúdo

---

## 📞 Suporte

- Documentação Supabase: https://supabase.com/docs
- Dashboard Supabase: https://app.supabase.com
- Status do Sistema: Verifique o console do navegador (F12)

---

**Status Atual**: ✅ **Sistema funcionando em Modo Demo**

Você pode usar a aplicação normalmente sem configurar o Supabase. A configuração é opcional e pode ser feita a qualquer momento.
