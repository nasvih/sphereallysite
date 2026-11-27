import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import App from "./App";
import { BlogPage, BlogPostPage, LandingPage } from "./routes";
import { allPosts } from "./content/allPosts";
import { landings } from "./content/landing";

export const routes = [
  "/",
  ...landings.map((l) => `/${l.slug}`),
  "/blog",
  ...allPosts.map((p) => `/blog/${p.slug}`),
];

export async function preloadAll() {
  await Promise.all([BlogPage.preload(), BlogPostPage.preload(), LandingPage.preload()]);
}

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>
  );
  const h = helmetContext.helmet!;
  const head = [h.title.toString(), h.priority.toString(), h.meta.toString(), h.link.toString(), h.script.toString()]
    .filter(Boolean)
    .join("\n    ");
  return { html, head };
}
