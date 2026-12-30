/// <reference types="astro/client" />

declare module 'virtual:blog-core/config' {
  const config: import('./config/types.ts').BlogConfig;
  export default config;
}
