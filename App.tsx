
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import PricingCalculator from './components/PricingCalculator';
import ChatAdvisor from './components/ChatAdvisor';

const App: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    scrollToSection('contacto');
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-blue-100">
      <Navbar />

      {/* Hero Section */}
      <header className="relative pt-20 pb-32 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-bold mb-6">
                <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
                ESPECIALISTAS EN MADRID
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold font-outfit text-slate-900 tracking-tight leading-[1.1] mb-6">
                Limpieza <span className="text-blue-600">Fin de Obra</span> Industrial
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
                Eliminamos el polvo de yeso, restos de cemento y bruma de fraguado con tecnología Kärcher. Eficiencia B2B para desarrolladores inmobiliarios en Madrid.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => scrollToSection('calculadora')}
                  className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition shadow-xl shadow-blue-200 text-center"
                >
                  Calcular Presupuesto
                </button>
                <button 
                  onClick={() => scrollToContact()}
                  className="px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl border border-slate-200 hover:border-slate-300 transition text-center"
                >
                  Contactar Ahora
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white bg-slate-200 aspect-[4/3]">
                <img 
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?q=80&w=1200&auto=format&fit=crop" 
                  alt="Limpieza Industrial Madrid" 
                  className="w-full h-full object-cover transform hover:scale-105 transition duration-700"
                  loading="eager"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=800&auto=format&fit=crop";
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Trust Bar */}
      <section className="bg-slate-50 py-12 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 md:gap-20 grayscale opacity-60">
            <span className="text-2xl font-bold font-outfit">MADRID REALTY</span>
            <span className="text-2xl font-bold font-outfit">OBRASUR</span>
            <span className="text-2xl font-bold font-outfit">CONSTRUCTA</span>
            <span className="text-2xl font-bold font-outfit">ARQUITEC</span>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="servicios" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-outfit text-slate-900 mb-4">La Diferencia Industrial</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Olvídate de las fregonas domésticas. Usamos tecnología de vapor y succión industrial para resultados que los propietarios aman.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Vapor a 150°C",
              desc: "Eliminamos bruma de cemento y fraguado de porcelánicos sin productos químicos agresivos.",
              icon: "💨"
            },
            {
              title: "Logística ZBE",
              desc: "Accedemos a todo Madrid (Centro/ZBE) con furgonetas ECO mediante partners de car-sharing.",
              icon: "🚚"
            },
            {
              title: "Succión Drywall",
              desc: "Aspiradoras con filtrado HEPA diseñadas específicamente para el polvo fino de la construcción.",
              icon: "🧹"
            }
          ].map((s, i) => (
            <div key={i} className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition group">
              <div className="text-5xl mb-6 group-hover:scale-110 transition duration-300">{s.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-slate-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Section */}
      <section className="py-24 bg-slate-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <PricingCalculator onContactClick={() => scrollToSection('contacto')} />
            </div>
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white rounded-3xl p-8 border border-slate-100 h-full">
                <h3 className="text-xl font-bold mb-4">¿Dudas con la logística?</h3>
                <p className="text-slate-500 text-sm mb-6">Habla con nuestro asesor IA sobre normativas de descarga, plazos de obra y requerimientos técnicos en Madrid.</p>
                <ChatAdvisor onContactClick={() => scrollToSection('contacto')} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contacto" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl font-bold font-outfit text-slate-900 mb-6">¿Preparado para tu próxima entrega de llaves?</h2>
              <p className="text-slate-600 text-lg mb-10">
                Déjanos los detalles de tu promoción y te enviaremos un plan logístico detallado en menos de 24 horas.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="bg-blue-600 p-3 rounded-xl text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Llámanos</p>
                    <p className="text-xl font-bold text-slate-900">684792480</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="bg-blue-600 p-3 rounded-xl text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Email</p>
                    <p className="text-lg font-bold text-slate-900">puliziamadrid@winorlose17.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="bg-blue-600 p-3 rounded-xl text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Oficina Central</p>
                    <p className="text-lg font-bold text-slate-900">Calle de los Madrazo, 28014, Madrid</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-xl">
              {formSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">¡Mensaje Recibido!</h3>
                  <p className="text-slate-600">Nuestro equipo comercial contactará contigo en breve.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Nombre Completo</label>
                      <input required type="text" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="Juan Pérez" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Empresa / Constructora</label>
                      <input required type="text" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="Nombre de la promotora" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Email Profesional</label>
                      <input required type="email" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="juan@empresa.es" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Teléfono</label>
                      <input required type="tel" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="600 000 000" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Tipo de Obra</label>
                    <select className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition">
                      <option>Residencial Obra Nueva</option>
                      <option>Reforma Integral</option>
                      <option>Local Comercial / Retail</option>
                      <option>Nave Industrial / Oficinas</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Detalles del proyecto (m², ubicación...)</label>
                    <textarea required className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="Cuéntanos más sobre el proyecto..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                    Solicitar Presupuesto Gratuito
                  </button>
                  <p className="text-center text-xs text-slate-400">
                    Al enviar este formulario, aceptas nuestra política de tratamiento de datos profesionales.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section with Image */}
      <section id="equipo" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <img 
              src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800" 
              alt="Professional Equipment" 
              className="rounded-[3rem] shadow-2xl"
            />
          </div>
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl font-bold font-outfit text-slate-900 leading-tight">Equipamiento Industrial: Nuestro Estándar</h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Mientras que otros usan métodos tradicionales, nosotros invertimos en eficiencia industrial. Un apartamento de 100m² se limpia en 6 horas con nuestro equipo, garantizando una entrega inmediata al cliente final.
            </p>
            <div className="space-y-4">
              {[
                "Kärcher SG 4/4 para desinfección total",
                "Aspiración industrial de 1.400W",
                "Furgonetas compartidas para reducir costes fijos",
                "Seguro de Responsabilidad Civil de hasta 300.000€"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="bg-green-100 p-1 rounded-full">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
                  </div>
                  <span className="font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>
            <button 
              onClick={() => scrollToSection('contacto')}
              className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 transition shadow-lg text-center"
            >
              Solicitar Dossier Técnico
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
                <div className="bg-blue-600 p-2 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <span className="text-2xl font-bold font-outfit text-white">Pulizia Madrid</span>
              </div>
              <p className="text-slate-400 max-w-md text-lg leading-relaxed">
                Liderando la especialización en limpiezas post-obra en la capital. Eficiencia, logística inteligente y resultados certificados.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Navegación</h4>
              <ul className="space-y-4 text-slate-400">
                <li><button onClick={() => window.scrollTo({top:0, behavior:'smooth'})} className="hover:text-blue-400 transition">Inicio</button></li>
                <li><button onClick={() => scrollToSection('servicios')} className="hover:text-blue-400 transition">Servicios</button></li>
                <li><button onClick={() => scrollToSection('calculadora')} className="hover:text-blue-400 transition">Presupuestos</button></li>
                <li><button onClick={() => scrollToSection('contacto')} className="hover:text-blue-400 transition">Contacto</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Contacto Directo</h4>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
                  <span>684792480</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/></svg>
                  <span className="break-all">puliziamadrid@winorlose17.com</span>
                </li>
                <li className="flex items-center gap-3">
                   <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                  <span>Calle de los Madrazo, 28014, Madrid</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
            © {new Date().getFullYear()} Pulizia Madrid S.L. Todos los derechos reservados. Política de Privacidad | Cookies
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
