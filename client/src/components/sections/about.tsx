import { Heart, MessageSquare, Zap } from "lucide-react";
import biancaPhoto from "@assets/image_1753328615765.png";
import { AnimatedText, AnimatedCounter } from "@/components/ui/animated-text";
import { ParallaxBackground, FloatingElement } from "@/components/ui/parallax-container";

export default function About() {
  return (
    <section id="sobre" className="py-20 relative overflow-hidden">
      {/* Parallax Background */}
      <ParallaxBackground speed={0.2} className="absolute inset-0">
        <div className="bg-gradient-to-br from-[hsl(var(--soft-beige))]/60 via-[hsl(var(--cream))]/80 to-[hsl(var(--light-gold))]/20 animate-gradient-shift h-full"></div>
      </ParallaxBackground>
      
      {/* Floating elements with parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <FloatingElement speed={0.3} className="absolute top-1/4 right-1/6">
          <div className="w-20 h-20 bg-gradient-to-br from-[hsl(var(--warm-brown))]/8 to-[hsl(var(--light-gold))]/5 rounded-full blur-lg animate-float-gentle-2"></div>
        </FloatingElement>
        <FloatingElement speed={0.1} className="absolute bottom-1/3 left-1/5">
          <div className="w-16 h-16 bg-gradient-to-tl from-[hsl(var(--rose-gold))]/10 to-[hsl(var(--sage-green))]/6 rounded-full blur-xl animate-float-gentle"></div>
        </FloatingElement>
        <FloatingElement speed={0.4} className="absolute top-1/6 left-1/2">
          <div className="w-2 h-2 bg-[hsl(var(--warm-brown))]/15 rounded-full animate-pulse-subtle"></div>
        </FloatingElement>
        <FloatingElement speed={0.2} className="absolute bottom-1/4 right-1/3">
          <div className="w-1 h-1 bg-[hsl(var(--light-gold))]/20 rounded-full animate-fade-in-out"></div>
        </FloatingElement>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <div className="relative group floating-element">
            <img 
              src={biancaPhoto} 
              alt="Bianca Weber" 
              className="w-full rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105"
            />
            
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--dark-brown))] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              <AnimatedText 
                text="Sobre Bianca Weber" 
                type="slideInWords"
                delay={200}
              />
            </h2>
            <div className="space-y-6 text-lg text-[hsl(var(--dark-brown))]/80">
              <p>
                Sou uma advogada jovem e apaixonada pelo Direito de Família e Inventário, com uma abordagem que vai além do tradicional. Acredito que questões jurídicas familiares precisam ser tratadas com sensibilidade, proximidade e clareza.
              </p>
              <p>
                Minha missão é oferecer um atendimento humanizado, onde você se sinta acolhido e compreendido em cada etapa do processo. Uso uma linguagem simples e direta, sem complicações desnecessárias.
              </p>
              <p>
                Com formação sólida e experiência em casos diversos, trago energia, flexibilidade e modernidade para resolver suas questões jurídicas de forma eficiente e tranquila.
              </p>
            </div>

            {/* Values */}
            <div className="mt-10 grid sm:grid-cols-3 gap-6">
              <div className="text-center group cursor-pointer">
                <div className="w-16 h-16 bg-[hsl(var(--soft-beige))] rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-[hsl(var(--warm-brown))]/10 hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
                  <Heart className="text-[hsl(var(--warm-brown))] h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-semibold text-[hsl(var(--dark-brown))] mb-2">Humanização</h3>
                <p className="text-sm text-[hsl(var(--dark-brown))]/70">Atendimento próximo e empático</p>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="w-16 h-16 bg-[hsl(var(--soft-beige))] rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-[hsl(var(--warm-brown))]/10 hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
                  <MessageSquare className="text-[hsl(var(--warm-brown))] h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-semibold text-[hsl(var(--dark-brown))] mb-2">Clareza</h3>
                <p className="text-sm text-[hsl(var(--dark-brown))]/70">Linguagem simples e direta</p>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="w-16 h-16 bg-[hsl(var(--soft-beige))] rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-[hsl(var(--warm-brown))]/10 hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
                  <Zap className="text-[hsl(var(--warm-brown))] h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-semibold text-[hsl(var(--dark-brown))] mb-2">Modernidade</h3>
                <p className="text-sm text-[hsl(var(--dark-brown))]/70">Abordagem jovem e inovadora</p>
              </div>
            </div>
          </div>
        </div>

        
      </div>
    </section>
  );
}
