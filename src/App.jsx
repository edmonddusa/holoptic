import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LangLayout } from "./i18n/I18n";
import Home from "./pages/Home";
import Expertise from "./pages/Expertise";
import About from "./pages/About";
import Contact from "./pages/Contact";

// Every page path, without a language prefix. The build pre-renders each
// of these in every language (scripts/prerender.mjs).
export const PAGES = ["/", "/expertise", "/about", "/contact"];

// One route tree for every language: English at the root (/about), other
// languages under a prefix (/hu/about). Switching language keeps the same
// components mounted, so the page redraws in place. The browser wraps it in
// a BrowserRouter; the pre-render wraps it in a StaticRouter.
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/:lang?" element={<LangLayout />}>
        <Route index element={<Home />} />
        <Route path="expertise" element={<Expertise />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
