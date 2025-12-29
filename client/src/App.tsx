import React, { useState, useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/language-context";
import { ThemeProvider } from "@/contexts/theme-context";
import { useVisitorTracking } from "@/hooks/use-visitor-tracking";
import { useAnalytics } from "@/hooks/use-analytics";
import { initGA } from "@/lib/analytics";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import AdminPage from "@/pages/admin";
import MerchPage from "@/pages/merch";
import ProductPage from "@/pages/product";
import BookingPage from "@/pages/booking";
import PressKitPage from "@/pages/press-kit";
import CompetitionsPage from "@/pages/competitions";
import VideosPage from "@/pages/videos";
import LoadingScreen from "@/components/loading-screen";
import IdleDetector from "@/components/idle-detector";

function Router() {
  useVisitorTracking();
  useAnalytics();
  
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/merch" component={MerchPage} />
      <Route path="/product/:id" component={ProductPage} />
      <Route path="/booking" component={BookingPage} />
      <Route path="/press-kit" component={PressKitPage} />
      <Route path="/competitions" component={CompetitionsPage} />
      <Route path="/videos" component={VideosPage} />
      <Route path="/admin" component={AdminPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(false); // Disable loading screen temporarily

  useEffect(() => {
    if (!import.meta.env.VITE_GA_MEASUREMENT_ID) {
      console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    } else {
      initGA();
    }
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            {isLoading && <LoadingScreen onLoadingComplete={handleLoadingComplete} />}
            
            <div className={`transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
              <Router />
            </div>
            <IdleDetector />
          </TooltipProvider>
        </QueryClientProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
