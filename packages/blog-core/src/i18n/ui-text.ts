import type { Locale } from './locales.ts';

/** Interface texts rendered by the core. Every site can override them per locale. */
export interface UiText {
  latestPosts: string;
  allPosts: string;
  noPosts: string;
  tags: string;
  publishedOn: string;
  updatedOn: string;
  mainNavigation: string;
  menu: string;
  pagination: string;
  previousPage: string;
  nextPage: string;
  changeLanguage: string;
  darkMode: string;
  skipToContent: string;
  notFoundTitle: string;
  notFoundMessage: string;
  backToHome: string;
}

export const defaultUiText: Record<Locale, UiText> = {
  es: {
    latestPosts: 'Últimos posts',
    allPosts: 'Todos los posts',
    noPosts: 'Todavía no hay posts.',
    tags: 'Etiquetas',
    publishedOn: 'Publicado el',
    updatedOn: 'Actualizado el',
    mainNavigation: 'Navegación principal',
    menu: 'Menú',
    pagination: 'Paginación',
    previousPage: 'Página anterior',
    nextPage: 'Página siguiente',
    changeLanguage: 'Cambiar idioma',
    darkMode: 'Modo oscuro',
    skipToContent: 'Saltar al contenido',
    notFoundTitle: 'Página no encontrada',
    notFoundMessage: 'La página que buscas no existe o cambió de dirección.',
    backToHome: 'Volver al inicio',
  },
  en: {
    latestPosts: 'Latest posts',
    allPosts: 'All posts',
    noPosts: 'There are no posts yet.',
    tags: 'Tags',
    publishedOn: 'Published on',
    updatedOn: 'Updated on',
    mainNavigation: 'Main navigation',
    menu: 'Menu',
    pagination: 'Pagination',
    previousPage: 'Previous page',
    nextPage: 'Next page',
    changeLanguage: 'Change language',
    darkMode: 'Dark mode',
    skipToContent: 'Skip to content',
    notFoundTitle: 'Page not found',
    notFoundMessage: 'The page you are looking for does not exist or has moved.',
    backToHome: 'Back to home',
  },
};
