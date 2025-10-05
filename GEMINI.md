# Guia do Projeto para Gemini

Este documento detalha as convenções, tecnologias e estrutura do projeto `fm-scout-analytics` para garantir a consistência e a qualidade do código desenvolvido com a assistência do Gemini.

## 1. Visão Geral da Tecnologia

- **Framework Principal**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **Estilização**: [Tailwind CSS](https://tailwindcss.com/)
- **Componentes UI**: [shadcn/ui](https://ui.shadcn.com/)
- **Roteamento**: [React Router](https://reactrouter.com/)
- **Gerenciamento de Estado Global**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Gerenciamento de Estado de Servidor**: [TanStack Query](https://tanstack.com/query/latest)
- **Gerenciamento de Formulários**: [React Hook Form](https://react-hook-form.com/) com [Zod](https://zod.dev/) para validação.

## 2. Estrutura de Diretórios

A estrutura de diretórios em `src` é organizada por funcionalidade:

- `src/assets`: Imagens, fontes e outros arquivos estáticos.
- `src/components`: Componentes React reutilizáveis.
  - `src/components/ui`: Componentes base do `shadcn/ui`. Não modificar diretamente, a menos que seja para customização global.
  - `src/components/layout`: Componentes de layout principais (ex: `AppLayout`).
  - `src/components/dashboard`, `src/components/players`, etc.: Componentes específicos de cada funcionalidade.
- `src/hooks`: Hooks customizados (ex: `useUploadPlayerFile.ts`).
- `src/lib`: Funções utilitárias (`utils.ts`) e lógica de comunicação com API (`api.ts`).
- `src/pages`: Componentes que representam as páginas da aplicação, mapeados pelas rotas.
- `src/store`: Lojas globais do Zustand (ex: `usePlayerStore.ts`).
- `src/types`: Definições de tipos TypeScript, organizadas por domínio.

## 3. Convenções de Código

### TypeScript
- **Tipagem Estrita**: Manter a configuração de `tsconfig.json` para garantir a segurança de tipos.
- **Nomenclatura**:
  - Interfaces e Tipos: `PascalCase` (ex: `Player`, `PlayerStore`).
  - Componentes: `PascalCase` (ex: `PlayersTable.tsx`).
  - Funções e Hooks: `camelCase` (ex: `usePlayerStore`, `getFilteredPlayers`).
- **Paths Absolutos**: Utilizar o alias `@/` configurado no `vite.config.ts` para importações, evitando caminhos relativos complexos (ex: `import { Button } from '@/components/ui/button'`).

### React
- **Componentes Funcionais**: Todos os componentes devem ser funcionais, utilizando Hooks.
- **Hooks**: A lógica reutilizável deve ser extraída para hooks customizados e colocada em `src/hooks`.
- **Estado**:
  - Para estado local de componente, usar `useState`.
  - Para estado de servidor (caching, re-fetching), usar `useQuery` e `useMutation` do TanStack Query.
  - Para estado global que precisa ser compartilhado entre componentes não relacionados, usar o store do Zustand (`usePlayerStore`).

### Estilização
- **Tailwind CSS**: Utilizar classes do Tailwind CSS diretamente no JSX.
- **`clsx` e `tailwind-merge`**: Usar a função `cn` de `src/lib/utils.ts` para combinar classes condicionalmente e evitar conflitos de classes do Tailwind.
- **Customização**: As customizações do tema do Tailwind (cores, fontes, etc.) devem ser feitas em `tailwind.config.ts`.