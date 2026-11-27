import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { BlogPage, BlogPostPage, LandingPage } from "./routes";

// Router is supplied by the caller: BrowserRouter in main.tsx, StaticRouter in entry-server.tsx (prerender).
// Landing pages live at top-level slugs (/online-maths-tuition); LandingPage renders NotFound for unknown slugs.
const App = () => (
  <Suspense fallback={null}>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog/:slug" element={<BlogPostPage />} />
      <Route path="/:slug" element={<LandingPage />} />
      <Route path="*" element={<LandingPage />} />
    </Routes>
  </Suspense>
);

export default App;
