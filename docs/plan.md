# Plan blog platform: core, starter, proyecto principal y CV

Dec 12, 2026 · @Octavio Quintero

## Cómo usar este plan

El plan construye una plataforma de blogs reutilizable en 6 fases: un repo con `blog-core` + `starter`, luego el proyecto principal y después el CV, ambos creados desde el starter. Cada paso dice quién lo hace.

**Roles**

- **Tú:** decisiones, cuentas, pagos, credenciales, accesos SSH, aprobar PRs, escribir contenido y revisar que todo funcione.
- **Agente (Claude Code en tu máquina):** scaffolding, código, configuración, scripts, workflows de CI/CD, documentación y explicarte cada pieza nueva antes de seguir.

**Reglas de avance**

1. No se avanza de fase sin publicar al menos un post (o una página) en la fase anterior.
2. Cada fase termina con su checklist de "Listo cuando" completo.
3. El agente nunca recibe contraseñas ni llaves privadas en el chat: tú las cargas en GitHub Secrets, en el VPS o en archivos `.env` que no se suben a git.
4. Cambios al core se hacen en el repo 1 y se prueban en el starter antes de usarse en otro repo.
5. Al cerrar cada fase, el agente escribe un resumen en `docs/` con lo que se hizo y lo que aprendiste.

**Convenciones**

- Código, commits y nombres en inglés. Documentación (`README`, `docs/`) en español.
- Commits con Conventional Commits (`feat:`, `fix:`, `chore:`).
- Sin dominio propio por ahora: subdominios gratuitos del hosting y un subdominio dinámico para el VPS. Comprar dominio queda como paso opcional.
- Gestor de paquetes: pnpm. Contenedores: Docker.
- Los posts de "construyendo esta plataforma" van en el starter hasta que exista el CV; en la Fase 4 se mudan al CV.

## Arquitectura y stack

Todo sale del starter: el repo 1 contiene el core y el starter, y cada sitio real es un repo propio que consume `@oquintero-dev/blog-core` publicado en GitHub Packages.

**Repos**

| Repo | Contenido | Se crea en |
| --- | --- | --- |
| `blog-core` | Monorepo pnpm: `packages/blog-core` (paquete npm) + `apps/starter` (blog demo y sitio de pruebas) + `infra/` (Compose, Caddy, scripts) | Fase 1 |
| Proyecto principal | Blog creado desde el starter; solo contenido, configuración y lo exclusivo del proyecto | Fase 3 |
| `cv` | Sitio personal desde el starter: CV con JSON Resume, PDF, contacto y sección de blog | Fase 4 |

**Stack**

| Capa | Elección |
| --- | --- |
| Framework | Astro + TypeScript, islas de React solo donde haga falta |
| Contenido | Markdown/MDX con content collections y esquema Zod; i18n español/inglés desde el core |
| Datos | PostgreSQL 17 + Drizzle ORM, detrás de puertos (hexagonal) |
| Hosting estático | Cloudflare Workers, solo archivos estáticos (subdominio `*.workers.dev`) |
| Servidor | VPS en VPSDime con Docker Compose + Caddy |
| Práctica cloud | DigitalOcean, AWS Lightsail y AWS EC2 (despliegues básicos del starter) |
| CI/CD | GitHub Actions + GitHub Container Registry |
| Versionado del core | Changesets, versiones `0.x` hasta estabilizar |
| Actualizaciones | Renovate en cada repo consumidor |
| Backups | `pg_dump` diario a Cloudflare R2 |

**Qué va en el core**

- **Core:** layouts de blog, listado y página de post, tags, paginación, esquema de posts, SEO, RSS, sitemap, Open Graph, tema configurable, i18n, analytics configurable, comentarios y contador de vistas (puerto + adapter).
- **No va en el core:** todo lo que solo tiene sentido en un sitio (CV, JSON Resume, formularios propios). Si algo funciona en un proyecto pero no en el starter, se queda en ese proyecto.

