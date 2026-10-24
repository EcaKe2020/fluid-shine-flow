import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    // Pages are served as folders (about/index.html), so /about/ is the URL that answers
    // 200; without the slash the server 301s. Links must match to avoid a redirect hop.
    trailingSlash: "always",
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
