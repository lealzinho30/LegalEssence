import { MessageCircle, User, Heart, Shield, Handshake } from "lucide-react";
import biancaPhoto from "@assets/image_1753328615765.png";
import Captura_de_tela_2025_07_23_201402 from "@assets/Captura de tela 2025-07-23 201402.png";

export default function Hero() {
  return (
    <section id="inicio" className="min-h-screen pt-16 pb-12 sm:pt-20 sm:pb-20 relative overflow-hidden">
      {/* Warm Background that matches site */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))] to-[hsl(var(--warm-brown))]/20"></div>
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(45deg, transparent 35%, rgba(139,69,19,0.1) 35%, rgba(139,69,19,0.1) 65%, transparent 65%),
            linear-gradient(-45deg, transparent 35%, rgba(160,82,45,0.08) 35%, rgba(160,82,45,0.08) 65%, transparent 65%)
          `,
          backgroundSize: '80px 80px, 80px 80px',
          backgroundPosition: '0 0, 40px 40px'
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Content */}
        <div className="pt-8 sm:pt-12 md:pt-16 pb-8 sm:pb-12 md:pb-16 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-7xl font-bold leading-tight mb-4 sm:mb-6 md:mb-8 title-animate title-shadow" style={{ fontFamily: 'Playfair Display, serif' }}>
            <span className="title-gradient">Advogada especialista em</span><br />
            <span className="title-gradient text-3xl sm:text-4xl md:text-6xl lg:text-8xl">Direito de Família</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[hsl(var(--dark-brown))]/80 mb-6 sm:mb-8 md:mb-12 max-w-4xl mx-auto leading-relaxed subtitle-enhance px-4">
            Soluções jurídicas humanizadas com atendimento próximo e cuidadoso para cada cliente
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-12 sm:mb-16 md:mb-20 px-4">
            <button
              onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-[#8B4513] text-white text-base sm:text-lg font-semibold rounded-xl hover:bg-[#7A3E12] transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              FALE CONOSCO
            </button>
            <button
              onClick={() => document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-transparent border-2 border-[hsl(var(--warm-brown))] text-[hsl(var(--warm-brown))] text-base sm:text-lg font-semibold rounded-xl hover:bg-[hsl(var(--warm-brown))] hover:text-white transform hover:scale-105 transition-all duration-300"
            >
              SAIBA MAIS
            </button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto px-4">
          {/* Card 1 */}
          <div className="text-center group bg-white/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-0 md:bg-transparent">
            <div className="bg-[hsl(var(--warm-brown))]/20 backdrop-blur-sm rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-[hsl(var(--warm-brown))]/30 transition-all duration-300">
              <Handshake className="w-8 h-8 sm:w-10 sm:h-10 text-[hsl(var(--warm-brown))]" />
            </div>
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-[hsl(var(--dark-brown))] mb-2 sm:mb-3">Atendimento personalizado</h3>
            <p className="text-xs sm:text-sm md:text-base text-[hsl(var(--dark-brown))]/70 leading-relaxed">Cada caso é único e merece atenção especial e cuidadosa</p>
          </div>

          {/* Card 2 */}
          <div className="text-center group bg-white/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-0 md:bg-transparent">
            <div className="bg-[hsl(var(--warm-brown))]/20 backdrop-blur-sm rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-[hsl(var(--warm-brown))]/30 transition-all duration-300">
              <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-[hsl(var(--warm-brown))]" />
            </div>
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-[hsl(var(--dark-brown))] mb-2 sm:mb-3">Experiência comprovada</h3>
            <p className="text-xs sm:text-sm md:text-base text-[hsl(var(--dark-brown))]/70 leading-relaxed">Anos de experiência em Direito de Família e Inventário</p>
          </div>

          {/* Card 3 */}
          <div className="text-center group bg-white/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-0 md:bg-transparent">
            <div className="bg-[hsl(var(--warm-brown))]/20 backdrop-blur-sm rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-[hsl(var(--warm-brown))]/30 transition-all duration-300">
              <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-[hsl(var(--warm-brown))]" />
            </div>
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-[hsl(var(--dark-brown))] mb-2 sm:mb-3">Abordagem humanizada</h3>
            <p className="text-xs sm:text-sm md:text-base text-[hsl(var(--dark-brown))]/70 leading-relaxed">Cuidado e atenção em cada etapa do processo jurídico</p>
          </div>
        </div>
      </div>
    </section>
  );
}