import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Index from "./pages/Index";

// Loaded only when visited, so the home page stays light
const QRPage = lazy(() => import("./pages/QRPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

/** Start each page at the top, unless the address points at a section (#visit) */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const App = () => (
  <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <ScrollToTop />
    <Suspense fallback={<div className="min-h-[100svh]" />}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/join" element={<QRPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;