*Diagram: Todos los sitios salen del starter y se despliegan al mismo VPS (arquitectura final · 3 repos, 1 VPS)*

El core se publica una vez y cada sitio lo consume; un push a `main` en cualquier repo construye la imagen y la despliega detrás de Caddy, con una base por sitio respaldada en R2.

## Calendario estimado

Con menos de 5 horas por semana, las fases 0 a 4 toman unos 6 meses: el demo sale a finales de enero de 2027 y el proyecto principal a mediados de mayo. Las fechas son una guía; la regla de publicar antes de avanzar pesa más que el calendario.

*Chart: Las fases 0 a 4 toman unos seis meses a menos de 5 horas por semana (calendario estimado · fases 0 a 4)*

| Fase | Horas estimadas | Hito al cerrar |
| --- | --- | --- |
| 0 · Preparación | 3–4 h | Entorno listo y repo con `CLAUDE.md` |
| 1 · Core + starter | 20–25 h | Demo bilingüe en `*.workers.dev` y core `0.1.0` publicado |
| 2 · VPS + feature | 30–40 h | Starter en el VPS con comentarios, backups probados y 3 labs documentados |
| 3 · Proyecto principal | 20–25 h | Proyecto en línea y primera actualización del core por Renovate |
| 4 · CV | 12–16 h | CV en línea con PDF, contacto y los posts de bitácora mudados |
| 5 · Opcional | 4–10 h por módulo | Un post por módulo |

La Fase 1 incluye las fiestas de diciembre, por eso dura 6 semanas. La Fase 2 es la más larga porque junta la feature, los tres labs y el servidor principal.

## Fase 0: Preparación

Objetivo: tener cuentas, herramientas y el repo vacío listos para que el agente empiece a construir. Se hace en una tarde.

**Tú**

- [ ] Instalar Node.js LTS, pnpm (`corepack enable`), Git, Docker Desktop y VS Code (o tu IDE).
- [ ] Instalar Claude Code y abrirlo en una carpeta de trabajo, por ejemplo `~/dev/blog-platform`.
- [ ] Crear cuenta de Cloudflare (Workers y R2 se usan después).
- [ ] Crear el repo vacío `blog-core` en GitHub y clonarlo.
- [ ] Generar un par de llaves SSH dedicado para servidores (`ssh-keygen -t ed25519 -C "vps"`), si no tienes uno.
- [ ] Decidir el scope del paquete npm: `@oquintero-dev`.

**Agente**

- [ ] Verificar versiones instaladas y reportar lo que falte.
- [ ] Crear `CLAUDE.md` en el repo con las reglas del proyecto (ver Anexos).
- [ ] Crear `docs/README.md` con este plan resumido.
- [ ] Configurar `.gitignore`, `.editorconfig`, `.nvmrc` y la plantilla de Conventional Commits.

**Listo cuando**

- [ ] `node -v`, `pnpm -v` y `docker -v` responden.
- [ ] El repo `blog-core` tiene su primer commit con `CLAUDE.md` y `docs/`.

## Fase 1: Core + starter estático y publicar el demo

Objetivo: el starter publicado en `*.workers.dev` con su primer post, consumiendo `blog-core` dentro del monorepo, y el pipeline de publicación del paquete listo. Sin base de datos.

**Lo que aprendes:** Astro, content collections, islas, monorepos con pnpm workspaces, diseño de un paquete reutilizable y Changesets.

**Paso 1.1: Monorepo**

- [ ] **Agente:** crear `pnpm-workspace.yaml`, `packages/blog-core`, `apps/starter`, TypeScript estricto, ESLint y Prettier compartidos.
- [ ] **Agente:** explicarte cómo el starter consume el core con `workspace:*` y por qué no hace falta publicar mientras trabajas aquí.
- [ ] **Tú:** correr `pnpm install` y `pnpm dev`, y confirmar que abre el starter.

