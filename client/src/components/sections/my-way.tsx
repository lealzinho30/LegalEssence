import { Home, Monitor, MessageSquare, Clock, Zap, Smartphone, Handshake, Video, MessageCircle, Heart, Star, Shield, Users } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import biancaPhoto from "@assets/image_1753328615765.png";
import googleMeetLogo from "@assets/image_1753327066893.png";
import clockIcon from "@assets/image_1753327263844.png";

export default function MyWay() {
  return (
    <section id="atendimento" className="py-20 bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))]/30 to-[hsl(var(--warm-brown))]/5 relative overflow-hidden">


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Header with Bianca's Photo */}
        <div className="text-center mb-16 relative">
          <div className="flex items-center justify-center gap-8 mb-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--dark-brown))]" style={{ fontFamily: 'Playfair Display, serif' }}>
                Meu Jeito de Atender
              </h2>
            </div>
            {/* Small Bianca Photo */}
            <div className="hidden md:block">
              <div className="relative">
                <img 
                  src={biancaPhoto} 
                  alt="Bianca Weber sorrindo" 
                  className="w-16 h-16 rounded-full object-cover shadow-lg border-3 border-white hover:scale-110 transition-all duration-300"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[hsl(var(--warm-brown))] rounded-full flex items-center justify-center">
                  <Heart className="w-3 h-3 text-white fill-current" />
                </div>
              </div>
            </div>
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
