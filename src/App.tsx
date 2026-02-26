/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Cake, 
  Heart, 
  Star, 
  MessageCircle, 
  ShoppingBag, 
  Instagram, 
  Facebook, 
  Clock, 
  MapPin,
  ChevronRight,
  Sparkles
} from 'lucide-react';

const WHATSAPP_NUMBER = "573125624737"; // Placeholder
const WHATSAPP_MESSAGE = encodeURIComponent("¡Hola Helen! Me encantaría reservar un pastel personalizado. ✨");

export default function App() {
  const openWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`, '_blank');
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between bg-white/80 backdrop-blur-md rounded-full px-8 py-3 border-2 border-white shadow-lg">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-cake-primary rounded-full flex items-center justify-center text-white shadow-sm">
              <Cake size={24} />
            </div>
            <span className="font-display text-2xl font-bold text-cake-primary tracking-tight">
              Helen
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <a href="#inicio" className="hover:text-cake-primary transition-colors">Inicio</a>
            <a href="#nosotros" className="hover:text-cake-primary transition-colors">Nosotros</a>
          </div>

          <button 
            onClick={openWhatsApp}
            className="btn-3d btn-pink px-6 py-2 text-sm md:text-base"
          >
            Reservar
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-pastel-pink rounded-full blur-3xl opacity-50 -z-10" />
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-pastel-blue rounded-full blur-3xl opacity-30 -z-10" />
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-pink-100 mb-6">
              <Sparkles size={16} className="text-yellow-400" />
              <span className="text-sm font-bold text-cake-primary uppercase tracking-wider">Hechos con amor</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
              Los mejores <span className="text-cake-primary">antojitos</span> para tu paladar
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
              En Pasteles Helen preparamos los pasteles más crujientes y deliciosos. ¡Sabor casero que te encantará!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={openWhatsApp}
                className="btn-3d btn-pink text-lg group"
              >
                ¡Quiero el mío ahora!
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`} 
                    className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                    alt="Customer"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <p className="text-sm text-slate-500 font-medium">
                <span className="text-slate-900 font-bold">+500</span> clientes felices esta semana
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 floating">
              <img 
                src="https://i.ibb.co/nqFc2HKF/deli.jpg" 
                alt="Pastel Helen" 
                className="w-full aspect-square object-cover rounded-[3rem] shadow-2xl border-8 border-white"
                referrerPolicy="no-referrer"
              />
              {/* Floating Badges */}
              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border-2 border-pink-50 flex items-center gap-3 animate-bounce">
                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white">
                  <Star fill="white" size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Calificación</p>
                  <p className="text-sm font-bold text-slate-900">5.0 Estrellas</p>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border-2 border-blue-50 flex items-center gap-3">
                <div className="w-10 h-10 bg-pastel-blue rounded-full flex items-center justify-center text-white">
                  <Heart fill="white" size={20} className="text-cake-primary" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Hecho a mano</p>
                  <p className="text-sm font-bold text-slate-900">100% Artesanal</p>
                </div>
              </div>
            </div>
            {/* Background blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-pastel-pink/30 rounded-full blur-3xl -z-0" />
          </motion.div>
        </div>
      </section>


      {/* Why Us */}
      <section id="nosotros" className="py-24 px-6 bg-[#FFF5F7]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="cute-card p-6 bg-white aspect-square flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 bg-pastel-pink rounded-2xl flex items-center justify-center text-cake-primary mb-4">
                    <Heart fill="currentColor" />
                  </div>
                  <h4 className="font-bold text-slate-900">Ingredientes Premium</h4>
                </div>
                <div className="cute-card p-6 bg-white aspect-square flex flex-col items-center justify-center text-center translate-x-4">
                  <div className="w-12 h-12 bg-pastel-blue rounded-2xl flex items-center justify-center text-blue-500 mb-4">
                    <Clock />
                  </div>
                  <h4 className="font-bold text-slate-900">Entrega Puntual</h4>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="cute-card p-6 bg-white aspect-square flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 bg-pastel-yellow rounded-2xl flex items-center justify-center text-yellow-600 mb-4">
                    <Star fill="currentColor" />
                  </div>
                  <h4 className="font-bold text-slate-900">Diseños Únicos</h4>
                </div>
                <div className="cute-card p-6 bg-white aspect-square flex flex-col items-center justify-center text-center translate-x-4">
                  <div className="w-12 h-12 bg-pastel-purple rounded-2xl flex items-center justify-center text-purple-500 mb-4">
                    <MapPin />
                  </div>
                  <h4 className="font-bold text-slate-900">Local Céntrico</h4>
                </div>
              </div>
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
              ¿Por qué elegir <span className="text-cake-primary">Pasteles Helen</span>?
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              No solo vendemos comida, entregamos tradición y sabor en cada bocado. Nuestras arepas y pasteles son famosos por su toque único.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "Personalización total a tu gusto",
                "Sabor casero con técnica profesional",
                "Atención personalizada por WhatsApp",
                "Empaques hermosos listos para regalo"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <ChevronRight size={14} strokeWidth={3} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <button 
              onClick={openWhatsApp}
              className="btn-3d btn-pink"
            >
              Conoce nuestra historia
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            whileInView={{ scale: [0.9, 1.02, 1] }}
            className="bg-cake-primary rounded-[3rem] p-12 text-center text-white relative overflow-hidden shadow-2xl"
          >
            {/* Decorative circles */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/10 rounded-full" />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-black/5 rounded-full" />
            
            <div className="relative z-10">
              <h2 className="font-display text-4xl md:text-6xl font-extrabold mb-6">
                ¡No te quedes sin el tuyo!
              </h2>
              <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                Las reservas para este fin de semana se agotan rápido. Mándanos un mensaje y asegura tu pastel ideal ahora mismo.
              </p>
              <button 
                onClick={openWhatsApp}
                className="btn-3d btn-whatsapp text-xl px-10 py-5"
              >
                <MessageCircle className="mr-3" />
                Reservar por WhatsApp
              </button>
              <p className="mt-6 text-sm font-medium opacity-80">
                Respuesta inmediata en menos de 10 minutos ⚡
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-cake-primary rounded-full flex items-center justify-center text-white shadow-sm">
                  <Cake size={24} />
                </div>
                <span className="font-display text-2xl font-bold text-cake-primary tracking-tight">
                  Helen
                </span>
              </div>
              <p className="text-slate-500 max-w-sm mb-8">
                Llevando el sabor de la tradición a tu mesa. Las mejores pasteles que podria comer EN EL COLEGIO.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:text-cake-primary hover:bg-pink-50 transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:text-cake-primary hover:bg-pink-50 transition-all">
                  <Facebook size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-display text-lg font-bold text-slate-900 mb-6">Enlaces</h4>
              <ul className="space-y-4 text-slate-500 font-medium">
                <li><a href="#inicio" className="hover:text-cake-primary transition-colors">Inicio</a></li>
                <li><a href="#nosotros" className="hover:text-cake-primary transition-colors">Sobre Nosotros</a></li>
                <li><a href="#" className="hover:text-cake-primary transition-colors">Preguntas Frecuentes</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-display text-lg font-bold text-slate-900 mb-6">Contacto</h4>
              <ul className="space-y-4 text-slate-500 font-medium">
                <li className="flex items-center gap-3">
                  <MapPin size={18} className="text-cake-primary" />
                  EN EL COLEGIO
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle size={18} className="text-cake-primary" />
                  +57 312 5624737
                </li>
                <li className="flex items-center gap-3">
                  <Clock size={18} className="text-cake-primary" />
                  TODOS LOS DIASS
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-100 pt-8 text-center text-slate-400 text-sm font-medium">
            <p>© 2026 Pasteles Helen. Todos los derechos reservados. Hecho con 💖</p>
          </div>
        </div>
      </footer>
    </div>
  );
}