**Paso 1.2: Core mínimo**

- [ ] **Agente:** esquema de posts con Zod (`title`, `description`, `pubDate`, `updatedDate`, `tags`, `draft`, `cover`).
- [ ] **Agente:** layouts `BaseLayout` y `PostLayout`, componentes de header, footer, tarjeta de post y paginación.
- [ ] **Agente:** páginas generadas desde el core: inicio, listado, post, tags, 404, con rutas por idioma (/es, /en), selector de idioma y enlace entre traducciones de un mismo post.
- [ ] **Agente:** SEO (meta, Open Graph, canonical, hreflang), RSS y sitemap por idioma.
- [ ] **Agente:** `defineBlogConfig()` tipado con nombre, autor, idiomas soportados e idioma por defecto, textos de interfaz traducibles, colores, logo, redes, navegación y proveedor de analytics (ninguno, Cloudflare, Umami o Google).
- [ ] **Tú:** revisar qué opciones de configuración tienen sentido y cuáles sobran.

**Paso 1.3: Starter como blog demo completo**

- [ ] **Agente:** `site.config.ts` del starter usando todas las opciones, 4–5 posts de ejemplo con imágenes, código y tags, al menos dos traducidos al inglés.
- [ ] **Agente:** una isla de React de ejemplo (botón de compartir o modo oscuro) para probar el modelo de islas.
- [ ] **Tú:** escribir el primer post real del demo, aunque sea corto (por ejemplo, por qué armaste esta plataforma).

**Paso 1.4: Calidad mínima**

- [ ] **Agente:** `astro check`, lint y build en GitHub Actions en cada PR.
- [ ] **Agente:** pruebas unitarias con Vitest para las utilidades del core (slugs, fechas, paginación).

**Paso 1.5: Publicación del paquete**

- [ ] **Agente:** configurar Changesets y un workflow que publique `@oquintero-dev/blog-core` en GitHub Packages al hacer merge a `main`.
- [ ] **Tú:** revisar los permisos del workflow (`packages: write`) y aprobar el primer release `0.1.0`.

**Paso 1.6: Deploy del demo**

- [ ] **Tú:** conectar el repo a Cloudflare Workers (directorio `apps/starter`, comandos de build y deploy que te indique el agente) y activar Cloudflare Web Analytics, que es gratis y no usa cookies.
- [ ] **Agente:** documentar en `docs/deploy.md` cómo funciona el deploy y cómo crear un blog nuevo desde el starter.

**Paso 1.7: Diseño base del core**

Diseño minimalista que heredan todos los sitios. CSS propio con variables, sin Tailwind, para no imponer esa herramienta a cada sitio.

- [ ] **Agente:** variables de diseño, barra de navegación con menú móvil y pie de página.
- [ ] **Agente:** portada, tarjetas de post, página de post y paginación.
- [ ] **Tú:** revisar el diseño en computadora y celular, en claro y oscuro, y aprobar el release `0.2.0`.

**Listo cuando**

- [ ] El demo está en línea en `*.workers.dev` con tu primer post.
- [ ] `@oquintero-dev/blog-core@0.1.0` aparece en GitHub Packages.
- [ ] El CI corre en cada PR.

## Fase 2: VPS y primera feature dinámica

Objetivo: el starter corre completo en tu VPS de VPSDime con Postgres, comentarios y contador de vistas, deploy automático desde GitHub y backups probados. Antes, practicas el mismo despliegue en DigitalOcean, Lightsail y EC2.

**Lo que aprendes:** administración de Linux, Docker Compose, redes internas, TLS automático, Postgres en producción, CI/CD completo, backups y restauración, y una comparación práctica de tres proveedores cloud.

**Paso 2.1: Feature dinámica en local**

