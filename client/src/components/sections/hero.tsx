import { MessageCircle, User, Calendar } from "lucide-react";
import biancaPhoto from "@assets/image_1753310861101.png";
import Captura_de_tela_2025_07_23_201402 from "@assets/Captura de tela 2025-07-23 201402.png";

export default function Hero() {
  return (
    <section id="inicio" className="min-h-screen pt-20 pb-16 relative overflow-hidden bg-white">
      {/* Subtle Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="aurora-bg animate-aurora"></div>
        </div>
        {/* Organic background shapes */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-[hsl(var(--warm-brown))]/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[hsl(var(--light-gold))]/15 rounded-full blur-2xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[hsl(var(--dark-brown))]/10 rounded-full blur-xl animate-bounce"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[hsl(var(--dark-brown))] leading-tight mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Direito <span className="text-[hsl(var(--warm-brown))]">humano</span> e <span className="text-[hsl(var(--light-gold))]">acolhimento</span> em cada caso
            </h1>
            <p className="text-lg md:text-xl text-[hsl(var(--dark-brown))]/80 mb-8 leading-relaxed max-w-2xl">
              Sou <strong>Bianca Weber</strong>, advogada especialista em Direito de Família e Inventário. Ofereço um atendimento próximo, moderno e humanizado para resolver suas questões jurídicas com segurança e tranquilidade.
            </p>
            <div className="flex flex-col gap-4 justify-center lg:justify-start">
              {/* Primary CTA - Consulta */}
              <a 
                href="https://wa.me/5511952442436?text=Olá! Gostaria de agendar uma consulta para conversar sobre meu caso." 
                className="bg-gradient-to-r from-[#5c4a3d] to-[#7d6047] text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center justify-center group relative overflow-hidden shadow-lg"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'white !important' }}
              >
                <Calendar className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform duration-300 relative z-10" style={{ color: 'white' }} />
                <span className="relative z-10" style={{ color: 'white' }}>Agendar Consulta</span>
              </a>
              
              {/* Secondary CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://wa.me/5511952442436" 
                  className="bg-[#a8b67c] px-8 py-4 rounded-full font-semibold hover:bg-[#95a366] hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center justify-center text-[#5c4a3d] group"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#5c4a3d' }}
                >
                  <MessageCircle className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" style={{ color: '#5c4a3d' }} />
                  <span style={{ color: '#5c4a3d' }}>Fale comigo</span>
                </a>
                <a 
                  href="#sobre" 
                  className="border-2 border-[#7d6047] text-[#7d6047] px-8 py-4 rounded-full font-semibold hover:bg-[#7d6047] hover:text-white hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center justify-center group"
                  style={{ color: '#7d6047', borderColor: '#7d6047' }}
                >
                  <User className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" style={{ color: '#7d6047' }} />
                  <span style={{ color: '#7d6047' }}>Conhecer Bianca</span>
                </a>
              </div>
            </div>
          </div>

          {/* Photo */}
          <div className="relative lg:order-2">
            <div className="relative mx-auto max-w-md lg:max-w-lg">
              {/* Background decoration */}
              <div className="absolute -inset-4 bg-gradient-to-r from-[hsl(var(--light-gold))]/30 via-[hsl(var(--warm-brown))]/20 to-[hsl(var(--soft-green))]/30 rounded-3xl blur-lg animate-pulse"></div>
              
              {/* Photo container */}
              <div className="relative bg-white rounded-3xl p-4 shadow-2xl floating-element">
                <img 
                  src={biancaPhoto} 
                  alt="Bianca Weber - Advogada especialista em Direito de Família e Inventário"
                  className="w-full h-auto rounded-2xl shadow-lg"
                />
                
                {/* Floating elements */}
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-[hsl(var(--light-gold))] rounded-full shadow-lg floating-element"></div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-[hsl(var(--soft-green))] rounded-full shadow-lg floating-element" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute top-1/2 -right-6 w-4 h-4 bg-[hsl(var(--warm-brown))] rounded-full shadow-lg floating-element" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}