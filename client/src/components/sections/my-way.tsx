import { Home, Monitor, MessageSquare, Clock, Zap, Smartphone, Handshake, Video, MessageCircle, Heart, Star, Shield, Users } from "lucide-react";
import biancaPhoto from "@assets/image_1753310861101.png";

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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="card-elegant rounded-2xl p-6 text-center group cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-500 relative overflow-hidden">
            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--warm-brown))]/15 to-[hsl(var(--warm-brown))]/25 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg floating-element">
                <Home className="text-[hsl(var(--warm-brown))] h-7 w-7 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="font-semibold text-[hsl(var(--dark-brown))] mb-2">Reuniões Presenciais</h3>
              <p className="text-sm text-[hsl(var(--dark-brown))]/70">Encontros no escritório em ambiente acolhedor</p>
            </div>
          </div>
          
          <div className="card-elegant rounded-2xl p-6 text-center group cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-500 relative overflow-hidden">
            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--soft-green))]/15 to-[hsl(var(--soft-green))]/25 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg floating-element">
                <Monitor className="text-[hsl(var(--soft-green))] h-7 w-7 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="font-semibold text-[hsl(var(--dark-brown))] mb-2">Videochamadas</h3>
              <p className="text-sm text-[hsl(var(--dark-brown))]/70">Atendimento online com toda comodidade</p>
            </div>
          </div>
          
          <div className="card-elegant rounded-2xl p-6 text-center group cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-500 relative overflow-hidden">
            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--light-gold))]/15 to-[hsl(var(--light-gold))]/25 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg floating-element">
                <MessageSquare className="text-[hsl(var(--light-gold))] h-7 w-7 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="font-semibold text-[hsl(var(--dark-brown))] mb-2">WhatsApp</h3>
              <p className="text-sm text-[hsl(var(--dark-brown))]/70">Comunicação rápida e direta sempre que precisar</p>
            </div>
          </div>
          
          <div className="card-elegant rounded-2xl p-6 text-center group cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-500 relative overflow-hidden">
            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--dark-brown))]/15 to-[hsl(var(--dark-brown))]/25 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg floating-element">
                <Clock className="text-[hsl(var(--dark-brown))] h-7 w-7 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="font-semibold text-[hsl(var(--dark-brown))] mb-2">Flexibilidade</h3>
              <p className="text-sm text-[hsl(var(--dark-brown))]/70">Horários que se adaptam à sua rotina</p>
            </div>
          </div>
        </div>

        {/* Differentials - Enhanced Section */}
        <div className="relative bg-gradient-to-br from-[hsl(var(--soft-beige))]/40 via-[hsl(var(--cream))]/30 to-[hsl(var(--warm-brown))]/5 rounded-3xl p-8 md:p-12 shadow-xl border border-[hsl(var(--warm-brown))]/10 overflow-hidden">
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[hsl(var(--light-gold))]/10 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[hsl(var(--warm-brown))]/10 to-transparent rounded-full translate-y-12 -translate-x-12"></div>
          
          <div className="relative z-10">
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2">
                <h3 className="text-3xl md:text-4xl font-bold text-[hsl(var(--dark-brown))] mb-8 text-center lg:text-left" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Por que me escolher?
                </h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="group p-4 rounded-2xl hover:bg-white/50 transition-all duration-300 hover:shadow-lg hover:scale-105">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-gradient-to-br from-[hsl(var(--warm-brown))]/15 to-[hsl(var(--warm-brown))]/25 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-all duration-300 group-hover:shadow-md">
                        <Zap className="text-[hsl(var(--warm-brown))] h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[hsl(var(--dark-brown))] mb-1">Rápida e próxima</h4>
                        <p className="text-sm text-[hsl(var(--dark-brown))]/80">Atendimento ágil e humano para resolver seus casos</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group p-4 rounded-2xl hover:bg-white/50 transition-all duration-300 hover:shadow-lg hover:scale-105">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-gradient-to-br from-[hsl(var(--light-gold))]/15 to-[hsl(var(--light-gold))]/25 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-all duration-300 group-hover:shadow-md">
                        <MessageCircle className="text-[hsl(var(--light-gold))] h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[hsl(var(--dark-brown))] mb-1">Falo a sua língua</h4>
                        <p className="text-sm text-[hsl(var(--dark-brown))]/80">Explico tudo de forma simples e clara, sem juridiquês</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group p-4 rounded-2xl hover:bg-white/50 transition-all duration-300 hover:shadow-lg hover:scale-105">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-gradient-to-br from-[hsl(var(--soft-green))]/15 to-[hsl(var(--soft-green))]/25 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-all duration-300 group-hover:shadow-md">
                        <Smartphone className="text-[hsl(var(--soft-green))] h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[hsl(var(--dark-brown))] mb-1">Sempre disponível</h4>
                        <p className="text-sm text-[hsl(var(--dark-brown))]/80">WhatsApp, ligações ou reuniões, como você preferir</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group p-4 rounded-2xl hover:bg-white/50 transition-all duration-300 hover:shadow-lg hover:scale-105">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-gradient-to-br from-[hsl(var(--rose-gold))]/15 to-[hsl(var(--rose-gold))]/25 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-all duration-300 group-hover:shadow-md">
                        <Heart className="text-[hsl(var(--rose-gold))] h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[hsl(var(--dark-brown))] mb-1">Confiança e parceria</h4>
                        <p className="text-sm text-[hsl(var(--dark-brown))]/80">Crio vínculos para entender e cuidar do que importa pra você</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Photo and Stats Section */}
              <div className="text-center">
                <div className="relative inline-block mb-6">
                  <img 
                    src={biancaPhoto} 
                    alt="Bianca Weber" 
                    className="w-32 h-32 rounded-full object-cover shadow-2xl border-4 border-white"
                  />
                  <div className="absolute -top-2 -right-2 bg-[hsl(var(--warm-brown))] text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg">
                    <Star className="h-6 w-6 fill-current" />
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-xl border border-[hsl(var(--warm-brown))]/10 hover:shadow-2xl transition-all duration-300">
                  <div className="text-4xl font-bold text-[hsl(var(--warm-brown))] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>98%</div>
                  <div className="text-[hsl(var(--dark-brown))]/80 font-medium">dos clientes recomendam o atendimento</div>
                </div>
              </div>
            </div>
            
            {/* Mini Testimonial */}
            <div className="mt-8 pt-6 border-t border-[hsl(var(--warm-brown))]/20">
              <div className="text-center max-w-2xl mx-auto">
                <blockquote className="text-lg italic text-[hsl(var(--dark-brown))]/90 mb-3">
                  "A Bianca é muito clara, me explicou cada passo com paciência e resolveu meu caso rapidamente."
                </blockquote>
                <cite className="text-sm font-semibold text-[hsl(var(--warm-brown))]">— Maria S., cliente satisfeita</cite>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
