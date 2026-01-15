
import React from 'react';

const Navbar: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection('contacto');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <span className="text-xl font-bold font-outfit text-slate-900 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>Pulizia Madrid</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('servicios')} className="text-slate-600 hover:text-blue-600 font-medium transition">Servicios</button>
            <button onClick={() => scrollToSection('calculadora')} className="text-slate-600 hover:text-blue-600 font-medium transition">Presupuesto</button>
            <button onClick={() => scrollToSection('equipo')} className="text-slate-600 hover:text-blue-600 font-medium transition">Maquinaria</button>
            <button onClick={scrollToContact} className="text-slate-600 hover:text-blue-600 font-medium transition">Contacto</button>
          </div>
          <div>
            <button 
              onClick={scrollToContact}
              className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
            >
              Solicitar Visita
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
