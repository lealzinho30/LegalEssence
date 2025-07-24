import { Home, Monitor, MessageSquare, Clock, Zap, Smartphone, Handshake, Video, MessageCircle, Heart, Star, Shield, Users } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import biancaPhoto from "@assets/image_1753328615765.png";
import googleMeetLogo from "@assets/image_1753327066893.png";
import clockIcon from "@assets/image_1753327263844.png";
import { AnimatedText, AnimatedCounter } from "@/components/ui/animated-text";
import { ParallaxBackground, FloatingElement } from "@/components/ui/parallax-container";

export default function MyWay() {
  return (
    <section id="atendimento" className="py-20 relative overflow-hidden">
      {/* Parallax Background */}
      <ParallaxBackground speed={0.25} className="absolute inset-0">
        <div className="bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))]/40 via-[hsl(var(--warm-brown))]/8 to-[hsl(var(--light-gold))]/15 animate-gradient-shift h-full"></div>
      </ParallaxBackground>
      
      {/* Floating elements with parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <FloatingElement speed={0.2} className="absolute top-1/5 left-1/6">
          <div className="w-24 h-24 bg-gradient-to-br from-[hsl(var(--sage-green))]/10 to-[hsl(var(--warm-brown))]/6 rounded-full blur-2xl animate-float-gentle"></div>
        </FloatingElement>
        <FloatingElement speed={0.35} className="absolute bottom-1/5 right-1/4">
          <div className="w-32 h-32 bg-gradient-to-tl from-[hsl(var(--light-gold))]/12 to-[hsl(var(--rose-gold))]/8 rounded-full blur-xl animate-float-gentle-3"></div>
        </FloatingElement>
        <FloatingElement speed={0.15} direction="left" className="absolute top-2/3 left-1/3">
          <div className="w-10 h-10 border border-[hsl(var(--warm-brown))]/8 rotate-45 animate-float-gentle-2"></div>
        </FloatingElement>
        <FloatingElement speed={0.4} className="absolute top-1/3 right-1/5">
          <div className="w-3 h-3 bg-[hsl(var(--light-gold))]/20 rounded-full animate-pulse-subtle"></div>
        </FloatingElement>
        <FloatingElement speed={0.3} className="absolute bottom-1/2 left-1/4">
          <div className="w-1 h-1 bg-[hsl(var(--sage-green))]/25 rounded-full animate-fade-in-out"></div>
        </FloatingElement>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Header with Bianca's Photo */}
        <div className="text-center mb-16 relative">
          <div className="mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--dark-brown))]" style={{ fontFamily: 'Playfair Display, serif' }}>
              <AnimatedText 
                text="Meu Jeito de Atender" 
                type="slideInWords"
                delay={200}
              />
            </h2>
          </div>
          <p className="text-lg text-[hsl(var(--dark-brown))]/80 max-w-3xl mx-auto">
            Aqui você escolhe como prefere ser atendido. Explico cada etapa de forma clara e tranquila, sempre disponível para esclarecer suas dúvidas.
          </p>
        </div>

        {/* Enhanced Service Cards */}
        <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
          {/* Reuniões Presenciais com Google Meet */}
          <div className="group cursor-pointer animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="bg-gradient-to-br from-[hsl(var(--soft-beige))]/80 to-[hsl(var(--cream))]/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 relative overflow-hidden border border-[hsl(var(--warm-brown))]/20">
              <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--light-gold))]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-2xl group-hover:shadow-[#0f9d58]/30 p-3">
                  <img 
                    src={googleMeetLogo} 
                    alt="Google Meet" 
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-bold text-[hsl(var(--dark-brown))] mb-3 text-lg">Reuniões Presenciais</h3>
                <p className="text-[hsl(var(--dark-brown))]/80 text-sm leading-relaxed">
                  Encontros no escritório em ambiente acolhedor e moderno
                </p>
              </div>
            </div>
          </div>

          {/* WhatsApp Card */}
          <div className="group cursor-pointer animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="bg-gradient-to-br from-[#25D366]/10 to-[hsl(var(--cream))]/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 relative overflow-hidden border border-[#25D366]/20">
              <div className="absolute inset-0 bg-gradient-to-br from-[#25D366]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-2xl group-hover:shadow-[#25D366]/30">
                  <SiWhatsapp className="text-white text-4xl group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-bold text-[hsl(var(--dark-brown))] mb-3 text-lg">Sempre no WhatsApp</h3>
                <p className="text-[hsl(var(--dark-brown))]/80 text-sm leading-relaxed">
                  Resposta rápida, sem burocracia
                </p>
              </div>
            </div>
          </div>

          {/* Horários Flexíveis Card */}
          <div className="group cursor-pointer animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="bg-gradient-to-br from-[hsl(var(--warm-brown))]/15 to-[hsl(var(--cream))]/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 relative overflow-hidden border border-[hsl(var(--warm-brown))]/30">
              <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--warm-brown))]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-2xl group-hover:shadow-[hsl(var(--warm-brown))]/30 p-3">
                  <img 
                    src={clockIcon} 
                    alt="Clock" 
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-bold text-[hsl(var(--dark-brown))] mb-3 text-lg">Horários Flexíveis</h3>
                <p className="text-[hsl(var(--dark-brown))]/80 text-sm leading-relaxed">
                  Nos adaptamos à sua rotina
                </p>
              </div>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
