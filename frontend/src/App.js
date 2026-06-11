import "@/App.css";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import {
  ScrollProgress,
  SpotlightCursor,
  useScrollReveal,
} from "@/components/Interactive";

function App() {
  useScrollReveal();
  return (
    <div className="App grain min-h-screen relative" data-testid="app-root">
      <ScrollProgress />
      <SpotlightCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
