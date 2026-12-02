import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";

// Components
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { OutdatedPopup } from "@/components/OutdatedNotice";

// Pages
import Home from "@/pages/Home";
import Contact from "@/pages/Contact";
import Support from "@/pages/Support";
import About from "@/pages/About";
import Editing from "@/pages/Editing";
import Portfolio from "@/pages/Portfolio";
import NotFound from "@/pages/not-found";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    const hasHash = Boolean(window.location.hash);
    const hasSessionScroll = Boolean(typeof window !== "undefined" && sessionStorage.getItem("scrollToSection"));
    if (hasHash || hasSessionScroll) {
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/contact" component={Contact} />
      <Route path="/support" component={Support} />
      <Route path="/about" component={About} />
      <Route path="/editing" component={Editing} />
      <Route path="/portfolio" component={Portfolio} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ScrollToTop />

        <div className="flex flex-col min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white relative overflow-x-hidden">

          {/* Global Smooth Ambient Glow (Optimized for 60fps) */}
          <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(circle,rgba(138,43,226,0.06)_0%,transparent_70%)]" />
            <div className="absolute top-[40%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.05)_0%,transparent_70%)]" />
            <div className="absolute bottom-[-20%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(circle,rgba(148,0,211,0.05)_0%,transparent_70%)]" />
          </div>

          <Navbar />

          <main
            className="flex-grow relative z-10"
            style={{ paddingTop: "var(--banner-height, 42px)" }}
          >
            <Router />
          </main>

          <Footer />

          {/* Floating WhatsApp + Discord Buttons */}
          <FloatingContact />

          {/* Global Recurring Outdated Portfolio Modal */}
          <OutdatedPopup />

        </div>

        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
