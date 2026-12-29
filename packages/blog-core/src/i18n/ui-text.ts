import type { Locale } from './locales.ts';

/** Interface texts rendered by the core. Every site can override them per locale. */
export interface UiText {
  allPosts: string;
  tags: string;
  readMore: string;
  publishedOn: string;
  updatedOn: string;
  previousPage: string;
  nextPage: string;
  changeLanguage: string;
  skipToContent: string;
  notFoundTitle: string;
  notFoundMessage: string;
  backToHome: string;
}

export const defaultUiText: Record<Locale, UiText> = {
  es: {
    allPosts: 'Todos los posts',
    tags: 'Etiquetas',
    readMore: 'Leer más',
    publishedOn: 'Publicado el',
    updatedOn: 'Actualizado el',
    previousPage: 'Página anterior',
    nextPage: 'Página siguiente',
    changeLanguage: 'Cambiar idioma',
    skipToContent: 'Saltar al contenido',
    notFoundTitle: 'Página no encontrada',
    notFoundMessage: 'La página que buscas no existe o cambió de dirección.',
    backToHome: 'Volver al inicio',
  },
  en: {
    allPosts: 'All posts',
    tags: 'Tags',
    readMore: 'Read more',
    publishedOn: 'Published on',
    updatedOn: 'Updated on',
    previousPage: 'Previous page',
    nextPage: 'Next page',
    changeLanguage: 'Change language',
    skipToContent: 'Skip to content',
    notFoundTitle: 'Page not found',
    notFoundMessage: 'The page you are looking for does not exist or has moved.',
    backToHome: 'Back to home',
  },
};
