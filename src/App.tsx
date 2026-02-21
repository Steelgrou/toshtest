import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import News from "./pages/News";
import Documents from "./pages/Documents";
import Leadership from "./pages/Leadership";
import Contact from "./pages/Contact";
import InteractiveMap from "./pages/InteractiveMap";
import AdditionalInfo from "./pages/AdditionalInfo";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<News />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/leadership/:id" element={<Leadership />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/map" element={<InteractiveMap />} />
          <Route path="/info" element={<AdditionalInfo />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
