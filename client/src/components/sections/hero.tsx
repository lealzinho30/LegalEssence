import { MessageCircle, User, Calendar } from "lucide-react";
import biancaPhoto from "@assets/image_1753310861101.png";

import Captura_de_tela_2025_07_23_201402 from "@assets/Captura de tela 2025-07-23 201402.png";

export default function Hero() {
  return (
    <section id="inicio" className="pt-20 min-h-screen gradient-bg relative overflow-hidden">
      {/* Organic background shapes */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-[hsl(var(--soft-beige))]/30 organic-shape opacity-60"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-[hsl(var(--soft-green))]/20 organic-shape opacity-40"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[hsl(var(--light-gold))]/10 organic-shape opacity-30"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[hsl(var(--dark-brown))] leading-tight mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Direito humano e acolhimento em cada caso
            </h1>
            <p className="text-lg md:text-xl text-[hsl(var(--dark-brown))]/80 mb-8 leading-relaxed">
              Especialista em Direito de Família e Inventário, oferecendo um atendimento próximo, moderno e humanizado para resolver suas questões jurídicas com tranquilidade.
            </p>
            <div className="flex flex-col gap-4 justify-center lg:justify-start">
              {/* Primary CTA - Consulta */}
              <a 
                href="https://wa.me/5511952442436?text=Olá! Gostaria de agendar uma consulta para conversar sobre meu caso." 
                className="bg-gradient-to-r from-[hsl(var(--warm-brown))] to-[hsl(var(--dark-brown))] text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center justify-center group relative overflow-hidden"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-[#645347]"></div>
                <Calendar className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform duration-300 relative z-10" />
                <span className="relative z-10 text-[#312221]">Agendar Consulta</span>
              </a>
              
              {/* Secondary CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://wa.me/5511952442436" 
                  className="bg-[hsl(var(--soft-green))] px-8 py-4 rounded-full font-semibold hover:bg-[hsl(var(--soft-green))]/90 hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center justify-center text-[#5c4a3d] group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                  Fale comigo
                </a>
                <a 
                  href="#sobre" 
                  className="border-2 border-[hsl(var(--warm-brown))] text-[hsl(var(--warm-brown))] px-8 py-4 rounded-full font-semibold hover:bg-[hsl(var(--warm-brown))] hover:text-white hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center justify-center group"
                >
                  <User className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                  Conhecer Bianca
                </a>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative group floating-element">
            <div className="relative z-10 transition-transform duration-500 hover:scale-105">
              <img 
                src={Captura_de_tela_2025_07_23_201402} 
                alt="Bianca Weber em ambiente acolhedor" 
                className="w-full rounded-3xl shadow-2xl hover:shadow-3xl transition-shadow duration-500"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[hsl(var(--light-gold))]/20 rounded-full group-hover:scale-125 transition-transform duration-500 group-hover:bg-[hsl(var(--light-gold))]/30 pulse-soft"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[hsl(var(--soft-green))]/20 rounded-full group-hover:scale-125 transition-transform duration-500 group-hover:bg-[hsl(var(--soft-green))]/30 pulse-soft"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
