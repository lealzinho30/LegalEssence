import { Lightbulb, ScrollText, Baby, Calendar, ArrowRight, BookOpen, Users, Heart } from "lucide-react";

const blogPosts = [
  {
    title: "Divórcio amigável: tudo o que você precisa saber",
    excerpt: "Descubra como o divórcio consensual pode ser mais rápido, econômico e menos desgastante para toda a família. Um guia completo para quem quer resolver de forma civilizada.",
    date: "15 Jan 2024",
    icon: Heart,
    color: "soft-green",
    featured: true,
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2484&q=80",
    readTime: "5 min"
  },
  {
    title: "Inventário sem complicação: judicial vs extrajudicial",
    excerpt: "Entenda qual modalidade é ideal para seu caso e economize tempo e dinheiro na partilha de bens...",
    date: "10 Jan 2024",
    icon: ScrollText,
    color: "light-gold",
    featured: false,
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
    readTime: "4 min"
  },
  {
    title: "Guarda compartilhada: direitos dos filhos em primeiro lugar",
    excerpt: "Como funciona na prática e por que é a melhor opção para o desenvolvimento das crianças...",
    date: "05 Jan 2024",
    icon: Users,
    color: "warm-brown",
    featured: false,
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
    readTime: "6 min"
  }
];

export default function Blog() {
  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <section id="blog" className="py-20 warm-gradient relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-[hsl(var(--light-gold))]/5 rounded-full animate-float-slow"></div>
        <div className="absolute bottom-32 right-16 w-16 h-16 bg-[hsl(var(--warm-brown))]/8 rounded-full animate-float-medium"></div>
        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-[hsl(var(--soft-green))]/30 rounded-full animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--dark-brown))] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Aprenda com quem entende
          </h2>
          <p className="text-lg text-[hsl(var(--dark-brown))]/80 max-w-2xl mx-auto">
            Orientações práticas e dicas valiosas para resolver suas dúvidas jurídicas de forma simples e clara
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Featured Post */}
          {featuredPost && (
            <article className="lg:row-span-2 group cursor-pointer">
              <div className="card-elegant rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-3 relative">
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-30 transition-opacity duration-500 z-10"></div>
                
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
                  
                  {/* Featured Badge */}
                  <div className="absolute top-4 left-4 bg-[hsl(var(--warm-brown))] text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center">
                    <BookOpen className="w-3 h-3 mr-1" />
                    Destaque
                  </div>
                  
                  {/* Read Time */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-[hsl(var(--dark-brown))] px-2 py-1 rounded-full text-xs font-medium">
                    {featuredPost.readTime} de leitura
                  </div>
                </div>
                
                <div className="p-8 relative z-20">
                  <div className={`w-14 h-14 bg-[hsl(var(--${featuredPost.color}))]/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[hsl(var(--${featuredPost.color}))]/20 transition-all duration-300`}>
                    <featuredPost.icon className={`text-[hsl(var(--${featuredPost.color}))] h-7 w-7 group-hover:scale-110 transition-transform duration-300`} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-[hsl(var(--dark-brown))] mb-4 group-hover:text-[hsl(var(--warm-brown))] transition-colors line-clamp-2">
                    {featuredPost.title}
                  </h3>
                  
                  <p className="text-[hsl(var(--dark-brown))]/70 mb-6 line-clamp-3">
                    {featuredPost.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-xs text-[hsl(var(--dark-brown))]/60">
                      <Calendar className="mr-2 h-3 w-3" />
                      <span>{featuredPost.date}</span>
                    </div>
                    
                    <button className="inline-flex items-center bg-[hsl(var(--warm-brown))] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[hsl(var(--dark-brown))] transition-all duration-300 group-hover:scale-105">
                      Leia mais
                      <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Regular Posts */}
          <div className="space-y-6">
            {regularPosts.map((post, index) => {
              const IconComponent = post.icon;
              return (
                <article key={index} className="group cursor-pointer">
                  <div className="card-elegant rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 relative">
                    <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-10"></div>
                    
                    <div className="flex">
                      <div className="relative w-32 h-32 flex-shrink-0 overflow-hidden">
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20"></div>
                      </div>
                      
                      <div className="flex-1 p-6 relative z-20">
                        <div className="flex items-start justify-between mb-3">
                          <div className={`w-10 h-10 bg-[hsl(var(--${post.color}))]/10 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-[hsl(var(--${post.color}))]/20 transition-all duration-300`}>
                            <IconComponent className={`text-[hsl(var(--${post.color}))] h-5 w-5 group-hover:scale-110 transition-transform duration-300`} />
                          </div>
                          <span className="text-xs text-[hsl(var(--dark-brown))]/60 bg-[hsl(var(--soft-beige))]/50 px-2 py-1 rounded-full">
                            {post.readTime}
                          </span>
                        </div>
                        
                        <h3 className="font-bold text-[hsl(var(--dark-brown))] mb-2 group-hover:text-[hsl(var(--warm-brown))] transition-colors text-sm line-clamp-2">
                          {post.title}
                        </h3>
                        
                        <p className="text-[hsl(var(--dark-brown))]/70 text-xs mb-3 line-clamp-2">
                          {post.excerpt}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-xs text-[hsl(var(--dark-brown))]/60">
                            <Calendar className="mr-1 h-3 w-3" />
                            <span>{post.date}</span>
                          </div>
                          
                          <button className="text-[hsl(var(--warm-brown))] hover:text-[hsl(var(--dark-brown))] font-semibold text-xs flex items-center group-hover:scale-105 transition-all duration-300">
                            Leia mais
                            <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform duration-300" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-[hsl(var(--soft-beige))]/30 to-[hsl(var(--cream))]/40 rounded-2xl p-8 border border-[hsl(var(--warm-brown))]/10">
          <h3 className="text-xl font-bold text-[hsl(var(--dark-brown))] mb-4">Tem dúvidas sobre seu caso?</h3>
          <p className="text-[hsl(var(--dark-brown))]/80 mb-6">Vamos conversar! Explico tudo de forma clara e personalizada para sua situação.</p>
          <a 
            href="#contato" 
            className="inline-flex items-center bg-[hsl(var(--warm-brown))] text-white px-6 py-3 rounded-full font-semibold hover:bg-[hsl(var(--dark-brown))] hover:scale-105 transition-all duration-300 group shadow-lg"
          >
            Conversar sobre meu caso
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}