- [ ] **Agente:** definir en el core los puertos `CommentsRepository` y `ViewsCounter`, con un adapter en memoria para pruebas.
- [ ] **Agente:** adapter de Postgres con Drizzle, esquema y migraciones con `drizzle-kit`.
- [ ] **Agente:** endpoints `/api/comments` y `/api/views` con `prerender = false`, adapter de Node para Astro y validación con Zod.
- [ ] **Agente:** islas de React para comentarios y vistas (`client:visible`), con protección básica anti-spam (honeypot y límite por IP).
- [ ] **Agente:** `infra/docker-compose.yml` local con Postgres y la app, y explicarte cada servicio.
- [ ] **Tú:** probar comentar en local y revisar las tablas con DBeaver o `psql`.

**Paso 2.2: Imagen y pipeline**

- [ ] **Agente:** `Dockerfile` multi-stage del starter y workflow que construye y publica la imagen en GitHub Container Registry.
- [ ] **Agente:** workflow de deploy por SSH (`docker compose pull && docker compose up -d`) que corre las migraciones antes de levantar.
- [ ] **Tú:** cargar en GitHub Secrets la IP del servidor, el usuario y la llave SSH de deploy.

**Paso 2.3: Laboratorios cloud (práctica, se destruyen al terminar)**

El mismo ejercicio en los tres: crear instancia, endurecerla, instalar Docker, desplegar el starter con el mismo Compose, verificarlo y destruirla.

| Lab | Qué conoces | Nota |
| --- | --- | --- |
| DigitalOcean Droplet | Panel simple, llaves SSH, firewall de nube, snapshots | Destruir al terminar para no pagar horas extra |
| AWS Lightsail | La versión simple de AWS: instancia, IP estática, firewall, snapshots | Revisar la capa gratuita vigente antes de crear |
| AWS EC2 | VPC, security groups, key pairs, Elastic IP, IAM básico | Crear una alerta de AWS Budgets antes de empezar |

- [ ] **Tú:** crear las cuentas, agregar método de pago y configurar alertas de gasto.
- [ ] **Tú:** crear cada instancia desde la consola (es parte del aprendizaje) y darle al agente la IP.
- [ ] **Agente:** guiarte paso a paso y escribir un script `infra/bootstrap.sh` reutilizable que endurezca el servidor e instale Docker.
- [ ] **Agente:** documentar en `docs/labs/` las diferencias entre los tres: precio, facilidad, red, firewall y lo que te sorprendió.
- [ ] **Tú:** destruir cada instancia y confirmar en el panel de facturación que no queda nada corriendo.

**Paso 2.4: Servidor principal en VPSDime**

- [ ] **Tú:** contratar el VPS, entrar por SSH y darle la IP al agente.
- [ ] **Agente:** correr `bootstrap.sh`: usuario sin root, SSH solo con llave, ufw (22, 80, 443), fail2ban, actualizaciones automáticas.
- [ ] **Tú:** crear un subdominio gratuito en DuckDNS que apunte a la IP del VPS (sin dominio propio, Caddy lo necesita para sacar el certificado).
- [ ] **Agente:** Compose de producción: Caddy (único servicio expuesto), app y Postgres en red interna, límites de memoria y un usuario de Postgres por sitio.
- [ ] **Tú:** hacer el primer deploy desde GitHub Actions y verificar HTTPS en el navegador.

**Paso 2.5: Backups y monitoreo**

- [ ] **Tú:** crear un bucket en Cloudflare R2 y un token con permisos solo para ese bucket.
- [ ] **Agente:** cron diario de `pg_dump` comprimido a R2 con retención de 14 días.
- [ ] **Agente + tú:** ensayar una restauración completa en una base nueva y documentar los comandos.
- [ ] **Tú:** configurar Uptime Kuma o UptimeRobot para que te avise si el sitio cae.

* [ ] **Agente:** instalar Umami en el VPS usando el mismo Postgres (sin costo extra), cambiar el proveedor de analytics del starter y explicarte la diferencia con Cloudflare Web Analytics.

