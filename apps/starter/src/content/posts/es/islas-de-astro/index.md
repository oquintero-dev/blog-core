---
title: Islas de Astro, explicadas para quien viene de Java
description: Por qué casi toda esta página es HTML y qué hace distinto el botón de modo oscuro.
pubDate: 2026-12-28
tags: [Astro, React, Java]
translationKey: astro-islands
cover:
  src: ./portada.png
  alt: Bloques grises con uno resaltado, que representa la isla interactiva
---

Muchos sitios envían la página completa como una aplicación de JavaScript, aunque casi todo sea texto. Astro hace lo contrario: envía HTML y solo agrega JavaScript donde hay algo interactivo. A ese pedazo interactivo se le llama **isla**.

## La comparación con Thymeleaf

Una página de Astro se parece a una plantilla de Thymeleaf que se ejecuta una sola vez, al construir el sitio. El resultado es un archivo HTML que cualquier servidor puede entregar.

| En Spring                       | En Astro                      |
| ------------------------------- | ----------------------------- |
| Plantilla de Thymeleaf          | Componente `.astro`           |
| Se procesa en cada petición     | Se procesa en el build        |
| Controlador que llena el modelo | Código entre `---`            |
| Bean con `@Lazy`                | Isla con `client:visible`     |

## Una isla en este blog

El botón de modo oscuro del encabezado es una isla de React:

```astro
<ThemeToggle label={site.text.darkMode} client:idle />
```

Sin la directiva `client:idle`, el botón aparecería pero no respondería a los clics: solo se enviaría su HTML.

## Cuándo se activa

- `client:load`: en cuanto carga la página.
- `client:idle`: cuando el navegador queda libre.
- `client:visible`: cuando el lector llega a esa parte.

## El costo

React pesa unos 65 KB comprimidos, y se descarga aunque la isla sea un solo botón. Conviene preguntarse si hace falta un framework o si bastan unas líneas de JavaScript.
