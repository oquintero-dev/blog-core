# Changesets

Cada archivo `.md` de esta carpeta (menos este) describe un cambio de `blog-core` que aún no se publica.

1. Después de un cambio que afecte a los sitios, ejecuta `pnpm changeset`: pregunta el tipo de versión (patch, minor o major) y una descripción para el changelog.
2. Incluye el archivo generado en el mismo commit que el cambio.
3. Al llegar a `main`, el CI abre o actualiza un PR de release con la versión nueva y el `CHANGELOG.md`.
4. Al hacer merge de ese PR, el CI publica el paquete en GitHub Packages.

Los cambios que no afectan al paquete (docs, CI, starter) no necesitan changeset.
