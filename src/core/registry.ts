import type { Language, LanguageEntry, Framework, Dep } from './types';

const sharedTsDeps: Dep[] = [
  { id: 'tailwind', name: 'Tailwind CSS', description: 'Utility-first CSS framework', category: 'styling', install: 'npm install tailwindcss @tailwindcss/vite --save-dev' },
  { id: 'prisma', name: 'Prisma', description: 'Next-gen ORM for Node.js & TypeScript', category: 'database', install: 'npm install prisma @prisma/client --save-dev' },
  { id: 'drizzle', name: 'Drizzle ORM', description: 'Lightweight TypeScript ORM', category: 'database', install: 'npm install drizzle-orm @libsql/client --save-dev && npm install drizzle-kit --save-dev' },
  { id: 'zod', name: 'Zod', description: 'TypeScript-first schema validation', category: 'validation', install: 'npm install zod' },
  { id: 'vitest', name: 'Vitest', description: 'Blazing fast unit test framework', category: 'testing', install: 'npm install vitest --save-dev' },
  { id: 'playwright', name: 'Playwright', description: 'Cross-browser end-to-end testing', category: 'testing', install: 'npm install @playwright/test --save-dev' },
  { id: 'storybook', name: 'Storybook', description: 'UI component explorer & testing', category: 'testing', install: 'npx storybook@latest init' },
  { id: 'eslint', name: 'ESLint', description: 'Find & fix JavaScript/TypeScript issues', category: 'linting', install: 'npm install eslint --save-dev' },
  { id: 'prettier', name: 'Prettier', description: 'Opinionated code formatter', category: 'formatting', install: 'npm install prettier --save-dev' },
  { id: 'husky', name: 'Husky', description: 'Git hooks made easy', category: 'git', install: 'npm install husky --save-dev' },
  { id: 'trpc', name: 'tRPC', description: 'End-to-end typesafe APIs', category: 'api', install: 'npm install @trpc/server @trpc/client @trpc/react-query @tanstack/react-query' },
  { id: 'authjs', name: 'Auth.js', description: 'Authentication for the web', category: 'auth', install: 'npm install @auth/core @auth/prisma-adapter' },
];

