import { MessageCircle, User } from "lucide-react";
import biancaPhoto from "@assets/image_1753328615765.png";
import Captura_de_tela_2025_07_23_201402 from "@assets/Captura de tela 2025-07-23 201402.png";

export default function Hero() {
  return (
    <section id="inicio" className="min-h-screen pt-20 pb-16 relative overflow-hidden bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))]/50 to-[hsl(var(--warm-brown))]/10">
      {/* Animated Background Waves */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute bottom-0 left-0 w-full h-96 opacity-30"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="wave-gradient-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--soft-beige))" stopOpacity="0.4" />
              <stop offset="50%" stopColor="hsl(var(--cream))" stopOpacity="0.6" />
              <stop offset="100%" stopColor="hsl(var(--warm-brown))" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            fill="url(#wave-gradient-1)"
            d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            className="animate-wave-slow"
          />
        </svg>
        
        <svg
          className="absolute bottom-0 left-0 w-full h-80 opacity-25"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="wave-gradient-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--cream))" stopOpacity="0.5" />
              <stop offset="50%" stopColor="hsl(var(--soft-beige))" stopOpacity="0.3" />
              <stop offset="100%" stopColor="hsl(var(--light-gold))" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <path
            fill="url(#wave-gradient-2)"
            d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,181.3C1248,181,1344,235,1392,261.3L1440,288L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            className="animate-wave-medium"
          />
        </svg>
        
        <svg
          className="absolute bottom-0 left-0 w-full h-64 opacity-20"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="wave-gradient-3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--light-gold))" stopOpacity="0.3" />
              <stop offset="50%" stopColor="hsl(var(--soft-beige))" stopOpacity="0.5" />
              <stop offset="100%" stopColor="hsl(var(--cream))" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            fill="url(#wave-gradient-3)"
            d="M0,160L48,170.7C96,181,192,203,288,197.3C384,192,480,160,576,154.7C672,149,768,171,864,192C960,213,1056,235,1152,229.3C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            className="animate-wave-fast"
          />
        </svg>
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