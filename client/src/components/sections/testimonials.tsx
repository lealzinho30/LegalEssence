import { Star, User } from "lucide-react";

const testimonials = [
  {
    name: "Maria Silva",
    case: "Divórcio consensual",
    content: "A Bianca me acolheu em um momento muito difícil. Sua forma jovem e moderna de explicar tudo me deu muita segurança. Recomendo de olhos fechados!"
  },
  {
    name: "João Santos",
    case: "Inventário extrajudicial",
    content: "Processo que achei que seria complicado se tornou simples com a Bianca. Ela explica tudo de forma clara e está sempre disponível no WhatsApp."
  },
  {
    name: "Ana Costa",
    case: "Regulamentação de guarda",
    content: "A diferença está no atendimento humanizado. Bianca entende que por trás do processo existem pessoas e sentimentos. Excelente profissional!"
  }
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--dark-brown))] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            O que dizem meus clientes
          </h2>
          <p className="text-lg text-[hsl(var(--dark-brown))]/80">
            Depoimentos reais de quem já vivenciou meu atendimento
          </p>
        </div>

        {/* Success Stories with Family Context */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <div className="aspect-[4/3] bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100 flex items-center justify-center">
              <div className="text-center">
                <svg className="w-32 h-32 text-blue-600/40 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zM4 18v-6h2.5l6 6H4zm16.5-9.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm-2.5 6c-.28 0-.5.22-.5.5s.22.5.5.5.5-.22.5-.5-.22-.5-.5-.5z"/>
                </svg>
                <p className="text-blue-700 font-medium">Famílias reunidas através do direito</p>
              </div>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <div className="aspect-[4/3] bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100 flex items-center justify-center">
              <div className="text-center">
                <svg className="w-32 h-32 text-green-600/40 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                <p className="text-green-700 font-medium">Cuidado e proteção em cada caso</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card-elegant rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group cursor-pointer relative overflow-hidden">
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-[hsl(var(--soft-beige))] rounded-full flex items-center justify-center mr-4 group-hover:bg-[hsl(var(--warm-brown))]/10 group-hover:scale-110 transition-all duration-300">
                    <User className="text-[hsl(var(--warm-brown))] h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <div className="font-semibold text-[hsl(var(--dark-brown))]">{testimonial.name}</div>
                    <div className="text-sm text-[hsl(var(--dark-brown))]/60">{testimonial.case}</div>
                  </div>
                </div>
                <p className="text-[hsl(var(--dark-brown))]/80 mb-4">
                  "{testimonial.content}"
                </p>
                <div className="flex text-[hsl(var(--light-gold))]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