export const languages: LanguageEntry[] = [
  {
    id: 'typescript',
    name: 'TypeScript',
    icon: '⎈',
    frameworks: [
      {
        id: 'react-vite',
        name: 'React (Vite)',
        description: 'Component-based UI library with Vite bundler',
        create: 'npm create vite@latest {name} -- --template react-ts',
        deps: sharedTsDeps.filter(d => !['trpc', 'authjs'].includes(d.id)),
      },
      {
        id: 'next',
        name: 'Next.js',
        description: 'React framework with SSR, SSG, and App Router',
        create: 'npx create-next-app@latest {name} --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"',
        deps: sharedTsDeps,
      },
      {
        id: 'vue-vite',
        name: 'Vue (Vite)',
        description: 'Progressive framework with Vite bundler',
        create: 'npm create vite@latest {name} -- --template vue-ts',
        deps: sharedTsDeps.filter(d => !['trpc', 'authjs'].includes(d.id)),
      },
      {
        id: 'nuxt',
        name: 'Nuxt',
        description: 'Vue framework with SSR, SSG, and file-based routing',
        create: 'npx nuxi@latest init {name}',
        deps: sharedTsDeps.filter(d => !['trpc', 'authjs'].includes(d.id)),
      },
      {
        id: 'svelte-vite',
        name: 'Svelte (Vite)',
        description: 'Compile-first UI framework with Vite bundler',
        create: 'npm create vite@latest {name} -- --template svelte-ts',
        deps: sharedTsDeps.filter(d => !['trpc', 'authjs'].includes(d.id)),
      },
      {
        id: 'sveltekit',
        name: 'SvelteKit',
        description: 'Svelte framework for SSR, SSG, and API routes',
        create: 'npx sv create {name} --template demo --types ts',
        deps: sharedTsDeps,
      },
      {
        id: 'solid-vite',
        name: 'Solid (Vite)',
        description: 'Reactive UI library with Vite bundler',
        create: 'npm create vite@latest {name} -- --template solid-ts',
        deps: sharedTsDeps.filter(d => !['trpc', 'authjs'].includes(d.id)),
      },
      {
        id: 'astro',
        name: 'Astro',
        description: 'Content-focused web framework with islands architecture',
        create: 'npm create astro@latest {name} -- --template basics --typescript strict',
        deps: sharedTsDeps.filter(d => !['trpc', 'authjs'].includes(d.id)),
      },
      {
        id: 'hono',
        name: 'Hono',
        description: 'Lightweight, ultrafast web framework for edge runtimes',
        create: 'npm create hono@latest {name} -- --template nodejs',
        deps: sharedTsDeps.filter(d => ['prisma', 'drizzle', 'zod', 'vitest', 'eslint', 'prettier'].includes(d.id)),
      },
      {
        id: 'express',
        name: 'Express',
        description: 'Minimal and flexible Node.js web application framework',
        create: null,
        deps: sharedTsDeps.filter(d => ['prisma', 'drizzle', 'zod', 'vitest', 'eslint', 'prettier', 'husky'].includes(d.id)),
      },
      {
        id: 'remix',
        name: 'Remix',
        description: 'Full-stack web framework for React',
        create: 'npx create-remix@latest {name} --template remix-run/remix',
        deps: sharedTsDeps,
      },
    ],
  },
  {
    id: 'python',
    name: 'Python',
    icon: '⎈',
    frameworks: [
      {
        id: 'fastapi',
        name: 'FastAPI',
        description: 'Modern, fast web framework for building APIs with Python',
        create: null,
        deps: [
          { id: 'sqlalchemy', name: 'SQLAlchemy', description: 'SQL toolkit & ORM', category: 'database', install: 'pip install sqlalchemy' },
          { id: 'alembic', name: 'Alembic', description: 'Database migrations for SQLAlchemy', category: 'database', install: 'pip install alembic' },
          { id: 'pydantic', name: 'Pydantic', description: 'Data validation using Python type hints', category: 'validation', install: 'pip install pydantic' },
          { id: 'pytest', name: 'Pytest', description: 'Testing framework', category: 'testing', install: 'pip install pytest pytest-cov httpx' },
          { id: 'celery', name: 'Celery', description: 'Async task queue', category: 'tasks', install: 'pip install celery redis' },
          { id: 'sqlite', name: 'SQLite', description: 'Lightweight embedded database', category: 'database', install: '' },
          { id: 'uvicorn', name: 'Uvicorn', description: 'ASGI server for async Python apps', category: 'server', install: 'pip install uvicorn' },
          { id: 'ruff', name: 'Ruff', description: 'Fast linter & formatter', category: 'linting', install: 'pip install ruff' },
          { id: 'mypy', name: 'Mypy', description: 'Static type checking for Python', category: 'linting', install: 'pip install mypy' },
        ],
      },
      {
        id: 'flask',
        name: 'Flask',
        description: 'Lightweight WSGI web application framework',
        create: null,
        deps: [
          { id: 'sqlalchemy', name: 'SQLAlchemy', description: 'SQL toolkit & ORM', category: 'database', install: 'pip install flask-sqlalchemy' },
          { id: 'alembic', name: 'Alembic', description: 'Database migrations', category: 'database', install: 'pip install alembic' },
          { id: 'pytest', name: 'Pytest', description: 'Testing framework', category: 'testing', install: 'pip install pytest pytest-cov' },
          { id: 'celery', name: 'Celery', description: 'Async task queue', category: 'tasks', install: 'pip install celery redis' },
          { id: 'jinja2', name: 'Jinja2', description: 'Template engine (included with Flask)', category: 'templates', install: '' },
          { id: 'ruff', name: 'Ruff', description: 'Fast linter & formatter', category: 'linting', install: 'pip install ruff' },
        ],
      },
      {
        id: 'django',
        name: 'Django',
        description: 'High-level full-stack web framework',
        create: 'pip install django && django-admin startproject {name}',
        deps: [
          { id: 'djangorestframework', name: 'Django REST Framework', description: 'REST API toolkit for Django', category: 'api', install: 'pip install djangorestframework' },
          { id: 'pytest', name: 'Pytest', description: 'Testing framework', category: 'testing', install: 'pip install pytest pytest-django' },
          { id: 'celery', name: 'Celery', description: 'Async task queue', category: 'tasks', install: 'pip install celery redis' },
          { id: 'ruff', name: 'Ruff', description: 'Fast linter & formatter', category: 'linting', install: 'pip install ruff' },
          { id: 'mypy', name: 'Mypy', description: 'Static type checking', category: 'linting', install: 'pip install mypy' },
        ],
      },
    ],
  },
  {
    id: 'rust',
    name: 'Rust',
    icon: '⎈',
    frameworks: [
      {
        id: 'axum',
        name: 'Axum',
        description: 'Ergonomic web framework built on Tokio, Tower, and Hyper',
        create: null,
        deps: [
          { id: 'tokio', name: 'Tokio', description: 'Async runtime', category: 'async', install: 'cargo add tokio --features full' },
          { id: 'serde', name: 'Serde', description: 'Serialization/deserialization framework', category: 'serialization', install: 'cargo add serde --features derive && cargo add serde_json' },
          { id: 'sqlx', name: 'SQLx', description: 'Async SQL toolkit with compile-time checks', category: 'database', install: 'cargo add sqlx --features runtime-tokio,postgres' },
          { id: 'diesel', name: 'Diesel', description: 'ORM and query builder', category: 'database', install: 'cargo add diesel --features postgres' },
          { id: 'reqwest', name: 'Reqwest', description: 'HTTP client', category: 'http', install: 'cargo add reqwest --features json' },
          { id: 'tracing', name: 'Tracing', description: 'Structured logging and diagnostics', category: 'logging', install: 'cargo add tracing tracing-subscriber' },
          { id: 'clap', name: 'Clap', description: 'CLI argument parser', category: 'cli', install: 'cargo add clap --features derive' },
        ],
      },
      {
        id: 'actix',
        name: 'Actix Web',
        description: 'High-performance actor-based web framework',
        create: null,
        deps: [
          { id: 'tokio', name: 'Tokio', description: 'Async runtime', category: 'async', install: 'cargo add tokio --features full' },
          { id: 'serde', name: 'Serde', description: 'Serialization/deserialization', category: 'serialization', install: 'cargo add serde --features derive && cargo add serde_json' },
          { id: 'sqlx', name: 'SQLx', description: 'Async SQL toolkit', category: 'database', install: 'cargo add sqlx --features runtime-tokio,postgres' },
          { id: 'diesel', name: 'Diesel', description: 'ORM and query builder', category: 'database', install: 'cargo add diesel --features postgres' },
          { id: 'reqwest', name: 'Reqwest', description: 'HTTP client', category: 'http', install: 'cargo add reqwest --features json' },
          { id: 'tracing', name: 'Tracing', description: 'Structured logging', category: 'logging', install: 'cargo add tracing tracing-subscriber' },
        ],
      },
      {
        id: 'rocket',
        name: 'Rocket',
        description: 'Web framework with a focus on ease of use and type safety',
        create: null,
        deps: [
          { id: 'serde', name: 'Serde', description: 'Serialization/deserialization', category: 'serialization', install: 'cargo add serde --features derive && cargo add serde_json' },
          { id: 'sqlx', name: 'SQLx', description: 'Async SQL toolkit', category: 'database', install: 'cargo add sqlx --features runtime-tokio,postgres' },
          { id: 'diesel', name: 'Diesel', description: 'ORM and query builder', category: 'database', install: 'cargo add diesel --features postgres' },
          { id: 'reqwest', name: 'Reqwest', description: 'HTTP client', category: 'http', install: 'cargo add reqwest --features json' },
        ],
      },
      {
        id: 'leptos',
        name: 'Leptos',
        description: 'Full-stack, isomorphic Rust web framework with fine-grained reactivity',
        create: 'cargo leptos new {name}',
        deps: [
          { id: 'serde', name: 'Serde', description: 'Serialization/deserialization', category: 'serialization', install: 'cargo add serde --features derive && cargo add serde_json' },
          { id: 'sqlx', name: 'SQLx', description: 'Async SQL toolkit', category: 'database', install: 'cargo add sqlx --features runtime-tokio,postgres' },
        ],
      },
    ],
  },
  {
    id: 'go',
    name: 'Go',
    icon: '⎈',
    frameworks: [
      {
        id: 'gin',
        name: 'Gin',
        description: 'HTTP web framework with a martini-like API, much better performance',
        create: null,
        deps: [
          { id: 'gorm', name: 'GORM', description: 'ORM library for Go', category: 'database', install: 'go get -u gorm.io/gorm gorm.io/driver/postgres' },
          { id: 'sqlx', name: 'sqlx', description: 'General purpose extensions to database/sql', category: 'database', install: 'go get github.com/jmoiron/sqlx' },
          { id: 'viper', name: 'Viper', description: 'Configuration management', category: 'config', install: 'go get github.com/spf13/viper' },
          { id: 'zap', name: 'Zap', description: 'Blazing fast, structured logger', category: 'logging', install: 'go get go.uber.org/zap' },
          { id: 'cobra', name: 'Cobra', description: 'CLI framework & commander', category: 'cli', install: 'go get github.com/spf13/cobra' },
          { id: 'testify', name: 'Testify', description: 'Testing toolkit with assertions & mocking', category: 'testing', install: 'go get github.com/stretchr/testify' },
        ],
      },
      {
        id: 'echo',
        name: 'Echo',
        description: 'High-performance, minimalist Go web framework',
        create: null,
        deps: [
          { id: 'gorm', name: 'GORM', description: 'ORM library', category: 'database', install: 'go get -u gorm.io/gorm gorm.io/driver/postgres' },
          { id: 'viper', name: 'Viper', description: 'Configuration management', category: 'config', install: 'go get github.com/spf13/viper' },
          { id: 'zap', name: 'Zap', description: 'Structured logger', category: 'logging', install: 'go get go.uber.org/zap' },
          { id: 'cobra', name: 'Cobra', description: 'CLI framework', category: 'cli', install: 'go get github.com/spf13/cobra' },
          { id: 'testify', name: 'Testify', description: 'Testing toolkit', category: 'testing', install: 'go get github.com/stretchr/testify' },
        ],
      },
      {
        id: 'fiber',
        name: 'Fiber',
        description: 'Express-inspired web framework for Go',
        create: null,
        deps: [
          { id: 'gorm', name: 'GORM', description: 'ORM library', category: 'database', install: 'go get -u gorm.io/gorm gorm.io/driver/postgres' },
          { id: 'viper', name: 'Viper', description: 'Configuration management', category: 'config', install: 'go get github.com/spf13/viper' },
          { id: 'zap', name: 'Zap', description: 'Structured logger', category: 'logging', install: 'go get go.uber.org/zap' },
          { id: 'testify', name: 'Testify', description: 'Testing toolkit', category: 'testing', install: 'go get github.com/stretchr/testify' },
        ],
      },
      {
        id: 'chi',
        name: 'Chi',
        description: 'Lightweight, idiomatic Go HTTP router',
        create: null,
        deps: [
          { id: 'gorm', name: 'GORM', description: 'ORM library', category: 'database', install: 'go get -u gorm.io/gorm gorm.io/driver/postgres' },
          { id: 'viper', name: 'Viper', description: 'Configuration management', category: 'config', install: 'go get github.com/spf13/viper' },
          { id: 'zap', name: 'Zap', description: 'Structured logger', category: 'logging', install: 'go get go.uber.org/zap' },
          { id: 'testify', name: 'Testify', description: 'Testing toolkit', category: 'testing', install: 'go get github.com/stretchr/testify' },
        ],
      },
    ],
  },
  {
    id: 'zig',
    name: 'Zig',
    icon: '⎈',
    frameworks: [
      {
        id: 'zap',
        name: 'Zap',
        description: 'Web framework for Zig with a focus on performance and simplicity',
        create: null,
        deps: [
          { id: 'zqlite', name: 'zqlite', description: 'SQLite bindings for Zig', category: 'database', install: '' },
          { id: 'zig-http', name: 'zig-http', description: 'HTTP client/server utilities', category: 'http', install: '' },
        ],
      },
      {
        id: 'httpzig',
        name: 'http.zig',
        description: 'HTTP server library for Zig with a simple API',
        create: null,
        deps: [],
      },
    ],
  },
];

export function getLanguage(id: Language): LanguageEntry | undefined {
  return languages.find(l => l.id === id);
}

export function getFramework(languageId: Language, frameworkId: string): Framework | undefined {
  const lang = getLanguage(languageId);
  return lang?.frameworks.find(f => f.id === frameworkId);
}
