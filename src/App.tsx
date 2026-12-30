import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// This app is the Gym Spark site. Other domains only use its /terms page; their home and
// about pages are the static ones in public/site, so those links load from the server.
const isGymSparkSite = /(^|\.)gymspark\.app$|^localhost$/.test(window.location.hostname);
const LoadFromServer = () => {
  useEffect(() => window.location.replace(window.location.pathname), []);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={isGymSparkSite ? <Index /> : <LoadFromServer />} />
          <Route path="/about" element={isGymSparkSite ? <About /> : <LoadFromServer />} />
          <Route path="/terms" element={<Terms />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
