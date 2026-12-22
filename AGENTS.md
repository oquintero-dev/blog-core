# Reglas del proyecto (para agentes de IA)

## Contexto
- Plataforma de blogs reutilizable: blog-core (paquete) + starter (demo). Cada sitio real es un repo propio creado desde el starter.
- Plan completo: `docs/plan.md`. Resumen: `docs/README.md`.
- Dueño: backend dev con ~10 años en Java/Spring Boot y arquitectura hexagonal; nuevo en Astro, TypeScript avanzado, Drizzle, pnpm workspaces y administración de VPS. Explica cada concepto nuevo con analogías a Java/Spring antes de usarlo.

## Stack
- Astro + TypeScript estricto, islas de React solo cuando haga falta.
- Content collections con Zod; i18n español/inglés desde el core. PostgreSQL 17 + Drizzle detrás de puertos.
- pnpm, Vitest, ESLint, Prettier. Changesets para versionar blog-core.

## Forma de trabajo
- Antes de cada paso: di qué vas a hacer y por qué. Después: cómo probarlo.
- Cambios pequeños, un commit (o PR) por paso del plan; el dueño los crea. Conventional Commits en inglés.
- Código, nombres y commits en inglés; README y docs/ en español.
- No avances a la siguiente fase sin que el dueño lo pida.
- Este archivo es la fuente única de reglas para cualquier agente. `CLAUDE.md` solo lo importa; no dupliques reglas ahí.

## Git (obligatorio)
- Nunca ejecutes `git commit`, `git push`, `git merge`, `git rebase` ni crees PRs. El dueño ejecuta todo eso para validar y supervisar los cambios.
- Sí puedes usar `git status` y `git diff` (y otros comandos de solo lectura) para revisar el estado.
- Al terminar cada paso, entrega:
  1. La lista de archivos que cambiaron y por qué.
  2. Los comandos `git add` que debe ejecutar el dueño, agrupados si conviene hacer más de un commit.
  3. El título del commit en Conventional Commits (inglés, máximo 72 caracteres).
  4. La descripción del commit (inglés): qué cambió y por qué, en viñetas.
- Espera a que el dueño confirme que hizo el commit antes de seguir con el siguiente paso.

## Límites
- Nunca pidas ni escribas contraseñas, tokens o llaves privadas. Usa variables de entorno y GitHub Secrets que configura el dueño.
- No instales software en la máquina del dueño sin preguntarle primero.
- No crees cuentas ni recursos con costo; pídele al dueño que lo haga.
- Nada específico de un sitio entra a blog-core. Si dudas, pregunta.
- No subas dependencias `link:` a git.
- Ningún servicio expone Postgres a internet.
- Los archivos Compose y los `Dockerfile` siguen el estándar (Compose spec / OCI), sin nada específico de Docker ni de Podman: el dueño usa Podman en local por ahora y el VPS usa Docker Engine.
