import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Team from "./components/Team";
import Contact from "./components/Contact";
import "./index.css";

export default function App() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <Navbar/>
      <Hero/>
      <About/>
      <Services/>
      <Team/>
      <Contact/>
      <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
        ↑
      </button>
    </>
  );
}