**Listo cuando**

- [ ] El starter funciona en el VPS con HTTPS, comentarios y vistas.
- [ ] Un push a `main` despliega solo.
- [ ] Restauraste un backup al menos una vez.
- [ ] Los tres labs están documentados y sus instancias destruidas.
- [ ] Publicaste un post sobre lo aprendido en esta fase.

## Fase 3: Proyecto principal desde el starter

Objetivo: tu blog principal en su propio repo, creado desde el starter, consumiendo el core publicado y desplegado en el mismo VPS. Esta fase empieza con una entrevista: el agente no escribe código hasta tener definido el proyecto.

**Lo que aprendes:** consumir tu propio paquete como lo haría un tercero, versionado semántico en la práctica, flujo entre repos y operar dos sitios en un servidor.

**Paso 3.1: Entrevista del proyecto (el agente pregunta, tú respondes)**

El agente debe hacerte estas preguntas antes de crear el repo y guardar las respuestas en `docs/proyecto.md`:

1. **Tema y propósito:** ¿de qué trata el blog y qué quieres lograr con él (audiencia, marca personal, monetizar, comunidad)?
2. **Audiencia:** ¿quién lo va a leer, desde qué país o región, y en qué idiomas lo publicarás (el core soporta español e inglés)? ¿Traducirás todos los posts o solo algunos?
3. **Nombre e identidad:** nombre del blog, tono de voz, colores, tipografía, logo o referencias visuales.
4. **Tipos de contenido:** ¿solo posts o también series, guías, reseñas, análisis con datos o galerías? ¿Qué campos extra necesita cada tipo?
5. **Organización:** categorías, tags, series y cómo navega el lector entre ellos.
6. **Funciones dinámicas:** comentarios, vistas, likes, newsletter, búsqueda, formularios. ¿Cuáles son para el lanzamiento y cuáles después?
7. **Contenido inicial:** ¿cuántos posts tendrás listos al lanzar y con qué frecuencia piensas publicar?
8. **Integraciones:** analytics, redes sociales, APIs externas o datos que quieras mostrar.
9. **Monetización:** anuncios, afiliados, patrocinios o nada por ahora.
10. **Legal y privacidad:** aviso de privacidad, cookies, moderación de comentarios.
11. **Qué queda fuera:** lo que explícitamente no entra en la primera versión.

- [ ] **Agente:** con las respuestas, proponer qué va al core (porque cualquier blog lo usaría) y qué se queda en el proyecto.
- [ ] **Tú:** aprobar esa división antes de seguir.

**Paso 3.2: Cambios al core primero**

- [ ] **Agente:** implementar en el repo 1 lo que la entrevista mostró que falta en el core, probarlo en el starter y publicar una versión `0.x` nueva con Changesets.
- [ ] **Tú:** revisar y aprobar el PR del core.

**Paso 3.3: Crear el repo del proyecto**

- [ ] **Tú:** crear el repo vacío en GitHub.
- [ ] **Agente:** copiar el starter, quitar el contenido de ejemplo, configurar `.npmrc` para GitHub Packages y fijar la versión del core.
- [ ] **Agente:** aplicar la identidad visual, la configuración y las features exclusivas del proyecto.
- [ ] **Agente:** agregar un check de CI que falle si encuentra dependencias `link:` y configurar Renovate.
- [ ] **Tú:** escribir el contenido inicial definido en la entrevista.

**Paso 3.4: Deploy**

- [ ] **Tú:** crear un segundo subdominio en DuckDNS (o comprar dominio si ya lo quieres).
- [ ] **Agente:** agregar el sitio al Compose del VPS con su propia base de datos y usuario, y su bloque en el Caddyfile.
- [ ] **Agente:** pipeline de deploy del repo nuevo y respaldo de su base en el mismo cron.

**Paso 3.5: Primer ciclo de actualización**

