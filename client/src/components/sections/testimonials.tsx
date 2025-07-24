import { Star, User } from "lucide-react";
import TestimonialCard from "@/components/ui/testimonial-card";
import ImageUpload from "@/components/ui/image-upload";
import { useState } from "react";

const testimonials = [
  {
    name: "Maria Silva",
    role: "Divórcio consensual",
    content: "A Bianca me acolheu em um momento muito difícil. Sua forma jovem e moderna de explicar tudo me deu muita segurança. Recomendo de olhos fechados!",
    rating: 5
  },
  {
    name: "João Santos", 
    role: "Inventário extrajudicial",
    content: "Processo que achei que seria complicado se tornou simples com a Bianca. Ela explica tudo de forma clara e está sempre disponível no WhatsApp.",
    rating: 5
  },
  {
    name: "Ana Costa",
    role: "Regulamentação de guarda", 
    content: "A diferença está no atendimento humanizado. Bianca entende que por trás do processo existem pessoas e sentimentos. Excelente profissional!",
    rating: 5
  }
];

export default function Testimonials() {
  const [familyImage, setFamilyImage] = useState<string | undefined>(undefined);
  const [careImage, setCareImage] = useState<string | undefined>(undefined);

  const handleFamilyImageUpload = (file: File, preview: string) => {
    setFamilyImage(preview);
    // Here you could also upload to your server/storage
  };

  const handleCareImageUpload = (file: File, preview: string) => {
    setCareImage(preview);
    // Here you could also upload to your server/storage
  };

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
          <ImageUpload
            title="Famílias reunidas através do direito"
            subtitle="Clique para adicionar uma imagem representativa"
            currentImage={familyImage}
            onImageUpload={handleFamilyImageUpload}
            onImageRemove={() => setFamilyImage(undefined)}
          />
          <ImageUpload
            title="Cuidado e proteção em cada caso"
            subtitle="Clique para adicionar uma imagem representativa"
            currentImage={careImage}
            onImageUpload={handleCareImageUpload}
            onImageRemove={() => setCareImage(undefined)}
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              name={testimonial.name}
              role={testimonial.role}
              content={testimonial.content}
              rating={testimonial.rating}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
