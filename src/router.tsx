import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { localizePath, splitLocale, type LocalePrefix } from "./lib/i18n";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  // Prefijo de idioma de la URL pública (/es, /pt, /en). Las rutas internas no
  // lo llevan: se quita al leer la URL y se vuelve a agregar al generar enlaces.
  const i18n: { prefix: LocalePrefix } = { prefix: "" };

  const router = createRouter({
    routeTree,
    context: { queryClient, i18n },
    rewrite: {
      input: ({ url }) => {
        const s = splitLocale(url.pathname);
        i18n.prefix = s.prefix;
        url.pathname = s.pathname;
        return url;
      },
      output: ({ url }) => {
        url.pathname = localizePath(i18n.prefix, url.pathname);
        return url;
      },
    },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
