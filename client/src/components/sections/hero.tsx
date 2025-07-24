import { MessageCircle, User, Calendar } from "lucide-react";
import biancaPhoto from "@assets/image_1753310861101.png";
import Captura_de_tela_2025_07_23_201402 from "@assets/Captura de tela 2025-07-23 201402.png";

export default function Hero() {
  return (
    <section id="inicio" className="min-h-screen pt-20 pb-16 relative overflow-hidden bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))]/50 to-[hsl(var(--warm-brown))]/10">
      {/* Advanced Animated Background System */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Aurora Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="aurora-bg animate-aurora"></div>
        </div>
        
        {/* Floating Particle System */}
        <div className="particle-system">
          <div className="particle particle-1" style={{ left: '10%', animationDelay: '0s' }}></div>
          <div className="particle particle-2" style={{ left: '20%', animationDelay: '2s' }}></div>
          <div className="particle particle-3" style={{ left: '30%', animationDelay: '4s' }}></div>
          <div className="particle particle-1" style={{ left: '70%', animationDelay: '1s' }}></div>
          <div className="particle particle-2" style={{ left: '80%', animationDelay: '3s' }}></div>
          <div className="particle particle-3" style={{ left: '90%', animationDelay: '5s' }}></div>
        </div>
        
        {/* Organic Gradient Orbs */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-radial from-[hsl(var(--warm-brown))]/15 to-transparent rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-radial from-[hsl(var(--light-gold))]/15 to-transparent rounded-full blur-2xl animate-float-medium"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-[hsl(var(--dark-brown))]/10 to-transparent rounded-full blur-xl animate-pulse-gentle"></div>
        
        {/* Geometric Elements */}
        <div className="absolute top-1/4 left-1/4 w-12 h-12 border-2 border-[hsl(var(--warm-brown))]/20 rotate-45 animate-rotate-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-8 h-8 bg-[hsl(var(--light-gold))]/20 rounded-full animate-bounce-gentle"></div>
        <div className="absolute top-3/4 left-3/4 w-10 h-10 border border-[hsl(var(--soft-green))]/25 animate-wiggle"></div>
        
        {/* Dynamic Wave Patterns */}
        <div className="absolute top-1/3 left-0 w-full h-2 bg-gradient-to-r from-transparent via-[hsl(var(--warm-brown))]/10 to-transparent animate-shimmer"></div>
        <div className="absolute bottom-1/3 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[hsl(var(--light-gold))]/15 to-transparent animate-shimmer-reverse"></div>
        
        {/* Subtle Grid Overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--warm-brown)) 1px, transparent 0)`,
          backgroundSize: '30px 30px'
        }}></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          {/* Content */}
          <div className="text-center lg:text-left animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[hsl(var(--dark-brown))] leading-tight mb-6 animate-slide-in-left" style={{ fontFamily: 'Playfair Display, serif' }}>
              Soluções jurídicas com o <span className="text-[hsl(var(--warm-brown))] relative">
                cuidado
                <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-[hsl(var(--light-gold))]/30 to-[hsl(var(--warm-brown))]/30 rounded-full"></div>
              </span> que você merece
            </h1>
            <p className="text-lg md:text-xl text-[hsl(var(--dark-brown))]/80 mb-8 leading-relaxed max-w-2xl animate-slide-in-right animate-delay-300">
              Sou <strong>Bianca Weber</strong>, advogada de Direito de Família e Inventário. Acredito em um atendimento próximo e humano para que cada cliente se sinta seguro e bem orientado.
            </p>
            <div className="flex flex-col gap-4 justify-center lg:justify-start animate-fade-in-up animate-delay-600">
              {/* Primary CTA - WhatsApp */}
              <a 
                href="https://wa.me/5511952442436" 
                className="bg-gradient-to-r from-[hsl(var(--dark-brown))] to-[hsl(var(--warm-brown))] text-white px-12 py-6 rounded-full font-bold text-xl hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center justify-center group relative overflow-hidden shadow-xl hover:from-[hsl(var(--warm-brown))] hover:to-[hsl(var(--dark-brown))]"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#5c4a3d]"></div>
                <MessageCircle className="mr-3 h-7 w-7 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 relative z-10" />
                <span className="relative z-10">Fale comigo</span>
              </a>
              
              {/* Secondary CTA */}
              <a 
                href="https://wa.me/5511952442436?text=Olá! Gostaria de agendar uma consulta para conversar sobre meu caso." 
                className="border-2 border-[hsl(var(--warm-brown))] text-[hsl(var(--dark-brown))] bg-white/80 backdrop-blur-sm px-10 py-5 rounded-full font-semibold text-lg hover:bg-[hsl(var(--warm-brown))] hover:text-white hover:scale-105 hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Calendar className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                Agende sua Consulta
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="relative lg:order-2 animate-fade-in-right animate-delay-300">
            <div className="relative mx-auto max-w-md lg:max-w-lg">
              {/* Enhanced Background decoration */}
              <div className="absolute -inset-8 bg-gradient-to-br from-[hsl(var(--light-gold))]/20 via-[hsl(var(--warm-brown))]/15 to-[hsl(var(--soft-green))]/25 rounded-3xl blur-2xl animate-pulse-slow"></div>
              <div className="absolute -inset-4 bg-gradient-to-tr from-[hsl(var(--dark-brown))]/10 via-transparent to-[hsl(var(--light-gold))]/15 rounded-3xl blur-xl"></div>
              
              {/* Photo container with organic shapes */}
              <div className="relative bg-gradient-to-br from-white via-white to-[hsl(var(--cream))]/80 rounded-3xl p-4 shadow-2xl floating-element border border-[hsl(var(--warm-brown))]/10">
                <div className="relative overflow-hidden rounded-2xl">
                  {/* Subtle overlay gradient for image depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--warm-brown))]/5 via-transparent to-[hsl(var(--light-gold))]/5 z-10 rounded-2xl"></div>
                  
                  <img 
                    src={biancaPhoto} 
                    alt="Bianca Weber - Advogada especialista em Direito de Família e Inventário"
                    className="w-full h-auto rounded-2xl shadow-lg hover:scale-105 transition-transform duration-700"
                  />
                </div>
                
                {/* Enhanced floating elements */}
                <div className="absolute -top-6 -left-6 w-12 h-12 bg-gradient-to-br from-[hsl(var(--light-gold))] to-[hsl(var(--warm-brown))] rounded-full shadow-xl floating-element flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-10 h-10 bg-gradient-to-br from-[hsl(var(--soft-green))] to-[hsl(var(--light-gold))] rounded-full shadow-xl floating-element" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute top-1/4 -right-8 w-6 h-6 bg-gradient-to-br from-[hsl(var(--warm-brown))] to-[hsl(var(--dark-brown))] rounded-full shadow-xl floating-element" style={{ animationDelay: '1s' }}></div>
                
                {/* Trust badge */}
                <div className="absolute top-6 -left-4 bg-white rounded-full px-4 py-2 shadow-xl border border-[hsl(var(--warm-brown))]/20 floating-element" style={{ animationDelay: '1.5s' }}>
                  <span className="text-xs font-bold text-[hsl(var(--dark-brown))]">OAB/SP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}