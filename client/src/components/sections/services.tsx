import { Home, ScrollText, Check, ArrowRight } from "lucide-react";

export default function Services() {
  return (
    <section id="servicos" className="py-20 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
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
                className="inline-flex items-center text-[hsl(var(--soft-green))] font-semibold hover:text-[hsl(var(--soft-green))]/80 transition-colors"
              >
                Saiba mais
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Probate */}
          <div className="card-elegant rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 group cursor-pointer relative overflow-hidden">
            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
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
                className="inline-flex items-center text-[hsl(var(--light-gold))] font-semibold hover:text-[hsl(var(--light-gold))]/80 transition-colors"
              >
                Saiba mais
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
