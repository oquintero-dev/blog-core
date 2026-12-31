# Deploy del demo y blogs nuevos

## Cómo funciona el deploy del demo

El starter es un sitio estático. Cloudflare Workers sirve los archivos de `apps/starter/dist`, sin código de servidor.

URL: <https://blog-core-demo.oquintero-dev.workers.dev>

1. Un push a `main` avisa a Cloudflare.
2. Cloudflare instala las dependencias, ejecuta `pnpm build` y después `npx wrangler deploy`.
3. `wrangler` lee `apps/starter/wrangler.jsonc` y sube la carpeta `dist`.

El CI de GitHub corre en paralelo y no detiene este deploy: conviene pasar los cambios por un PR y mezclar solo con el CI en verde.

### Configuración en Cloudflare

Está en el Worker, en **Settings → Build**:

| Campo | Valor |
| --- | --- |
| Repositorio y rama | `oquintero-dev/blog-core`, `main` |
| Root directory | `apps/starter` |
| Build command | `pnpm build` |
| Deploy command | `npx wrangler deploy` |

El nombre del Worker debe ser el mismo que `name` en `wrangler.jsonc`.

### Probar en local lo que se va a publicar

```bash
pnpm build
cd apps/starter
pnpm exec wrangler dev
```

A diferencia de `pnpm dev`, sirve el build final con las reglas de Cloudflare (página 404 y barra final en las URLs).

### Volver a una versión anterior

En el Worker, **Deployments** permite reactivar una versión previa al momento. Después hay que revertir el commit en `main`; si no, el siguiente deploy publica otra vez el error.

### Problemas conocidos

| Síntoma | Causa |
| --- | --- |
| `wrangler: not found` | Falta `apps/starter` en Root directory. |
| Cloudflare abre un PR con un adaptador de servidor | No encontró `wrangler.jsonc` en Root directory. |
| RSS, sitemap o enlaces canónicos con otro dominio | `site` en `astro.config.ts` no es la URL pública. |

## Crear un blog nuevo desde el starter

Cada blog vive en su propio repo y usa `blog-core` publicado en GitHub Packages.

### 1. Copiar los archivos

Desde la raíz de este repo, con la carpeta destino vacía:

```bash
DESTINO=../mi-blog
mkdir -p "$DESTINO"
git archive HEAD:apps/starter | tar -x -C "$DESTINO"
cp .nvmrc .gitignore .editorconfig pnpm-workspace.yaml "$DESTINO"
```

`git archive` copia solo los archivos versionados, sin `node_modules` ni `dist`.

### 2. Adaptar la configuración

- **`package.json`**: cambiar `name`, añadir `"packageManager": "pnpm@12.29.0"` y reemplazar `"workspace:*"` por la versión del core, por ejemplo `"^0.1.0"`.
- **`pnpm-workspace.yaml`**: borrar el bloque `packages`. El resto se queda: `catalog` define las versiones compartidas.
- **`wrangler.jsonc`**: cambiar `name`.
- **`astro.config.ts`**: poner en `site` la URL pública.
- **`site.config.ts`**: nombre, descripción, autor, idiomas, colores, navegación y analítica. El token de analítica del demo no debe quedarse.
- **`src/content/posts/`** y **`public/logo.svg`**: reemplazar el contenido de ejemplo.
- **`.npmrc`** (nuevo): indica de dónde se descarga el core.

```ini
@oquintero-dev:registry=https://npm.pkg.github.com
```

### 3. Dar acceso a GitHub Packages

GitHub Packages pide un token para instalar paquetes npm, incluso los públicos. Hace falta un *personal access token (classic)* con el permiso `read:packages` y nada más.

**El token nunca va en el repo.** Además, pnpm ignora los tokens del `.npmrc` del proyecto, aunque lleguen por una variable de entorno.

- **En tu máquina**, en `~/.npmrc`:

  ```ini
  //npm.pkg.github.com/:_authToken=TU_TOKEN
  ```

- **En Cloudflare**, como secreto de build (**Settings → Build → Build variables and secrets**) con el nombre `PNPM_CONFIG__AUTH` (lleva dos guiones bajos seguidos) y este valor:

  ```json
  {"https://npm.pkg.github.com":{"@oquintero-dev":{"authToken":"TU_TOKEN"}}}
  ```

### 4. Comprobar y publicar

```bash
pnpm install
pnpm check
pnpm build
```

Sube el repo a GitHub, incluido `pnpm-lock.yaml`, y crea el Worker con la misma configuración del demo, pero con **Root directory** vacío.
