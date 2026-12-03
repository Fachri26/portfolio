import Backdrop from "./components/Backdrop";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import FeaturedProject from "./components/FeaturedProject";
import ProjectGallery from "./components/ProjectGallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Backdrop />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-panel focus:px-4 focus:py-2 focus:text-sm focus:text-ink focus:shadow-lg"
      >
        Skip to content
      </a>

      <div className="relative z-10">
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <div className="section-sep" aria-hidden="true" />
          <Skills />
          <div className="section-sep" aria-hidden="true" />
          <FeaturedProject />
          <div className="section-sep" aria-hidden="true" />
          <ProjectGallery />
          <div className="section-sep" aria-hidden="true" />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