- [ ] **Agente:** hacer una mejora pequeña en el core, publicarla y dejar que Renovate abra el PR en el proyecto.
- [ ] **Tú:** hacer merge y confirmar que el deploy toma la versión nueva.

**Listo cuando**

- [ ] El proyecto está en línea con su contenido inicial.
- [ ] Una actualización del core llegó por PR de Renovate y se desplegó.
- [ ] Los dos sitios corren en el VPS con bases separadas y backups.

## Fase 4: CV desde el starter

Objetivo: tu sitio personal con CV, proyectos y blog, creado desde el starter. El sitio mismo demuestra lo que construiste en las fases anteriores.

**Lo que aprendes:** extender el starter con páginas propias sin tocar el core, generar un PDF desde datos estructurados y un formulario con envío de correo.

**Paso 4.1: Entrevista corta**

El agente pregunta y guarda las respuestas en `docs/cv.md`:

1. ¿Para qué lo usarás: buscar trabajo, freelance, marca personal?
2. ¿Idioma o idiomas del sitio y del PDF?
3. ¿Qué proyectos quieres mostrar y con qué detalle?
4. ¿Qué datos de contacto quieres públicos?
5. ¿La sección de blog es técnica, personal o ambas?

**Paso 4.2: Datos y páginas**

- [ ] **Tú:** llenar `resume.json` con el formato JSON Resume (experiencia, educación, skills, proyectos).
- [ ] **Agente:** crear el repo desde el starter y agregar páginas de inicio, experiencia y proyectos que leen `resume.json`.
- [ ] **Agente:** colección `projects` propia del sitio (no del core) con capturas, stack y enlaces.
- [ ] **Agente:** la sección `/blog` usando el core.

**Paso 4.3: Features propias**

- [ ] **Agente:** generación del PDF del CV en el build desde el mismo `resume.json`.
- [ ] **Agente:** formulario de contacto que guarda en Postgres y te avisa por correo.
- [ ] **Tú:** crear la cuenta del servicio de correo transaccional que elijan y cargar la llave en el servidor.
- [ ] **Agente:** página "Cómo está hecho este sitio" con la arquitectura de la plataforma.

**Paso 4.4: Deploy**

- [ ] **Agente:** agregarlo al VPS con su base, su bloque de Caddy, su pipeline y su backup.
- [ ] **Tú:** decidir si es momento de comprar un dominio propio; para un CV ayuda bastante.

**Listo cuando**

- [ ] El CV está en línea, el PDF se descarga y el formulario te llega por correo.
- [ ] Tienes al menos un post en la sección de blog.

## Fase 5: Opcional para ampliar experiencia

Cada módulo es independiente y se puede hacer en cualquier orden cuando las fases 1 a 4 estén estables.

| Módulo | Qué haces | Qué aprendes | Quién hace qué |
| --- | --- | --- | --- |
| Coolify o Dokploy | Migrar un sitio del Compose manual a una plataforma self-hosted | Qué te resuelve un PaaS y qué te esconde | Tú instalas; el agente migra y compara |
| Kubernetes ligero (k3s) | Instalar k3s en un lab o en un VPS de prueba y desplegar el starter con Deployments, Services, Ingress y un StatefulSet de Postgres | Conceptos de Kubernetes sin el costo de un cluster administrado | Tú creas el servidor; el agente escribe los manifiestos y te explica cada recurso |
| Amplify Gen 3 | Desplegar el starter en el plan gratuito con su Postgres | La alternativa administrada de AWS y sus límites | Tú creas la cuenta; el agente escribe el adapter |
| Neon | Apuntar el starter a Neon en lugar del Postgres del VPS | Postgres serverless, branching y que el puerto funciona | El agente cambia la config; tú comparas |
| Infraestructura como código | Recrear un lab de EC2 o Lightsail con Terraform | Infra reproducible y destruible con un comando | El agente escribe; tú aplicas y destruyes |
| Observabilidad | Logs centralizados y métricas con Grafana, Loki y Prometheus | Diagnosticar problemas con datos | El agente arma el stack; tú lees los dashboards |
| Rendimiento | Lighthouse en CI, imágenes optimizadas, caché en Caddy | Medir y mejorar Core Web Vitals | El agente implementa; tú validas |
| Separar la base | Mover Postgres a otro servidor o servicio administrado | Que cambiar `DATABASE_URL` basta | El agente migra; tú verificas datos |

