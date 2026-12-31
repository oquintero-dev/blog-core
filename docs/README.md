# Documentación de la plataforma de blogs

Plataforma de blogs reutilizable: un paquete `@oquintero-dev/blog-core` y un `starter` desde el que se crean los sitios reales (el proyecto principal y el CV). El plan completo, con todos los pasos y responsables, está en [`plan.md`](./plan.md).

## Estructura de esta carpeta

| Ruta | Contenido |
| --- | --- |
| [`plan.md`](./plan.md) | Plan completo: fases, pasos, roles y anexos. Es la fuente de verdad. |
| [`deploy.md`](./deploy.md) | Cómo se publica el demo y cómo crear un blog nuevo desde el starter. |
| `labs/` | (Fase 2) Comparación de los laboratorios en DigitalOcean, Lightsail y EC2. |
| `proyecto.md` / `cv.md` | (Fases 3 y 4) Respuestas de las entrevistas de cada sitio. |

## Arquitectura en una línea

Todo sale del starter: el repo `blog-core` contiene el core y el starter; cada sitio real es un repo propio que consume `@oquintero-dev/blog-core` desde GitHub Packages y se despliega en el mismo VPS detrás de Caddy.

| Repo | Contenido | Fase |
| --- | --- | --- |
| `blog-core` | Monorepo pnpm: `packages/blog-core` + `apps/starter` + `infra/` | 1 |
| Proyecto principal | Blog creado desde el starter: contenido, configuración y lo exclusivo del proyecto | 3 |
| `cv` | Sitio personal desde el starter: CV con JSON Resume, PDF, contacto y blog | 4 |

## Stack

- **Framework:** Astro + TypeScript estricto, islas de React solo donde haga falta.
- **Contenido:** Markdown/MDX con content collections y Zod; i18n español/inglés desde el core.
- **Datos:** PostgreSQL 17 + Drizzle ORM detrás de puertos (arquitectura hexagonal).
- **Hosting:** Cloudflare Workers para lo estático; VPS en VPSDime con Docker Compose + Caddy para lo dinámico.
- **CI/CD:** GitHub Actions + GitHub Container Registry. Changesets para versionar el core; Renovate en los consumidores.
- **Backups:** `pg_dump` diario a Cloudflare R2.

## Fases

| Fase | Horas | Hito al cerrar |
| --- | --- | --- |
| 0 · Preparación | 3–4 h | Entorno listo y repo con reglas para agentes (`AGENTS.md`) |
| 1 · Core + starter | 20–25 h | Demo bilingüe en `*.workers.dev` y core `0.1.0` publicado |
| 2 · VPS + feature | 30–40 h | Starter en el VPS con comentarios, backups probados y 3 labs documentados |
| 3 · Proyecto principal | 20–25 h | Proyecto en línea y primera actualización del core por Renovate |
| 4 · CV | 12–16 h | CV en línea con PDF, contacto y los posts de bitácora mudados |
| 5 · Opcional | 4–10 h/módulo | Un post por módulo |

## Reglas de avance

1. No se avanza de fase sin publicar al menos un post (o una página) en la fase anterior.
2. Cada fase termina con su checklist "Listo cuando" completo.
3. El agente nunca recibe contraseñas ni llaves privadas; los secretos van en GitHub Secrets, en el VPS o en `.env` fuera de git.
4. Los cambios al core se hacen en `blog-core` y se prueban en el starter antes de usarse en otro repo.

Las reglas para agentes de IA están en [`AGENTS.md`](../AGENTS.md).
