import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import WoodFences from "./pages/WoodFences";
import FenceStyleDetail from "./pages/FenceStyleDetail";
import Gates from "./pages/Gates";
import GateDetail from "./pages/GateDetail";
import ServiceAreas from "./pages/ServiceAreas";
import CityDetail from "./pages/CityDetail";
import FenceGuides from "./pages/FenceGuides";
import GuideCategoryDetail from "./pages/GuideCategoryDetail";
import Projects from "./pages/Projects";
import OurEdge from "./pages/OurEdge";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Estimator from "./pages/Estimator";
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
          <Route path="/get-quote" element={<Estimator />} />
          <Route path="/estimator" element={<Estimator />} />
          <Route path="/wood-fences" element={<WoodFences />} />
          <Route path="/wood-fences/:style" element={<FenceStyleDetail />} />
          <Route path="/gates" element={<Gates />} />
          <Route path="/gates/:type" element={<GateDetail />} />
          <Route path="/service-areas" element={<ServiceAreas />} />
          <Route path="/service-areas/:city" element={<CityDetail />} />
          <Route path="/fence-guides" element={<FenceGuides />} />
          <Route path="/fence-guides/:category" element={<GuideCategoryDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/our-edge" element={<OurEdge />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Blog />} />
          {/* Legacy routes redirect */}
          <Route path="/learning-hub" element={<FenceGuides />} />
          <Route path="/learning-hub/:category" element={<GuideCategoryDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
