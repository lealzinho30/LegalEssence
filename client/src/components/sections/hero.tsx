import { MessageCircle, User, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { AuroraBackground } from "@/components/ui/aurora-background";
import biancaPhoto from "@assets/image_1753310861101.png";
import Captura_de_tela_2025_07_23_201402 from "@assets/Captura de tela 2025-07-23 201402.png";

export default function Hero() {
  return (
    <section id="inicio" className="min-h-screen pt-20 pb-16 relative overflow-hidden">
      <AuroraBackground className="min-h-screen" showRadialGradient={true}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
            {/* Content */}
            <motion.div 
              initial={{ opacity: 0.0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                ease: "easeInOut",
              }}
              className="text-center lg:text-left"
            >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[hsl(var(--dark-brown))] leading-tight mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Direito humano e acolhimento em cada caso
            </h1>
            <p className="text-lg md:text-xl text-[hsl(var(--dark-brown))]/80 mb-8 leading-relaxed">
              Especialista em Direito de Família e Inventário, oferecendo um atendimento próximo, moderno e humanizado para resolver suas questões jurídicas com tranquilidade.
            </p>
            <div className="flex flex-col gap-4 justify-center lg:justify-start">
              {/* Primary CTA - Consulta */}
              <a 
                href="https://wa.me/5511952442436?text=Olá! Gostaria de agendar uma consulta para conversar sobre meu caso." 
                className="bg-gradient-to-r from-amber-600 to-amber-800 text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center justify-center group relative overflow-hidden shadow-lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <Calendar className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform duration-300 relative z-10" />
                <span className="relative z-10">Agendar Consulta</span>
              </a>
              
              {/* Secondary CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://wa.me/5511952442436" 
                  className="bg-[hsl(var(--soft-green))] px-8 py-4 rounded-full font-semibold hover:bg-[hsl(var(--soft-green))]/90 hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center justify-center text-[#5c4a3d] group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                  Fale comigo
                </a>
                <a 
                  href="#sobre" 
                  className="border-2 border-[hsl(var(--warm-brown))] text-[hsl(var(--warm-brown))] px-8 py-4 rounded-full font-semibold hover:bg-[hsl(var(--warm-brown))] hover:text-white hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center justify-center group"
                >
                  <User className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                  Conhecer Bianca
                </a>
              </div>
            </div>
            </motion.div>

            {/* Photo */}
            <motion.div 
              initial={{ opacity: 0.0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.5,
                duration: 0.8,
                ease: "easeInOut",
              }}
              className="relative lg:order-2"
            >
              <div className="relative mx-auto max-w-md lg:max-w-lg">
                {/* Background decoration */}
                <div className="absolute -inset-4 bg-gradient-to-r from-[hsl(var(--light-gold))]/30 via-[hsl(var(--warm-brown))]/20 to-[hsl(var(--soft-green))]/30 rounded-3xl blur-lg animate-pulse"></div>
                
                {/* Photo container */}
                <div className="relative bg-white rounded-3xl p-4 shadow-2xl floating-element">
                  <img 
                    src={biancaPhoto} 
                    alt="Bianca Weber - Advogada especialista em Direito de Família e Inventário"
                    className="w-full h-auto rounded-2xl shadow-lg"
                  />
                  
                  {/* Floating elements */}
                  <div className="absolute -top-4 -left-4 w-8 h-8 bg-[hsl(var(--light-gold))] rounded-full shadow-lg floating-element"></div>
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-[hsl(var(--soft-green))] rounded-full shadow-lg floating-element" style={{ animationDelay: '0.5s' }}></div>
                  <div className="absolute top-1/2 -right-6 w-4 h-4 bg-[hsl(var(--warm-brown))] rounded-full shadow-lg floating-element" style={{ animationDelay: '1s' }}></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </AuroraBackground>
    </section>
  );
}
