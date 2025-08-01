import { Heart, MessageSquare, Zap } from "lucide-react";
import biancaPhoto from "@assets/image_1753328615765.png";

export default function About() {
  return (
    <section id="sobre" className="py-24 bg-gradient-to-br from-[hsl(var(--soft-beige))]/60 via-[hsl(var(--cream))]/80 to-[hsl(var(--light-gold))]/20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-32 h-32 bg-[hsl(var(--light-gold))]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-[hsl(var(--warm-brown))]/8 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo */}
          <div className="relative order-2 lg:order-1">
            <img 
              src={biancaPhoto} 
              alt="Bianca Weber" 
              className="w-full max-w-lg mx-auto lg:mx-0 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 title-animate title-shadow title-decor" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="title-gradient">Sobre Bianca Weber</span>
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
            <div className="mt-12 grid sm:grid-cols-3 gap-8">
              <div className="text-center group cursor-pointer">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-[hsl(var(--light-gold))]/20 via-[hsl(var(--warm-brown))]/10 to-[hsl(var(--soft-beige))] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:scale-110 border border-[hsl(var(--warm-brown))]/20">
                    <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--light-gold))]/30 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <Heart className="text-[hsl(var(--warm-brown))] h-8 w-8 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <h3 className="font-bold text-[hsl(var(--dark-brown))] mb-3 text-lg">Humanização</h3>
                <p className="text-[hsl(var(--dark-brown))]/80 leading-relaxed">Atendimento próximo e empático</p>
              </div>
              
              <div className="text-center group cursor-pointer">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-[hsl(var(--sage-green))]/20 via-[hsl(var(--soft-green))]/10 to-[hsl(var(--soft-beige))] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:scale-110 border border-[hsl(var(--warm-brown))]/20">
                    <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--soft-green))]/30 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <MessageSquare className="text-[hsl(var(--warm-brown))] h-8 w-8 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <h3 className="font-bold text-[hsl(var(--dark-brown))] mb-3 text-lg">Clareza</h3>
                <p className="text-[hsl(var(--dark-brown))]/80 leading-relaxed">Linguagem simples e direta</p>
              </div>
              
              <div className="text-center group cursor-pointer">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-[hsl(var(--rose-gold))]/20 via-[hsl(var(--warm-brown))]/10 to-[hsl(var(--soft-beige))] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:scale-110 border border-[hsl(var(--warm-brown))]/20">
                    <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--warm-brown))]/30 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <Zap className="text-[hsl(var(--warm-brown))] h-8 w-8 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <h3 className="font-bold text-[hsl(var(--dark-brown))] mb-3 text-lg">Modernidade</h3>
                <p className="text-[hsl(var(--dark-brown))]/80 leading-relaxed">Abordagem jovem e inovadora</p>
              </div>
            </div>
          </div>
        </div>

        
      </div>
    </section>
  );
}
