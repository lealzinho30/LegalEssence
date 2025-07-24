import { Star, ArrowRight, Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Maria Silva",
    role: "Divórcio consensual",
    content: "A Bianca me acolheu em um momento muito difícil. Sua forma jovem e moderna de explicar tudo me deu muita segurança. Recomendo de olhos fechados!",
    highlight: "me acolheu em um momento muito difícil",
    rating: 5,
    avatar: "MS",
    bgColor: "from-purple-100 to-purple-50"
  },
  {
    name: "João Santos", 
    role: "Inventário extrajudicial",
    content: "Processo que achei que seria complicado se tornou simples com a Bianca. Ela explica tudo de forma clara e está sempre disponível no WhatsApp.",
    highlight: "se tornou simples com a Bianca",
    rating: 5,
    avatar: "JS",
    bgColor: "from-blue-100 to-blue-50"
  },
  {
    name: "Ana Costa",
    role: "Regulamentação de guarda", 
    content: "A diferença está no atendimento humanizado. Bianca entende que por trás do processo existem pessoas e sentimentos. Excelente profissional!",
    highlight: "atendimento humanizado",
    rating: 5,
    avatar: "AC",
    bgColor: "from-green-100 to-green-50"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-scroll functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // 4 seconds per slide

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const renderHighlightedText = (content: string, highlight: string) => {
    const parts = content.split(highlight);
    return (
      <>
        {parts[0]}
        <span className="text-[hsl(var(--warm-brown))] font-bold text-xl leading-relaxed">
          "{highlight}"
        </span>
        {parts[1]}
      </>
    );
  };

  return (
    <section id="depoimentos" className="py-20 bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))]/30 to-[hsl(var(--warm-brown))]/5 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-32 h-32 bg-[hsl(var(--light-gold))]/10 rounded-full blur-2xl animate-float-slow"></div>
        <div className="absolute bottom-32 left-16 w-40 h-40 bg-[hsl(var(--warm-brown))]/8 rounded-full blur-3xl animate-float-medium"></div>
        <div className="absolute top-1/2 right-1/4 w-6 h-6 bg-[hsl(var(--soft-green))]/20 rounded-full animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Title */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Heart className="text-[hsl(var(--warm-brown))] h-8 w-8 mr-3 animate-pulse" />
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--dark-brown))]" style={{ fontFamily: 'Playfair Display, serif' }}>
              Histórias de quem confia em mim
            </h2>
            <Heart className="text-[hsl(var(--warm-brown))] h-8 w-8 ml-3 animate-pulse" />
          </div>
          <p className="text-lg text-[hsl(var(--dark-brown))]/80 max-w-2xl mx-auto">
            Experiências reais com meu atendimento humanizado
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto mb-16">
          <div className="overflow-hidden rounded-3xl">
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className={`bg-gradient-to-br ${testimonial.bgColor} backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden group border border-[hsl(var(--warm-brown))]/10`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    <div className="relative z-10">
                      {/* Rating Stars with Animation */}
                      <div className="flex mb-6 justify-center">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star 
                            key={i} 
                            className="w-6 h-6 text-[hsl(var(--light-gold))] fill-current hover:scale-110 transition-transform duration-300" 
                            style={{ animationDelay: `${i * 0.1}s` }}
                          />
                        ))}
                      </div>
                      
                      {/* Highlighted Quote */}
                      <blockquote className="text-[hsl(var(--dark-brown))]/80 mb-8 text-lg leading-relaxed text-center italic">
                        {renderHighlightedText(testimonial.content, testimonial.highlight)}
                      </blockquote>
                      
                      {/* Professional Avatar and Info */}
                      <div className="flex items-center justify-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--warm-brown))] to-[hsl(var(--dark-brown))] rounded-full flex items-center justify-center mr-4 shadow-lg hover:scale-110 transition-all duration-300">
                          <span className="text-white font-bold text-lg">
                            {testimonial.avatar}
                          </span>
                        </div>
                        <div className="text-center">
                          <p className="font-bold text-[hsl(var(--dark-brown))] text-lg">{testimonial.name}</p>
                          <p className="text-[hsl(var(--dark-brown))]/60 text-sm">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 group border border-[hsl(var(--warm-brown))]/20"
          >
            <ChevronLeft className="text-[hsl(var(--warm-brown))] h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 group border border-[hsl(var(--warm-brown))]/20"
          >
            <ChevronRight className="text-[hsl(var(--warm-brown))] h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                  index === currentIndex 
                    ? 'bg-[hsl(var(--warm-brown))] scale-125' 
                    : 'bg-[hsl(var(--warm-brown))]/30 hover:bg-[hsl(var(--warm-brown))]/60'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-[hsl(var(--soft-beige))]/60 to-[hsl(var(--cream))]/60 rounded-3xl p-8 md:p-12 shadow-xl border border-[hsl(var(--warm-brown))]/10 hover:shadow-2xl transition-all duration-500 group">
          <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--light-gold))]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-[hsl(var(--dark-brown))] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Quer ter uma experiência como a deles?
            </h3>
            <p className="text-lg text-[hsl(var(--dark-brown))]/80 mb-8 max-w-2xl mx-auto">
              Vamos conversar! Explico tudo de forma clara e personalizada para sua situação.
            </p>
            <a 
              href="#contato" 
              className="inline-flex items-center bg-gradient-to-r from-[hsl(var(--dark-brown))] to-[hsl(var(--warm-brown))] text-white px-8 py-4 rounded-full font-bold text-lg hover:scale-105 hover:shadow-xl transition-all duration-300 group/btn shadow-lg hover:from-[hsl(var(--warm-brown))] hover:to-[hsl(var(--dark-brown))] relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
              <Heart className="mr-3 h-5 w-5 group-hover/btn:scale-110 transition-all duration-300 relative z-10" />
              <span className="relative z-10">Agende sua consulta</span>
              <ArrowRight className="ml-3 h-5 w-5 group-hover/btn:translate-x-1 group-hover/btn:scale-110 transition-all duration-300 relative z-10" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}