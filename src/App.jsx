import "./App.css";
import Framework from "./components/Framework";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Columns from "./components/Columns";
import Services from "./components/Services";
import Skills from "./components/Skills";
import System from "./components/System";
import  Contact  from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Framework />
      <Columns />
      <Services />
      <Skills />
      <System />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
