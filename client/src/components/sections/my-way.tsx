import { SiWhatsapp } from "react-icons/si";
import biancaPhoto from "@assets/image_1753328615765.png";
import googleMeetLogo from "@assets/image_1753327066893.png";
import clockIcon from "@assets/image_1753327263844.png";

export default function MyWay() {
  return (
    <section id="atendimento" className="py-24 bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))]/30 to-[hsl(var(--warm-brown))]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 relative">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 title-animate title-underline title-shadow" style={{ fontFamily: 'Playfair Display, serif' }}>
            <span className="title-gradient">Meu Jeito de Atender</span>
          </h2>
          <p className="text-lg md:text-xl text-[hsl(var(--dark-brown))]/80 max-w-3xl mx-auto subtitle-enhance">
            Aqui você escolhe como prefere ser atendido. Explico cada etapa de forma clara e tranquila, sempre disponível para esclarecer suas dúvidas.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
          {/* Reuniões Presenciais */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-[hsl(var(--warm-brown))]/10">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#0f9d58]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 p-3">
                <img 
                  src={googleMeetLogo} 
                  alt="Google Meet" 
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="font-bold text-[hsl(var(--dark-brown))] mb-4 text-xl">Reuniões Presenciais</h3>
              <p className="text-[hsl(var(--dark-brown))]/80 text-base leading-relaxed">
                Encontros no escritório em ambiente acolhedor e moderno
              </p>
            </div>
          </div>

          {/* WhatsApp Card */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-[hsl(var(--warm-brown))]/10">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <SiWhatsapp className="text-white text-3xl" />
              </div>
              <h3 className="font-bold text-[hsl(var(--dark-brown))] mb-4 text-xl">Sempre no WhatsApp</h3>
              <p className="text-[hsl(var(--dark-brown))]/80 text-base leading-relaxed">
                Resposta rápida, sem burocracia
              </p>
            </div>
          </div>

          {/* Horários Flexíveis Card */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-[hsl(var(--warm-brown))]/10">
            <div className="text-center">
              <div className="w-20 h-20 bg-[hsl(var(--warm-brown))]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 p-3">
                <img 
                  src={clockIcon} 
                  alt="Clock" 
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="font-bold text-[hsl(var(--dark-brown))] mb-4 text-xl">Horários Flexíveis</h3>
              <p className="text-[hsl(var(--dark-brown))]/80 text-base leading-relaxed">
                Nos adaptamos à sua rotina
              </p>
            </div>
          </div>
        </div>

        {/* Bianca's Photo and Approach */}
        <div className="text-center">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <div className="relative">
                  <img 
                    src={biancaPhoto} 
                    alt="Bianca Weber - Advogada" 
                    className="w-80 h-80 object-cover rounded-2xl shadow-lg mx-auto"
                  />
                </div>
              </div>
              <div className="md:w-1/2 text-left">
                <h3 className="text-2xl font-bold text-[hsl(var(--dark-brown))] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Atendimento que faz a diferença
                </h3>
                <div className="space-y-4 text-[hsl(var(--dark-brown))]/80">
                  <p className="text-lg leading-relaxed">
                    <strong>Explicações claras:</strong> Traduzo o "juridiquês" para linguagem simples
                  </p>
                  <p className="text-lg leading-relaxed">
                    <strong>Disponibilidade:</strong> Sempre acessível para suas dúvidas
                  </p>
                  <p className="text-lg leading-relaxed">
                    <strong>Acolhimento:</strong> Compreendo que por trás de cada processo há pessoas e sentimentos
                  </p>
                  <p className="text-lg leading-relaxed">
                    <strong>Transparência:</strong> Você acompanha cada etapa do seu caso
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}