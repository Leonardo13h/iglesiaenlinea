import React from 'react'
import Header from './components/Header'
import Inicio from './pages/Inicio';
import Nosotros from './pages/Nosotros';
import Actividades from './pages/Actividades';
import Grupos from './pages/Grupos';
import Recursos from './pages/Recursos';
import Contacto from './pages/Contacto';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Hero from './section/Hero';

const App = () => {
  return (
    <BrowserRouter>
  <div className="app d-flex flex-column min-vh-100">
    <Header />
    <main className="flex-grow-1 d-flex flex-column gap-4 container">
      <Hero />
      <Routes>
        <Route path="/inicio" element={<Inicio className="my-5" />}/>
        <Route path="/nosotros" element={<Nosotros className="my-5" />}/>
        <Route path="/actividades" element={<Actividades className="my-5" />}/>
        <Route path="/grupos" element={<Grupos className="my-5" />}/>
        <Route path="/recursos" element={<Recursos className="my-5" />}/>
        <Route path="/contacto" element={<Contacto className="my-5" />}/>
      </Routes>
    </main>
    <Footer />
  </div>
</BrowserRouter>

  );
};

export default App