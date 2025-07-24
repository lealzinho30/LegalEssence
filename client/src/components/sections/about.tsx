import { Heart, MessageSquare, Zap } from "lucide-react";
import biancaPhoto from "@assets/image_1753310861101.png";

export default function About() {
  return (
    <section id="sobre" className="py-20 warm-gradient relative overflow-hidden">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating Particles */}
        <div className="absolute top-20 left-10 w-3 h-3 bg-[hsl(var(--light-gold))]/30 rounded-full animate-float-slow"></div>
        <div className="absolute top-40 right-20 w-2 h-2 bg-[hsl(var(--warm-brown))]/40 rounded-full animate-float-medium"></div>
        <div className="absolute bottom-40 left-20 w-4 h-4 bg-[hsl(var(--soft-green))]/25 rounded-full animate-float-fast"></div>
        <div className="absolute bottom-20 right-40 w-2 h-2 bg-[hsl(var(--rose-gold))]/35 rounded-full animate-float-slow"></div>
        <div className="absolute top-60 left-40 w-3 h-3 bg-[hsl(var(--deep-gold))]/30 rounded-full animate-float-medium"></div>
        
        {/* Geometric Shapes */}
        <div className="absolute top-32 right-16 w-8 h-8 border border-[hsl(var(--warm-brown))]/20 rotate-45 animate-rotate-slow"></div>
        <div className="absolute bottom-32 left-16 w-6 h-6 border border-[hsl(var(--light-gold))]/25 animate-pulse-gentle"></div>
        <div className="absolute top-1/2 right-32 w-5 h-5 bg-[hsl(var(--soft-green))]/15 transform rotate-12 animate-wiggle"></div>
        
        {/* Gradient Orbs */}
        <div className="absolute top-16 left-1/4 w-32 h-32 bg-gradient-to-br from-[hsl(var(--light-gold))]/10 to-[hsl(var(--warm-brown))]/15 rounded-full blur-xl animate-pulse-slow"></div>
        <div className="absolute bottom-16 right-1/4 w-24 h-24 bg-gradient-to-br from-[hsl(var(--soft-green))]/10 to-[hsl(var(--rose-gold))]/15 rounded-full blur-lg animate-float-medium"></div>
        
        {/* Dynamic Lines */}
        <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[hsl(var(--warm-brown))]/20 to-transparent animate-shimmer"></div>
        <div className="absolute bottom-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[hsl(var(--light-gold))]/20 to-transparent animate-shimmer-reverse"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"></div>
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
              Sobre Bianca Weber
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

        {/* Family Values Section */}
        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Family Image 1 */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 group">
            <div className="aspect-video bg-gradient-to-br from-[hsl(var(--warm-brown))]/20 to-[hsl(var(--light-gold))]/20 flex items-center justify-center">
              <svg className="w-24 h-24 text-[hsl(var(--warm-brown))]/60" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zM4 18v-6h2.5l6 6H4zm16.5-9.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm-2.5 6c-.28 0-.5.22-.5.5s.22.5.5.5.5-.22.5-.5-.22-.5-.5-.5zm-9-1c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/>
                <path d="M12 12c0 .55-.45 1-1 1s-1-.45-1-1 .45-1 1-1 1 .45 1 1zm6-8c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1z"/>
              </svg>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/30 transition-all duration-500"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="font-semibold text-sm">Unindo famílias</h4>
            </div>
          </div>

          {/* Family Image 2 */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 group">
            <div className="aspect-video bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
              <svg className="w-24 h-24 text-green-600/60" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12c1.93 0 3.5-1.57 3.5-3.5S10.93 5 9 5 5.5 6.57 5.5 8.5 7.07 12 9 12zm0-5c.83 0 1.5.67 1.5 1.5S9.83 10 9 10s-1.5-.67-1.5-1.5S8.17 7 9 7zm6.5 2c.83 0 1.5-.67 1.5-1.5S16.33 7 15.5 7 14 7.67 14 8.5s.67 1.5 1.5 1.5zm1.5 2c-1.83 0-5.5.92-5.5 2.75V19h11v-4.25c0-1.83-3.67-2.75-5.5-2.75zm-8.5 0c-.17 0-.36.01-.57.03.54.62.97 1.42.97 2.22V19H3v-4.25C3 12.92 6.67 12 8.5 12z"/>
              </svg>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/30 transition-all duration-500"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="font-semibold text-sm">Protegendo direitos</h4>
            </div>
          </div>

          {/* Family Image 3 */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 group md:col-span-2 lg:col-span-1">
            <div className="aspect-video bg-gradient-to-br from-rose-100 to-pink-100 flex items-center justify-center">
              <svg className="w-24 h-24 text-rose-600/60" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/30 transition-all duration-500"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="font-semibold text-sm">Cuidando com amor</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
