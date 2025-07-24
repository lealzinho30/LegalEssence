import { MessageCircle, User } from "lucide-react";
import biancaPhoto from "@assets/image_1753328615765.png";
import Captura_de_tela_2025_07_23_201402 from "@assets/Captura de tela 2025-07-23 201402.png";
import { AnimatedText } from "@/components/ui/animated-text";
import { ParallaxBackground, FloatingElement } from "@/components/ui/parallax-container";

export default function Hero() {
  return (
    <section id="inicio" className="min-h-screen pt-20 pb-16 relative overflow-hidden">
      {/* Parallax Background */}
      <ParallaxBackground speed={0.3} className="absolute inset-0">
        <div className="animate-gradient-shift bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))]/40 via-[hsl(var(--light-gold))]/20 to-[hsl(var(--warm-brown))]/15 h-full"></div>
      </ParallaxBackground>
      
      {/* Floating Geometric Elements with Parallax */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large floating circles with different parallax speeds */}
        <FloatingElement speed={0.2} className="absolute top-1/4 left-1/4">
          <div className="w-32 h-32 bg-gradient-to-br from-[hsl(var(--light-gold))]/10 to-[hsl(var(--warm-brown))]/5 rounded-full blur-xl animate-float-gentle"></div>
        </FloatingElement>
        <FloatingElement speed={0.4} className="absolute top-3/4 right-1/3">
          <div className="w-48 h-48 bg-gradient-to-tl from-[hsl(var(--soft-beige))]/15 to-[hsl(var(--rose-gold))]/8 rounded-full blur-2xl animate-float-gentle-2"></div>
        </FloatingElement>
        <FloatingElement speed={0.1} className="absolute top-1/2 right-1/4">
          <div className="w-24 h-24 bg-gradient-to-br from-[hsl(var(--sage-green))]/12 to-[hsl(var(--light-gold))]/6 rounded-full blur-lg animate-float-gentle-3"></div>
        </FloatingElement>
        
        {/* Geometric shapes with parallax */}
        <FloatingElement speed={0.3} direction="left" className="absolute top-1/3 right-1/5">
          <div className="w-16 h-16 border border-[hsl(var(--warm-brown))]/10 rotate-45 animate-float-gentle"></div>
        </FloatingElement>
        <FloatingElement speed={0.25} direction="right" className="absolute bottom-1/4 left-1/5">
          <div className="w-12 h-12 bg-[hsl(var(--light-gold))]/8 rotate-12 animate-float-gentle-2"></div>
        </FloatingElement>
        
        {/* Subtle particles with different parallax */}
        <FloatingElement speed={0.15} className="absolute top-1/6 left-1/3">
          <div className="w-2 h-2 bg-[hsl(var(--warm-brown))]/20 rounded-full animate-pulse-subtle"></div>
        </FloatingElement>
        <FloatingElement speed={0.35} className="absolute top-2/3 left-2/3">
          <div className="w-3 h-3 bg-[hsl(var(--light-gold))]/15 rounded-full animate-pulse-subtle"></div>
        </FloatingElement>
        <FloatingElement speed={0.2} className="absolute bottom-1/3 right-1/6">
          <div className="w-1 h-1 bg-[hsl(var(--rose-gold))]/25 rounded-full animate-fade-in-out"></div>
        </FloatingElement>
        <FloatingElement speed={0.4} className="absolute top-1/5 right-2/5">
          <div className="w-2 h-2 bg-[hsl(var(--sage-green))]/20 rounded-full animate-fade-in-out"></div>
        </FloatingElement>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[hsl(var(--dark-brown))] leading-tight mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              <AnimatedText 
                text="Soluções jurídicas com o" 
                type="slideInWords"
                delay={200}
              />
              <span className="text-[hsl(var(--warm-brown))] relative block">
                <AnimatedText 
                  text="cuidado" 
                  type="typewriter"
                  delay={1000}
                  speed={100}
                />
                <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-[hsl(var(--light-gold))]/30 to-[hsl(var(--warm-brown))]/30 rounded-full"></div>
              </span>
              <AnimatedText 
                text="que você merece" 
                type="fadeInWords"
                delay={2500}
              />
            </h1>
            <div className="text-lg md:text-xl text-[hsl(var(--dark-brown))]/80 mb-8 leading-relaxed max-w-2xl">
              <AnimatedText 
                text="Sou Bianca Weber, advogada de Direito de Família e Inventário. Acredito em um atendimento próximo e humano para que cada cliente se sinta seguro e bem orientado."
                type="fadeInWords"
                delay={3500}
              />
            </div>
            <div className="flex flex-col gap-4 justify-center lg:justify-start animate-fade-in-up animate-delay-600">
              {/* Primary CTA - WhatsApp */}
              <a 
                href="#contato" 
                className="bg-[#8B4513] hover:bg-[#A0522D] text-white px-12 py-6 rounded-full font-bold text-xl hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center justify-center group relative overflow-hidden shadow-xl"
              >
                <MessageCircle className="mr-3 h-7 w-7 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 relative z-10" />
                <span className="relative z-10">Fale comigo</span>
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