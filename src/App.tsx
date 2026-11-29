import { useCallback, useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Footer, FloatingWhatsApp } from "./components/Footer";
import { Hero } from "./components/site/Hero";
import { Audiences, Process, Services } from "./components/site/Services";
import { Academic, Academy, Portfolio } from "./components/site/Work";
import {
  AssistantSection,
  Contact,
  FAQ,
  Testimonials,
} from "./components/site/Close";
import { ChatWidget } from "./components/ChatWidget";
import { Blueprint } from "./components/Blueprint";

type Route = "home" | "blueprint";

function routeFromHash(hash: string): Route {
  return hash.startsWith("#/estrategia") ? "blueprint" : "home";
}

export default function App() {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === "undefined" ? "home" : routeFromHash(window.location.hash)
  );
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const handleHash = () => {
      const next = routeFromHash(window.location.hash);
      setRoute((current) => {
        if (current !== next) {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
        return next;
      });
    };
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const openChat = useCallback(() => setChatOpen(true), []);
  const closeChat = useCallback(() => setChatOpen(false), []);

  if (route === "blueprint") {
    return <Blueprint />;
  }

  return (
    <>
      <a
        href="#servicios"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-[12px] focus:font-semibold focus:text-ink-950"
      >
        Saltar al contenido
      </a>
      <Header />
      <main>
        <Hero />
        <Audiences />
        <Services />
        <Portfolio />
        <Academy onOpenAssistant={openChat} />
        <Academic />
        <Process />
        <AssistantSection onOpenAssistant={openChat} />
        <Testimonials />
        <FAQ />
        <Contact onOpenAssistant={openChat} />
      </main>
      <Footer />
      <FloatingWhatsApp hidden={chatOpen} />
      <ChatWidget open={chatOpen} onOpen={openChat} onClose={closeChat} />
    </>
  );
}
