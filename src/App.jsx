import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Packages from "./components/Packages";
import Features from "./components/Features";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-dark text-white min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Packages />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
