# Curso Mestre de Violao e Guitarra

MVP START de uma plataforma premium para ensino de violao e guitarra, construido com Next.js, TypeScript, Tailwind CSS, Supabase e PWA.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Componentes no estilo Shadcn UI
- Supabase Auth, PostgreSQL e Storage
- PWA com service worker e manifest

## Rodando localmente

```bash
npm install
npm run dev
```

Copie `.env.example` para `.env.local` e preencha as chaves do Supabase quando quiser ativar autenticacao real.

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Sem essas chaves, o app usa um modo local de demonstracao para permitir navegacao e validacao visual.

## Supabase

Execute `supabase/schema.sql` no SQL Editor do Supabase. O schema inclui:

- Perfis e papeis de usuario
- Planos manuais preparados para provedores futuros
- Cursos, modulos, aulas e cifras
- Favoritos
- Configuracoes e feature flags
- Auditoria e exclusao logica
- RLS para alunos, publico e admins

## Admin oculto

A rota admin e `/mestre-admin-2024`. Ela nao aparece no menu publico. Em producao, configure Supabase Auth e marque o perfil do administrador como `role = 'admin'`.

## PWA

O app inclui `manifest.json`, `sw.js`, icone e cache basico das rotas START.
