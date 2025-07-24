import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  rating: number;
}

export default function TestimonialCard({ name, role, content, rating }: TestimonialCardProps) {
  return (
    <div className="card-elegant rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 group cursor-default relative overflow-hidden fade-in">
      <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="relative z-10">
        {/* Rating */}
        <div className="flex mb-4">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} className="w-5 h-5 text-[hsl(var(--light-gold))] fill-current" />
          ))}
        </div>
        
        {/* Content */}
        <blockquote className="text-[hsl(var(--dark-brown))]/80 mb-6 italic leading-relaxed">
          "{content}"
        </blockquote>
        
        {/* Author */}
        <div className="flex items-center">
          <div className="w-12 h-12 bg-gradient-to-br from-[hsl(var(--warm-brown))]/20 to-[hsl(var(--light-gold))]/20 rounded-full flex items-center justify-center mr-4">
            <span className="text-[hsl(var(--dark-brown))] font-semibold text-lg">
              {name.charAt(0)}
            </span>
          </div>
          <div>
            <p className="font-semibold text-[hsl(var(--dark-brown))]">{name}</p>
            <p className="text-[hsl(var(--dark-brown))]/60 text-sm">{role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}