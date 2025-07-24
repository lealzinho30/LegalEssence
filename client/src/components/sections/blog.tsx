import { Lightbulb, ScrollText, Baby, Calendar, ArrowRight } from "lucide-react";

const blogPosts = [
  {
    title: "Como funciona o divórcio consensual?",
    excerpt: "Entenda de forma simples como funciona o processo de divórcio quando ambas as partes estão de acordo...",
    date: "15 Jan 2024",
    icon: Lightbulb,
    color: "soft-green"
  },
  {
    title: "Inventário: judicial ou extrajudicial?",
    excerpt: "Saiba qual modalidade de inventário é mais adequada para o seu caso e quais são as vantagens de cada uma...",
    date: "10 Jan 2024",
    icon: ScrollText,
    color: "light-gold"
  },
  {
    title: "Guarda compartilhada: como funciona?",
    excerpt: "Entenda os direitos e deveres na guarda compartilhada e como ela beneficia os filhos...",
    date: "05 Jan 2024",
    icon: Baby,
    color: "warm-brown"
  }
];

export default function Blog() {
  return (
    <section id="blog" className="py-20 warm-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--dark-brown))] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Dicas e Orientações
          </h2>
          <p className="text-lg text-[hsl(var(--dark-brown))]/80">
            Conteúdo útil sobre Direito de Família e Inventário em linguagem simples
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => {
            const IconComponent = post.icon;
            return (
              <article key={index} className="card-elegant rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group cursor-pointer relative overflow-hidden">
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className={`w-12 h-12 bg-[hsl(var(--${post.color}))]/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[hsl(var(--${post.color}))]/20 transition-all duration-300`}>
                    <IconComponent className={`text-[hsl(var(--${post.color}))] h-6 w-6 group-hover:scale-110 transition-transform duration-300`} />
                  </div>
                  <h3 className="font-semibold text-[hsl(var(--dark-brown))] mb-3 group-hover:text-[hsl(var(--warm-brown))] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[hsl(var(--dark-brown))]/70 text-sm mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-xs text-[hsl(var(--dark-brown))]/60">
                    <Calendar className="mr-2 h-3 w-3" />
                    <span>{post.date}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a 
            href="#contato" 
            className="inline-flex items-center text-[#7d6047] font-semibold hover:text-[#5c4a3d] hover:scale-105 transition-all duration-300 group"
            style={{ color: '#7d6047' }}
          >
            <span style={{ color: '#7d6047' }}>Conversar sobre meu caso</span>
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" style={{ color: '#7d6047' }} />
          </a>
        </div>
      </div>
    </section>
  );
}
