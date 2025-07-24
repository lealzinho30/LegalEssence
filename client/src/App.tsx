import { Switch, Route } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import ClientPortal from "@/pages/client-portal";
import CaseDetails from "@/pages/case-details";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/portal" component={ClientPortal} />
      <Route path="/portal/case/:id" component={CaseDetails} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Pega a posição do mouse em relação ao tamanho da tela
      let x = (e.clientX / window.innerWidth) * 100;
      let y = (e.clientY / window.innerHeight) * 100;

      // Define o background gradiente com base na posição
      document.body.style.background = `radial-gradient(circle at ${x}% ${y}%, #3B2C27, #EDE4D9)`;
    };

    document.addEventListener("mousemove", handleMouseMove);

    // Cleanup function para remover o event listener
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
