import { Home, ScrollText, Check, ArrowRight } from "lucide-react";
import familyProtectionImage from "@assets/Design sem nome (22)_1753320873714.png";
import careImage from "@assets/Design sem nome (23)_1753320877664.png";
import familyUnityImage from "@assets/Design sem nome (24)_1753320942361.png";

export default function Services() {
  return (
    <section id="servicos" className="py-20 gradient-bg relative overflow-hidden">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating Legal-themed Elements */}
        <div className="absolute top-24 left-8 w-4 h-4 bg-[hsl(var(--soft-green))]/20 rounded-full animate-float-slow"></div>
        <div className="absolute top-1/4 right-12 w-3 h-3 bg-[hsl(var(--light-gold))]/25 rounded-full animate-bounce-gentle"></div>
        <div className="absolute bottom-1/4 left-1/4 w-5 h-5 bg-[hsl(var(--warm-brown))]/15 rounded-full animate-float-fast"></div>
        <div className="absolute bottom-20 right-20 w-2 h-2 bg-[hsl(var(--rose-gold))]/30 rounded-full animate-float-medium"></div>
        
        {/* Rotating Justice Scales (Abstract) */}
        <div className="absolute top-40 right-1/4 w-10 h-10 border-2 border-[hsl(var(--warm-brown))]/15 rounded-full animate-spin-slow"></div>
        <div className="absolute bottom-40 left-1/3 w-8 h-8 border border-[hsl(var(--light-gold))]/20 rotate-45 animate-pulse-gentle"></div>
        
        {/* Document-like Shapes */}
        <div className="absolute top-60 left-20 w-6 h-8 bg-[hsl(var(--soft-beige))]/20 rounded-sm animate-float-slow"></div>
        <div className="absolute bottom-60 right-16 w-4 h-6 bg-[hsl(var(--cream))]/25 rounded-sm animate-wiggle"></div>
        
        {/* Professional Gradient Orbs */}
        <div className="absolute top-20 right-20 w-40 h-40 bg-gradient-radial from-[hsl(var(--soft-green))]/8 to-transparent rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-20 left-20 w-36 h-36 bg-gradient-radial from-[hsl(var(--light-gold))]/8 to-transparent rounded-full animate-float-medium"></div>
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--warm-brown)) 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"></div>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--dark-brown))] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Serviços Especializados
          </h2>
          <p className="text-lg text-[hsl(var(--dark-brown))]/80 max-w-3xl mx-auto">
            Atuação focada em Direito de Família e Inventário, com atendimento personalizado para cada situação
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Family Law */}
          <div className="card-elegant rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 group cursor-pointer relative overflow-hidden">
            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-[hsl(var(--soft-green))]/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-[hsl(var(--soft-green))]/20 group-hover:scale-110 transition-all duration-300">
                  <Home className="text-[hsl(var(--soft-green))] h-8 w-8 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-[hsl(var(--dark-brown))]" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Direito de Família
                </h3>
              </div>
              <p className="text-[hsl(var(--dark-brown))]/80 mb-6">
                Acompanhamento em questões familiares com sensibilidade e eficiência, cuidando de cada detalhe para proteger seus direitos e interesses.
              </p>
              <ul className="space-y-3 mb-8">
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
                    <Check className="text-[hsl(var(--soft-green))] mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                    <span className="text-[hsl(var(--dark-brown))]/80">{item}</span>
                  </li>
                ))}
              </ul>
              <a 
                href="#contato" 
                className="inline-flex items-center text-[hsl(var(--warm-brown))] font-semibold hover:text-[hsl(var(--dark-brown))] transition-colors"
              >
                Saiba mais
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Probate */}
          <div className="card-elegant rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 group cursor-pointer relative overflow-hidden">
            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-[hsl(var(--light-gold))]/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-[hsl(var(--light-gold))]/20 group-hover:scale-110 transition-all duration-300">
                  <ScrollText className="text-[hsl(var(--light-gold))] h-8 w-8 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-[hsl(var(--dark-brown))]" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Inventário
                </h3>
              </div>
              <p className="text-[hsl(var(--dark-brown))]/80 mb-6">
                Condução de inventários de forma descomplicada e acolhedora, explicando cada etapa do processo para que você entenda e se sinta seguro.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Inventário extrajudicial (cartório)",
                  "Inventário judicial",
                  "Partilha de bens e heranças",
                  "Orientação sobre documentação necessária",
                  "Análise de custos e escolha da melhor modalidade",
                  "Acompanhamento completo do processo"
                ].map((item) => (
                  <li key={item} className="flex items-start">
                    <Check className="text-[hsl(var(--light-gold))] mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                    <span className="text-[hsl(var(--dark-brown))]/80">{item}</span>
                  </li>
                ))}
              </ul>
              <a 
                href="#contato" 
                className="inline-flex items-center text-[hsl(var(--warm-brown))] font-semibold hover:text-[hsl(var(--dark-brown))] transition-colors"
              >
                Saiba mais
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Family-centered approach showcase */}
        <div className="mt-20 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 group">
                <div className="aspect-square relative">
                  <img 
                    src={familyProtectionImage} 
                    alt="Protegendo direitos" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/30 transition-all duration-500"></div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <h4 className="text-lg font-semibold text-white drop-shadow-lg">Unindo famílias</h4>
                </div>
              </div>
              
              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 group">
                <div className="aspect-square relative">
                  <img 
                    src={familyUnityImage} 
                    alt="Unindo famílias" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/30 transition-all duration-500"></div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <h4 className="text-lg font-semibold text-white drop-shadow-lg">Protegendo direitos</h4>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 group">
                <div className="aspect-square relative">
                  <img 
                    src={careImage} 
                    alt="Cuidando com amor" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/30 transition-all duration-500"></div>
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
