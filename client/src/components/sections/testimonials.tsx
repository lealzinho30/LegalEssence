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
    <section id="depoimentos" className="py-24 bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))]/30 to-[hsl(var(--warm-brown))]/5 relative">
      {/* Simple Background */}
      <div className="absolute inset-0 bg-[hsl(var(--soft-beige))]/10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 title-animate title-underline title-shadow" style={{ fontFamily: 'Playfair Display, serif' }}>
            <span className="title-gradient">Histórias de quem confia em mim</span>
          </h2>
          <p className="text-lg md:text-xl text-[hsl(var(--dark-brown))]/80 max-w-2xl mx-auto subtitle-enhance">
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
                      {/* Rating Stars */}
                      <div className="flex mb-6 justify-center gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star 
                            key={i} 
                            className="w-6 h-6 text-[hsl(var(--light-gold))] fill-current" 
                          />
                        ))}
                      </div>
                      
                      {/* Highlighted Quote */}
                      <blockquote className="text-[hsl(var(--dark-brown))]/80 mb-8 text-lg leading-relaxed text-center italic">
                        {renderHighlightedText(testimonial.content, testimonial.highlight)}
                      </blockquote>
                      
                      {/* Professional Avatar and Info */}
                      <div className="flex items-center justify-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--warm-brown))] to-[hsl(var(--dark-brown))] rounded-full flex items-center justify-center mr-4 shadow-lg">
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
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 border border-[hsl(var(--warm-brown))]/20"
          >
            <ChevronLeft className="text-[hsl(var(--warm-brown))] h-6 w-6" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 border border-[hsl(var(--warm-brown))]/20"
          >
            <ChevronRight className="text-[hsl(var(--warm-brown))] h-6 w-6" />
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


      </div>
    </section>
  );
}