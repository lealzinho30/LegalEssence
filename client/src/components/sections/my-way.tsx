import { Users, Video, MessageCircle, Clock, Zap, Smartphone, Handshake } from "lucide-react";

export default function MyWay() {
  return (
    <section id="atendimento" className="py-20 bg-[hsl(var(--cream))]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--dark-brown))] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Meu Jeito de Atender
          </h2>
          <p className="text-lg text-[hsl(var(--dark-brown))]/80 max-w-3xl mx-auto">
            Aqui você escolhe como prefere ser atendido. Explico cada etapa de forma clara e tranquila, sempre disponível para esclarecer suas dúvidas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center group cursor-pointer">
            <div className="w-20 h-20 bg-[hsl(var(--soft-beige))] rounded-2xl flex items-center justify-center mx-auto mb-4 hover:bg-[hsl(var(--warm-brown))]/10 hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
              <Users className="text-[hsl(var(--warm-brown))] h-8 w-8 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="font-semibold text-[hsl(var(--dark-brown))] mb-2">Reuniões Presenciais</h3>
            <p className="text-sm text-[hsl(var(--dark-brown))]/70">Encontros no escritório em ambiente acolhedor</p>
          </div>
          <div className="text-center group cursor-pointer">
            <div className="w-20 h-20 bg-[hsl(var(--soft-beige))] rounded-2xl flex items-center justify-center mx-auto mb-4 hover:bg-[hsl(var(--warm-brown))]/10 hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
              <Video className="text-[hsl(var(--warm-brown))] h-8 w-8 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="font-semibold text-[hsl(var(--dark-brown))] mb-2">Videochamadas</h3>
            <p className="text-sm text-[hsl(var(--dark-brown))]/70">Atendimento online com toda comodidade</p>
          </div>
          <div className="text-center group cursor-pointer">
            <div className="w-20 h-20 bg-[hsl(var(--soft-beige))] rounded-2xl flex items-center justify-center mx-auto mb-4 hover:bg-[hsl(var(--warm-brown))]/10 hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
              <MessageCircle className="text-[hsl(var(--warm-brown))] h-8 w-8 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="font-semibold text-[hsl(var(--dark-brown))] mb-2">WhatsApp</h3>
            <p className="text-sm text-[hsl(var(--dark-brown))]/70">Comunicação rápida e direta sempre que precisar</p>
          </div>
          <div className="text-center group cursor-pointer">
            <div className="w-20 h-20 bg-[hsl(var(--soft-beige))] rounded-2xl flex items-center justify-center mx-auto mb-4 hover:bg-[hsl(var(--warm-brown))]/10 hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
              <Clock className="text-[hsl(var(--warm-brown))] h-8 w-8 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="font-semibold text-[hsl(var(--dark-brown))] mb-2">Flexibilidade</h3>
            <p className="text-sm text-[hsl(var(--dark-brown))]/70">Horários que se adaptam à sua rotina</p>
          </div>
        </div>

        {/* Differentials */}
        <div className="bg-gradient-to-r from-[hsl(var(--soft-beige))]/30 to-[hsl(var(--cream))]/30 rounded-3xl p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[hsl(var(--dark-brown))] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Por que escolher uma advogada jovem?
              </h3>
              <div className="space-y-4 text-[hsl(var(--dark-brown))]/80">
                <div className="flex items-start">
                  <Zap className="text-[hsl(var(--warm-brown))] mr-3 mt-1 h-5 w-5 flex-shrink-0" />
                  <span><strong>Energia e dinamismo:</strong> Trago uma abordagem moderna e ágil para resolver seus casos</span>
                </div>
                <div className="flex items-start">
                  <MessageCircle className="text-[hsl(var(--warm-brown))] mr-3 mt-1 h-5 w-5 flex-shrink-0" />
                  <span><strong>Comunicação simples:</strong> Uso uma linguagem clara, sem complicações desnecessárias</span>
                </div>
                <div className="flex items-start">
                  <Smartphone className="text-[hsl(var(--warm-brown))] mr-3 mt-1 h-5 w-5 flex-shrink-0" />
                  <span><strong>Disponibilidade:</strong> Estou sempre acessível pelos meios que você preferir</span>
                </div>
                <div className="flex items-start">
                  <Handshake className="text-[hsl(var(--warm-brown))] mr-3 mt-1 h-5 w-5 flex-shrink-0" />
                  <span><strong>Proximidade:</strong> Crio uma relação de confiança e parceria com cada cliente</span>
                </div>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <div className="inline-block bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-[hsl(var(--warm-brown))] mb-2">98%</div>
                <div className="text-[hsl(var(--dark-brown))]/70">dos clientes recomendam o atendimento</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
