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
                className="inline-flex items-center text-[#a8b67c] font-semibold hover:text-[#95a366] transition-colors"
                style={{ color: '#a8b67c' }}
              >
                <span style={{ color: '#a8b67c' }}>Saiba mais</span>
                <ArrowRight className="ml-2 h-4 w-4" style={{ color: '#a8b67c' }} />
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
                className="inline-flex items-center text-[#d4af37] font-semibold hover:text-[#b8941f] transition-colors"
                style={{ color: '#d4af37' }}
              >
                <span style={{ color: '#d4af37' }}>Saiba mais</span>
                <ArrowRight className="ml-2 h-4 w-4" style={{ color: '#d4af37' }} />
              </a>
            </div>
          </div>
        </div>

        {/* Family-centered approach showcase */}
        <div className="mt-20 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 group">
                <div className="aspect-square bg-gradient-to-br from-[hsl(var(--warm-brown))]/20 to-[hsl(var(--light-gold))]/20 flex items-center justify-center">
                  <svg className="w-20 h-20 text-[hsl(var(--warm-brown))]/50" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zM4 18v-6h2.5l6 6H4zm16.5-9.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/>
                  </svg>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/30 transition-all duration-500"></div>
              </div>
              
              <div className="text-center py-8">
                <h3 className="text-2xl font-bold text-[hsl(var(--dark-brown))] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Cada família é única
                </h3>
                <p className="text-[hsl(var(--dark-brown))]/80">
                  Por isso, meu atendimento é personalizado para atender as necessidades específicas de cada caso, sempre com humanização e cuidado.
                </p>
              </div>

              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 group">
                <div className="aspect-square bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                  <svg className="w-20 h-20 text-green-600/50" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/30 transition-all duration-500"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
