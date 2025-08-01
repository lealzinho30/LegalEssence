import { Home, ScrollText, Check, ArrowRight, Heart, Shield, Sparkles, Users } from "lucide-react";
import familyPlaceholder from "../../assets/family-placeholder.svg";
import inventoryPlaceholder from "../../assets/inventory-placeholder.svg";

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))]/50 to-[hsl(var(--warm-brown))]/5 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-[hsl(var(--soft-green))]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-[hsl(var(--light-gold))]/8 rounded-full blur-3xl"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 title-animate title-underline title-shadow" style={{ fontFamily: 'Playfair Display, serif' }}>
            <span className="title-gradient">Serviços Especializados</span>
          </h2>
          <p className="text-lg md:text-xl text-[hsl(var(--dark-brown))]/80 max-w-3xl mx-auto subtitle-enhance">
            Atuação focada em Direito de Família e Inventário, com atendimento personalizado para cada situação
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Family Law */}
          <div className="bg-gradient-to-br from-white via-[hsl(var(--cream))]/50 to-[hsl(var(--soft-beige))]/30 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-[hsl(var(--warm-brown))]/10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--soft-green))]/5 via-transparent to-[hsl(var(--sage-green))]/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="flex items-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-[hsl(var(--soft-green))]/20 via-[hsl(var(--sage-green))]/10 to-[hsl(var(--cream))] rounded-2xl flex items-center justify-center mr-4 shadow-lg group-hover:shadow-xl transition-all duration-300 border border-[hsl(var(--warm-brown))]/20 overflow-hidden">
                  <img src={familyPlaceholder} alt="Família" className="w-full h-full object-cover" />
                </div>
              <h3 className="text-2xl font-bold text-[hsl(var(--dark-brown))]" style={{ fontFamily: 'Playfair Display, serif' }}>
                Direito de Família
              </h3>
            </div>
            <p className="text-[hsl(var(--dark-brown))]/80 mb-8 text-lg leading-relaxed">
              Acompanhamento em questões familiares com sensibilidade e eficiência, cuidando de cada detalhe para proteger seus direitos e interesses.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "Guarda e regulamentação de visitas",
                "Pensão alimentícia e execução de alimentos",
                "Divórcio e dissolução de união estável",
                "Partilha de bens",
                "Reconhecimento e negatória de paternidade",
                "Curatela e tutela",
                "Autorização para viagens"
              ].map((item) => (
                <li key={item} className="flex items-start">
                  <Check className="text-[hsl(var(--soft-green))] mr-3 mt-1 h-5 w-5 flex-shrink-0" />
                  <span className="text-[hsl(var(--dark-brown))]/80 text-base">{item}</span>
                </li>
              ))}
            </ul>
              <button 
                onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full bg-[#8B4513] hover:bg-[#7A3E12] text-white px-4 sm:px-6 py-3 sm:py-4 rounded-xl transition-all duration-300 font-semibold text-base sm:text-lg flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105">
                Saiba mais
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </div>

          {/* Probate */}
          <div className="bg-gradient-to-br from-white via-[hsl(var(--cream))]/50 to-[hsl(var(--soft-beige))]/30 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-[hsl(var(--warm-brown))]/10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--light-gold))]/5 via-transparent to-[hsl(var(--deep-gold))]/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="flex items-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-[hsl(var(--light-gold))]/20 via-[hsl(var(--deep-gold))]/10 to-[hsl(var(--cream))] rounded-2xl flex items-center justify-center mr-4 shadow-lg group-hover:shadow-xl transition-all duration-300 border border-[hsl(var(--warm-brown))]/20 overflow-hidden">
                  <img src={inventoryPlaceholder} alt="Inventário" className="w-full h-full object-cover" />
                </div>
              <h3 className="text-2xl font-bold text-[hsl(var(--dark-brown))]" style={{ fontFamily: 'Playfair Display, serif' }}>
                Inventário
              </h3>
            </div>
            <p className="text-[hsl(var(--dark-brown))]/80 mb-8 text-lg leading-relaxed">
              Condução de inventários de forma descomplicada e acolhedora, explicando cada etapa do processo para que você entenda e se sinta seguro.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "Inventário extrajudicial (cartório)",
                "Inventário judicial",
                "Partilha de bens e heranças",
                "Orientação sobre documentação necessária",
                "Análise de custos e escolha da melhor modalidade",
                "Acompanhamento completo do processo"
              ].map((item) => (
                <li key={item} className="flex items-start">
                  <Check className="text-[hsl(var(--light-gold))] mr-3 mt-1 h-5 w-5 flex-shrink-0" />
                  <span className="text-[hsl(var(--dark-brown))]/80 text-base">{item}</span>
                </li>
              ))}
            </ul>
              <button 
                onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full bg-[#8B4513] hover:bg-[#7A3E12] text-white px-4 sm:px-6 py-3 sm:py-4 rounded-xl transition-all duration-300 font-semibold text-base sm:text-lg flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105">
                Saiba mais
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Checklist - Service Qualities */}
        <div className="mt-12 sm:mt-16 md:mt-24">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[hsl(var(--dark-brown))] mb-2 sm:mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              ✓ Checklist das Minhas Qualidades
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-[hsl(var(--dark-brown))]/80 max-w-2xl mx-auto px-4">
              O que você pode esperar do meu atendimento jurídico
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-gradient-to-br from-white via-[hsl(var(--cream))]/90 to-[hsl(var(--soft-beige))]/50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 shadow-2xl border-2 border-[hsl(var(--warm-brown))]/20 relative overflow-hidden">
              {/* Enhanced Background Pattern */}
              <div className="absolute inset-0">
                <div className="absolute top-10 left-10 w-32 h-32 border-4 border-[#DAA520] rounded-full opacity-10 animate-pulse"></div>
                <div className="absolute bottom-20 right-16 w-20 h-20 bg-gradient-to-br from-[#B8860B] to-[#8B4513] rounded-full opacity-10 blur-xl"></div>
                <div className="absolute top-32 right-10 w-24 h-24 border-2 border-[#DAA520] rounded-lg rotate-45 opacity-10"></div>
                <div className="absolute bottom-10 left-1/2 w-16 h-16 bg-gradient-to-br from-[#DAA520] to-[#B8860B] rounded-full opacity-10 blur-lg"></div>
              </div>
              
              <div className="relative z-10 space-y-3 sm:space-y-4 md:space-y-6">
                {/* Checklist Items */}
                {[
                  {
                    title: "Atendimento personalizado",
                    description: "Cada caso é único e merece atenção especial e cuidadosa",
                    icon: Users,
                    color: "warm-brown",
                    gradient: "from-[#B8860B] to-[#8B4513]",
                    bgGradient: "from-[#B8860B]/20 to-[#8B4513]/10",
                    accentColor: "#DAA520"
                  },
                  {
                    title: "Experiência comprovada",  
                    description: "Anos de experiência em Direito de Família e Inventário",
                    icon: Shield,
                    color: "warm-brown", 
                    gradient: "from-[#B8860B] to-[#8B4513]",
                    bgGradient: "from-[#B8860B]/20 to-[#8B4513]/10",
                    accentColor: "#DAA520"
                  },
                  {
                    title: "Abordagem humanizada",
                    description: "Cuidado e atenção em cada etapa do processo jurídico", 
                    icon: Heart,
                    color: "warm-brown",
                    gradient: "from-[#B8860B] to-[#8B4513]",
                    bgGradient: "from-[#B8860B]/20 to-[#8B4513]/10",
                    accentColor: "#DAA520"
                  }
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                  <div 
                    key={item.title}
                    className="group cursor-pointer transition-all duration-500 hover:scale-102"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className={`bg-gradient-to-r ${item.bgGradient} rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-6 lg:p-8 border-2 transition-all duration-500 hover:shadow-2xl relative overflow-hidden`}
                         style={{ borderColor: `${item.accentColor}30` }}>
                      {/* Decorative Background Elements */}
                      <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 -translate-y-16 translate-x-16"
                           style={{ background: `radial-gradient(circle, ${item.accentColor}, transparent)` }}></div>
                      <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full opacity-10 translate-y-12 -translate-x-12"
                           style={{ background: `radial-gradient(circle, ${item.accentColor}, transparent)` }}></div>
                      
                      {/* Hover Effect Background */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${item.bgGradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                      
                      <div className="relative z-10 flex items-center space-x-3 sm:space-x-4 md:space-x-6">
                        {/* Animated Icon Box */}
                        <div className="flex-shrink-0">
                          <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 bg-gradient-to-br ${item.gradient} rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110 relative transform group-hover:rotate-3`}>
                            {/* Decorative Ring */}
                            <div className="absolute inset-0 rounded-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-300"
                                 style={{ background: `conic-gradient(from 180deg, ${item.accentColor}20, transparent, ${item.accentColor}20)` }}></div>
                            {/* Icon */}
                            <div className="relative">
                              <Icon className="text-white h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 lg:h-10 lg:w-10 transform group-hover:scale-110 transition-transform duration-300" />
                              {/* Sparkle Effect */}
                              <Sparkles className="absolute -top-1 -right-1 text-white h-3 w-3 sm:h-4 sm:w-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                          </div>
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-1 sm:mb-2 md:mb-3 transition-colors duration-300"
                              style={{ color: item.gradient.includes('#8B4513') ? '#5D2C0C' : item.gradient.includes('#008000') ? '#004B00' : '#8B0000' }}>
                            {item.title}
                          </h4>
                          <p className="text-[hsl(var(--dark-brown))]/80 leading-relaxed text-xs sm:text-sm md:text-base lg:text-lg group-hover:text-[hsl(var(--dark-brown))] transition-colors duration-300">
                            {item.description}
                          </p>
                          {/* Progress Bar Effect */}
                          <div className="mt-2 sm:mt-3 md:mt-4 h-0.5 sm:h-1 bg-gray-200 rounded-full overflow-hidden">
                            <div className={`h-full bg-gradient-to-r ${item.gradient} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700`}></div>
                          </div>
                        </div>
                        
                        {/* Interactive Arrow with Circle */}
                        <div className="flex-shrink-0 hidden sm:block">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                               style={{ backgroundColor: `${item.accentColor}20` }}>
                            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 transform group-hover:translate-x-1 transition-all duration-300"
                                        style={{ color: item.accentColor }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>
              
              {/* Bottom Accent with Gradient */}
              <div className="mt-6 sm:mt-8 md:mt-10 text-center">
                <div className="inline-flex items-center space-x-2 sm:space-x-3 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-[#DAA520]/10 to-[#8B4513]/10 rounded-full">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-br from-[#B8860B] to-[#8B4513] rounded-full animate-pulse"></div>
                  <span className="text-sm sm:text-base md:text-lg font-bold bg-gradient-to-r from-[#B8860B] via-[#DAA520] to-[#8B4513] bg-clip-text text-transparent">
                    Atendimento que faz a diferença
                  </span>
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-br from-[#DAA520] to-[#B8860B] rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Family-centered approach showcase */}
        <div className="mt-20 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="aspect-square relative">
                  <img 
                    src="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=400&h=400&fit=crop" 
                    alt="Protegendo direitos" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <h4 className="text-lg font-semibold text-white drop-shadow-lg">Unindo famílias</h4>
                </div>
              </div>
              
              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="aspect-square relative">
                  <img 
                    src="https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400&h=400&fit=crop" 
                    alt="Unindo famílias" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <h4 className="text-lg font-semibold text-white drop-shadow-lg">Protegendo direitos</h4>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="aspect-square relative">
                  <img 
                    src="https://images.unsplash.com/photo-1559893088-c0787ebfc084?w=400&h=400&fit=crop" 
                    alt="Cuidando com amor" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <h4 className="text-lg font-semibold text-white drop-shadow-lg">Cuidando com amor</h4>
                </div>
              </div>
            </div>
            
            <div className="text-center py-8 mt-8">
              <h3 className="text-2xl font-bold text-[hsl(var(--dark-brown))] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                Cada família é única
              </h3>
              <p className="text-[hsl(var(--dark-brown))]/80 max-w-2xl mx-auto">
                Por isso, meu atendimento é personalizado para atender as necessidades específicas de cada caso, sempre com humanização e cuidado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}