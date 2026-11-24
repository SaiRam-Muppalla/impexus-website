import { lazy, Suspense } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import SEOHead from "@/components/SEOHead";
import ErrorBoundary from "@/components/ErrorBoundary";
import Preloader from "@/components/motion/Preloader";
import CustomCursor from "@/components/motion/CustomCursor";
import ScrollProgress from "@/components/motion/ScrollProgress";
import PageTransition from "@/components/motion/PageTransition";


// Site is temporarily taken down — every route shows the takedown notice.
// The original pages (Index, TopicPage, CaseStudies, NotFound) remain in
// src/pages and can be restored by reverting the routes below.
const SiteBanned  = lazy(() => import("./pages/SiteBanned"));

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SEOHead />
        <Sonner />
        <Preloader />
        <CustomCursor />
        <ScrollProgress />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ErrorBoundary>
            <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
              <PageTransition>
                <Routes>
                  {/* Takedown: every URL shows the banned notice */}
                  <Route path="*" element={<SiteBanned />} />
                </Routes>
              </PageTransition>
            </Suspense>
          </ErrorBoundary>
        </BrowserRouter>

      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
