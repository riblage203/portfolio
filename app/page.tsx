import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import GithubActivity from "./components/GithubActivity";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import RevealObserver from "./components/RevealObserver";
import Skills from "./components/Skills";

export default function Home() {
  return (
    <div className="apple">
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>
      <Navbar />
      <main id="contenu">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <GithubActivity />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </div>
  );
}
