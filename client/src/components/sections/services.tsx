import { Home, ScrollText, Check, ArrowRight } from "lucide-react";
import familyProtectionImage from "@assets/Design sem nome (22)_1753320873714.png";
import careImage from "@assets/Design sem nome (23)_1753320877664.png";
import familyUnityImage from "@assets/Design sem nome (24)_1753320942361.png";

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))]/50 to-[hsl(var(--warm-brown))]/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--dark-brown))] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Serviços Especializados
          </h2>
          <p className="text-lg text-[hsl(var(--dark-brown))]/80 max-w-3xl mx-auto">
            Atuação focada em Direito de Família e Inventário, com atendimento personalizado para cada situação
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Family Law */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-[hsl(var(--warm-brown))]/10">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-[hsl(var(--soft-green))]/15 rounded-xl flex items-center justify-center mr-4">
                <Home className="text-[hsl(var(--soft-green))] h-8 w-8" />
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
            <button className="w-full bg-[hsl(var(--soft-green))] hover:bg-[hsl(var(--soft-green))]/90 text-white px-6 py-4 rounded-xl transition-all duration-300 font-semibold text-lg flex items-center justify-center">
              Saiba mais
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>

          {/* Probate */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-[hsl(var(--warm-brown))]/10">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-[hsl(var(--light-gold))]/15 rounded-xl flex items-center justify-center mr-4">
                <ScrollText className="text-[hsl(var(--light-gold))] h-8 w-8" />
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
            <button className="w-full bg-[hsl(var(--light-gold))] hover:bg-[hsl(var(--light-gold))]/90 text-white px-6 py-4 rounded-xl transition-all duration-300 font-semibold text-lg flex items-center justify-center">
              Saiba mais
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Family-centered approach showcase */}
        <div className="mt-20 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="aspect-square relative">
                  <img 
                    src={familyProtectionImage} 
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
                    src={familyUnityImage} 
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
                    src={careImage} 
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