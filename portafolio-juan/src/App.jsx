import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import MatrixBackground from "./components/MatrixBackground";
import Hero from "./components/Hero";
import SobreMi from "./components/SobreMi";
import Proyectos from "./components/Proyectos";
import EnDesarrollo from "./components/EnDesarrollo";
import Tecnologias from "./components/Tecnologias";
import HojaDeVida from "./components/HojaDeVida";
import Blog from "./components/Blog";
import Contacto from "./components/Contacto";
import BlogPost from "./components/BlogPost";

function Home() {
  return (
    <div>
      <MatrixBackground />
      <Navbar />
      <main>
        <Hero />
        <SobreMi />
        <Proyectos />
        <EnDesarrollo />
        <Tecnologias />
        <HojaDeVida />
        <Blog />
        <Contacto />
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
    </Routes>
  );
}

export default App;
