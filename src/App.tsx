import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Thoughts from "./pages/Thoughts";
import Game from "./pages/Game";
import Games from "./pages/Games";
import Feelings from "./pages/Feelings";
import Behaviors from "./pages/Behaviors";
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
            <Route path="/thoughts" element={<Thoughts />} />
            <Route path="/game" element={<Game />} />
            <Route path="/games" element={<Games />} />
            <Route path="/feelings" element={<Feelings />} />
            <Route path="/behaviors" element={<Behaviors />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
