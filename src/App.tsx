import React from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { ServiceAreas } from './components/ServiceAreas';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
export function App() {
  return (
    <>
      <Preloader />
      <div className="bg-[#050505] min-h-screen text-white selection:bg-amber-500 selection:text-black">
        <Navbar />
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Reviews />
        <ServiceAreas />
        <Contact />
        <Footer />
      </div>
    </>
  );

}