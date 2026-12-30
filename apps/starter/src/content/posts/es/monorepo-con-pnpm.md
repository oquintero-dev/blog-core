---
title: Un monorepo con pnpm, visto desde Maven
description: Cómo conviven el paquete y el blog de este proyecto en un solo repositorio.
pubDate: 2026-12-27
tags: [pnpm, Java]
---

Este blog y el paquete que lo genera viven en el mismo repositorio. Si conoces los proyectos multimódulo de Maven, ya conoces la idea.

| Maven                         | pnpm                       |
| ----------------------------- | -------------------------- |
| `<modules>` en el `pom` padre | `pnpm-workspace.yaml`      |
| `<dependencyManagement>`      | `catalog`                  |
| `${project.version}`          | `workspace:*`              |
| `~/.m2`                       | Almacén global de pnpm     |

## La dependencia local

El blog declara el paquete como cualquier otra dependencia:

```json
{
  "dependencies": {
    "@oquintero-dev/blog-core": "workspace:*"
  }
}
```

pnpm crea un enlace a la carpeta del paquete, así que un cambio en el código se ve de inmediato, sin publicar nada.

## Una versión para todos

Las versiones compartidas se escriben una vez:

```yaml
catalog:
  astro: ^7.5.0
```

Y cada `package.json` las usa con `"astro": "catalog:"`.

Este post solo existe en español: sirve para ver qué hace el selector de idioma cuando no hay traducción.
