Scrum Squads – Painel Web (Monorepo)

Plataforma desenvolvida para gestão de squads, registro de impedimentos e acompanhamento de dailys, com foco em usabilidade, performance e integração entre times.
O projeto é composto por dois front-ends (Next.js) e um backend (NestJS), organizados em um monorepo gerenciado pelo TurboRepo.

🚀 Tecnologias Principais

Frontend: Next.js, React

Backend: NestJS, Node.js

Infraestrutura: Docker, AWS (EC2, S3), CI/CD (GitHub Actions)

Ferramentas: TurboRepo, PNPM, TypeScript, ESLint, Prettier

🧱 Estrutura do Monorepo
```
scrum-squads-monorepo/
├─ apps/
│  ├─ admin-dashboard/       # Painel administrativo (Next.js)
│  ├─ painel-alunos/         # Painel de alunos (Next.js)
│  └─ backend-nestjs/        # API principal (NestJS)
├─ packages/                 # Dependências e libs compartilhadas
├─ turbo.json                # Configuração do TurboRepo
└─ package.json              # Scripts e configurações globais
```

💻 Aplicações Front-end (Next.js)
📊 Admin Dashboard

Interface voltada para gestores e instrutores, com recursos de:

Gestão de squads e alunos

Registro de impedimentos

Geração automática de relatórios em PDF

📂 Localização: apps/admin-dashboard

🎓 Painel de Alunos

Interface interativa para visualização de atividades e dailys, com foco em usabilidade e feedback rápido.
📂 Localização: apps/painel-alunos

Scripts disponíveis (em cada app)
```
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start"
}
```

Rodar localmente
```
pnpm dev:admin       # Inicia o Admin Dashboard
pnpm dev:alunos      # Inicia o Painel de Alunos
```

Build e execução em produção
```
pnpm build:admin
pnpm start:admin
```

⚙️ Backend (NestJS)

API modular e escalável, responsável por:

Autenticação via JWT

Integração com MongoDB

Registro de atividades e squads

Comunicação com os front-ends via REST API

📂 Localização: apps/backend-nestjs

Scripts disponíveis
```
"scripts": {
  "start": "node dist/main.js",
  "start:dev": "nest start --watch",
  "build": "nest build"
}
```
Rodar localmente
```
pnpm dev:backend
```
Build e execução em produção
```
pnpm build:backend
pnpm start:backend
```

⚡ Comandos Gerais do Monorepo

📦 Localizados no package.json da raiz:
```
"scripts": {
  "dev": "turbo run dev",
  "build": "turbo run build",
  "lint": "turbo run lint",
  "format": "prettier --write \"**/*.{ts,tsx,md,json}\"",
  "check-types": "turbo run check-types",
  "clean": "rm -rf node_modules && rm -rf apps/*/node_modules && rm -rf packages/*/node_modules && rm -rf .turbo"
}
```


🔧 Rodar todos os apps (frontend + backend)
```
pnpm dev
```

🏗️ Build de todos os apps
```
pnpm build
```

🧹 Limpar dependências e cache
```
pnpm run clean
```



🌍 Autores

👤 William D. Barreto e Vitoria Cezar