- [ ] **Tú:** por cada módulo terminado, escribir un post en el blog que más le corresponda.

## Anexos

**A. `CLAUDE.md` base para cada repo**

El agente lo crea en la Fase 0 y lo copia, adaptado, a cada repo nuevo.

```markdown
# Reglas del proyecto

## Contexto
- Plataforma de blogs reutilizable: blog-core (paquete) + starter (demo). Cada sitio real es un repo propio creado desde el starter.
- Dueño: backend dev con experiencia en Java/Spring y arquitectura hexagonal; nuevo en Astro, Drizzle y administración de VPS. Explica cada concepto nuevo con analogías a Java/Spring antes de usarlo.

## Stack
- Astro + TypeScript estricto, islas de React solo cuando haga falta.
- Content collections con Zod; i18n español/inglés desde el core. PostgreSQL 17 + Drizzle detrás de puertos.
- pnpm, Vitest, ESLint, Prettier. Changesets para versionar blog-core.

## Forma de trabajo
- Antes de cada paso: di qué vas a hacer y por qué. Después: cómo probarlo.
- Cambios pequeños, un PR por paso del plan, Conventional Commits en inglés.
- Código y commits en inglés; README y docs/ en español.

## Límites
- Nunca pidas ni escribas contraseñas, tokens o llaves privadas. Usa variables de entorno y GitHub Secrets que configura el dueño.
- No crees cuentas ni recursos con costo; pídele al dueño que lo haga.
- Nada específico de un sitio entra a blog-core. Si dudas, pregunta.
- No subas dependencias `link:` a git.
- Ningún servicio expone Postgres a internet.
```

**B. Prompts para arrancar cada fase en Claude Code**

- **Fase 0:** "Lee docs/README.md y CLAUDE.md. Verifica mi entorno y ayúdame a completar la Fase 0."
- **Fase 1:** "Empecemos la Fase 1 del plan. Ve paso por paso, explícame cada pieza nueva y espera mi confirmación al final de cada paso."
- **Fase 2:** "Empecemos la Fase 2. Primero la feature dinámica en local; los labs y el VPS después. Recuérdame qué debo crear yo en cada proveedor."
- **Fase 3:** "Empecemos la Fase 3. Hazme la entrevista del proyecto pregunta por pregunta antes de escribir código."
- **Fase 4:** "Empecemos la Fase 4. Hazme la entrevista corta del CV y luego ayúdame a llenar resume.json."

**C. Checklist de seguridad del VPS (en cada servidor, labs incluidos)**

- [ ] Usuario sin root con sudo; login de root deshabilitado.
- [ ] SSH solo con llave; contraseña deshabilitada.
- [ ] Firewall con solo 22, 80 y 443 abiertos.
- [ ] fail2ban activo y actualizaciones automáticas de seguridad.
- [ ] Postgres sin puerto publicado; un usuario por base.
- [ ] Secretos en `.env` con permisos 600, fuera de git.
- [ ] Backup diario fuera del servidor y restauración probada.

**D. Pendientes por decidir más adelante**

- Dominio propio: cuándo y cuál (recomendado antes o durante la Fase 4).
- Servicio de correo transaccional para el formulario del CV.
- Analytics por proyecto: Cloudflare Web Analytics y Umami ya están en el plan sin costo; Google Analytics solo si un proyecto necesita sus datos de audiencia o anuncios, y requiere aviso de cookies.
