---
title: Guía de Markdown para escribir en este blog
description: Todo lo que puedes usar en un post, con su sintaxis y el resultado.
pubDate: 2026-12-29
tags: [Markdown, Guías]
translationKey: markdown-guide
cover:
  src: ./portada.png
  alt: Líneas de texto y un bloque de código sobre fondo verde
---

Los posts se escriben en Markdown: texto plano con unas pocas marcas que el sitio convierte en HTML. Esta guía muestra qué puedes usar y sirve como plantilla para copiar y pegar.

## Los datos del post

Cada archivo empieza con un bloque entre `---` llamado _frontmatter_:

```yaml
---
title: Mi primer post
description: Una frase que aparece en el listado y en los buscadores.
pubDate: 2026-12-29
updatedDate: 2027-01-10
tags: [Java, Astro]
draft: true
translationKey: my-first-post
cover:
  src: ./portada.png
  alt: Descripción de la imagen
---
```

| Campo            | Obligatorio | Para qué sirve                                  |
| ---------------- | :---------: | ----------------------------------------------- |
| `title`          |     Sí      | Título del post                                 |
| `description`    |     Sí      | Resumen para el listado, el RSS y los buscadores |
| `pubDate`        |     Sí      | Fecha de publicación                            |
| `updatedDate`    |     No      | Fecha de la última corrección                   |
| `tags`           |     No      | Etiquetas                                       |
| `draft`          |     No      | `true` lo oculta del sitio publicado            |
| `translationKey` |     No      | Une las traducciones de un mismo post           |
| `cover`          |     No      | Portada e imagen al compartir el enlace         |

Si falta un campo obligatorio o hay uno mal escrito, el sitio no se construye y el error dice cuál es.

## Texto

```md
Texto en **negrita**, en _cursiva_, ~~tachado~~ y `código en línea`.
```

Texto en **negrita**, en _cursiva_, ~~tachado~~ y `código en línea`.

Deja una línea en blanco para empezar otro párrafo.

## Títulos

El título del post ya es el de nivel 1, así que dentro del texto se empieza en el nivel 2:

```md
## Sección

### Subsección
```

## Enlaces

```md
[Documentación de Astro](https://docs.astro.build/es/)
[Otro post de este blog](/es/posts/islas-de-astro/)
```

[Documentación de Astro](https://docs.astro.build/es/) y [otro post de este blog](/es/posts/islas-de-astro/).

## Listas

```md
- Un elemento
- Otro elemento
  - Un elemento anidado

1. Primer paso
2. Segundo paso

- [x] Tarea terminada
- [ ] Tarea pendiente
```

- Un elemento
- Otro elemento
  - Un elemento anidado

1. Primer paso
2. Segundo paso

- [x] Tarea terminada
- [ ] Tarea pendiente

## Citas

```md
> Una cita puede tener **formato** y varios párrafos.
```

> Una cita puede tener **formato** y varios párrafos.

## Código

Escribe el lenguaje después de las tres comillas invertidas para que se coloree:

````md
```java
record Post(String title, LocalDate pubDate) {}
```
````

```java
record Post(String title, LocalDate pubDate) {
    boolean isPublished() {
        return !pubDate.isAfter(LocalDate.now());
    }
}
```

Sirve para casi cualquier lenguaje, por ejemplo TypeScript, SQL o Bash:

```sql
SELECT title, pub_date
FROM posts
WHERE draft = false
ORDER BY pub_date DESC;
```

## Imágenes

Guarda la imagen junto al post. Para eso, el post va en su propia carpeta:

```text
posts/es/guia-de-markdown/
├── index.md
├── portada.png
└── flujo.png
```

```md
![De un archivo Markdown a una página HTML](./flujo.png)
```

![De un archivo Markdown a una página HTML](./flujo.png)

El texto entre corchetes describe la imagen a quien no puede verla. El sitio optimiza el archivo por ti.

## Videos de YouTube

Pega la dirección del video sola en una línea, con una línea en blanco antes y después:

```md
El primer video que se subió a YouTube:

https://www.youtube.com/watch?v=jNQXAC9IVRw
```

El primer video que se subió a YouTube:

https://www.youtube.com/watch?v=jNQXAC9IVRw

Para que empiece en otro momento, agrega el tiempo al final: `&t=1m30s`. Si solo quieres un enlace, escríbelo con texto: `[Ver el video](https://www.youtube.com/watch?v=jNQXAC9IVRw)`.

## Tablas

```md
| Formato  | Editable | Tamaño |
| -------- | :------: | -----: |
| Markdown |    Sí    |   2 KB |
| PDF      |    No    | 180 KB |
```

| Formato  | Editable | Tamaño |
| -------- | :------: | -----: |
| Markdown |    Sí    |   2 KB |
| PDF      |    No    | 180 KB |

Los dos puntos alinean la columna: `:---` a la izquierda, `:---:` al centro y `---:` a la derecha.

## Notas al pie

```md
Markdown nació en 2004.[^origen]

[^origen]: Lo creó John Gruber, con ayuda de Aaron Swartz.
```

Markdown nació en 2004.[^origen]

[^origen]: Lo creó John Gruber, con ayuda de Aaron Swartz.

## Contenido plegable

Cuando Markdown no alcanza, puedes usar HTML:

```html
<details>
  <summary>Ver la respuesta</summary>

  El texto de adentro también acepta **Markdown**.
</details>
```

<details>
<summary>Ver la respuesta</summary>

El texto de adentro también acepta **Markdown**.

</details>

## Separador

Tres guiones en una línea propia dibujan una línea horizontal:

---

Con esto puedes escribir cualquier post del blog. Copia esta carpeta, cámbiale el nombre y empieza.
