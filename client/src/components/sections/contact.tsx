import { useState } from "react";
import { MessageCircle, Mail, MapPin, Send, Calendar, Clock, Heart } from "lucide-react";
import { SiWhatsapp, SiGmail } from "react-icons/si";
import { MdDateRange } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import biancaPhoto from "@assets/image_1753328615765.png";

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  caseType: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactForm>({
    name: "",
    email: "",
    phone: "",
    caseType: "",
    message: ""
  });

  const { toast } = useToast();

  const submitContactForm = useMutation({
    mutationFn: async (data: ContactForm) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Mensagem enviada!",
        description: "Entraremos em contato em breve. Obrigada!"
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        caseType: "",
        message: ""
      });
    },
    onError: () => {
      toast({
        title: "Erro ao enviar mensagem",
        description: "Tente novamente ou entre em contato pelo WhatsApp.",
        variant: "destructive"
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha nome, email e mensagem.",
        variant: "destructive"
      });
      return;
    }
    submitContactForm.mutate(formData);
  };

  const handleInputChange = (field: keyof ContactForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contato" className="py-20 relative overflow-hidden">
      {/* Sophisticated Background Animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--cream))] via-[hsl(var(--soft-beige))]/35 via-[hsl(var(--warm-brown))]/8 to-[hsl(var(--light-gold))]/12 animate-gradient-shift"></div>
      
      {/* Elegant floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/5 left-1/6 w-28 h-28 bg-gradient-to-br from-[hsl(var(--light-gold))]/12 to-[hsl(var(--warm-brown))]/8 rounded-full blur-2xl animate-float-gentle"></div>
        <div className="absolute bottom-1/4 right-1/5 w-36 h-36 bg-gradient-to-tl from-[hsl(var(--rose-gold))]/10 to-[hsl(var(--sage-green))]/6 rounded-full blur-2xl animate-float-gentle-2"></div>
        <div className="absolute top-1/2 right-1/3 w-8 h-8 border border-[hsl(var(--warm-brown))]/10 rotate-45 animate-float-gentle-3"></div>
        <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-[hsl(var(--light-gold))]/18 rounded-full animate-pulse-subtle"></div>
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-[hsl(var(--sage-green))]/20 rounded-full animate-fade-in-out"></div>
        <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-[hsl(var(--warm-brown))]/25 rounded-full animate-fade-in-out"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--dark-brown))] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Vamos conversar?
          </h2>
          <p className="text-lg text-[hsl(var(--dark-brown))]/80 max-w-2xl mx-auto">
            Conte seu caso e descubra como posso ajudar você a resolver sua questão jurídica
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form - Larger */}
          <div className="lg:col-span-2">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden group border border-[hsl(var(--warm-brown))]/10">
              <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--light-gold))]/5 via-transparent to-[hsl(var(--warm-brown))]/5"></div>
              <div className="flex items-center mb-8">
                  <div className="flex items-center">
                    <img 
                      src={biancaPhoto} 
                      alt="Bianca Weber" 
                      className="w-16 h-16 rounded-full object-cover shadow-lg border-3 border-white mr-4"
                    />
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-[hsl(var(--dark-brown))] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                        Conte seu caso
                      </h3>
                      <p className="text-[hsl(var(--dark-brown))]/70 text-sm">
                        Você fala diretamente comigo, <span className="font-semibold text-[hsl(var(--warm-brown))]">Bianca Weber</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Trust Message */}
                <div className="bg-gradient-to-r from-[hsl(var(--soft-beige))]/50 to-[hsl(var(--cream))]/50 rounded-2xl p-4 mb-8 border-l-4 border-[hsl(var(--warm-brown))]">
                  <div className="flex items-center">
                    <Heart className="text-[hsl(var(--warm-brown))] h-5 w-5 mr-3 flex-shrink-0" />
                    <p className="text-[hsl(var(--dark-brown))]/90 text-sm italic">
                      "Prometo te responder com atenção e cuidado, geralmente dentro de 24h."
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-[hsl(var(--dark-brown))] font-medium">
                  Nome completo *
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="Seu nome completo"
                  className="mt-2"
                  required
                />
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email" className="text-[hsl(var(--dark-brown))] font-medium">
                    E-mail *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="seu@email.com"
                    className="mt-2"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-[hsl(var(--dark-brown))] font-medium">
                    WhatsApp
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="mt-2"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="caseType" className="text-[hsl(var(--dark-brown))] font-medium">
                  Tipo de caso
                </Label>
                <Select value={formData.caseType} onValueChange={(value) => handleInputChange("caseType", value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Selecione o tipo de caso" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="direito-familia">Direito de Família</SelectItem>
                    <SelectItem value="inventario">Inventário</SelectItem>
                    <SelectItem value="outro">Outro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="message" className="text-[hsl(var(--dark-brown))] font-medium">
                  Conte seu caso *
                </Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  placeholder="Descreva brevemente sua situação..."
                  className="mt-2 resize-none"
                  rows={4}
                  required
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-[hsl(var(--dark-brown))] to-[hsl(var(--warm-brown))] hover:from-[hsl(var(--warm-brown))] hover:to-[hsl(var(--dark-brown))] text-white hover:scale-105 hover:shadow-2xl py-6 h-auto transition-all duration-300 group shadow-xl font-bold text-lg relative overflow-hidden"
                disabled={submitContactForm.isPending}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {submitContactForm.isPending ? (
                  <span className="relative z-10">Enviando...</span>
                ) : (
                  <>
                    <Send className="mr-3 h-5 w-5 group-hover:translate-x-1 group-hover:scale-110 transition-all duration-300 relative z-10" />
                    <span className="relative z-10">Enviar mensagem</span>
                  </>
                )}
              </Button>
                </form>
            </div>
          </div>

          {/* Contact Info - Smaller Column */}
          <div className="space-y-6">
            {/* WhatsApp Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-500 group relative overflow-hidden border border-[hsl(var(--soft-green))]/20">
              <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--soft-green))]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-all duration-300 shadow-lg">
                    <SiWhatsapp className="text-white h-8 w-8 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h4 className="font-bold text-[hsl(var(--dark-brown))] text-lg mb-1">WhatsApp</h4>
                  <p className="text-[hsl(var(--dark-brown))]/70 font-semibold">(11) 95244-2436</p>
                </div>
                <p className="text-[hsl(var(--dark-brown))]/80 text-sm text-center leading-relaxed">
                  Atendimento rápido e direto. Respondo pessoalmente suas mensagens.
                </p>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-500 group relative overflow-hidden border border-[hsl(var(--light-gold))]/20">
              <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--light-gold))]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#DB4437] to-[#C23321] rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-all duration-300 shadow-lg">
                    <SiGmail className="text-white h-8 w-8 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h4 className="font-bold text-[hsl(var(--dark-brown))] text-lg mb-1">E-mail</h4>
                  <p className="text-[hsl(var(--dark-brown))]/70 font-semibold text-sm">contato@biancaweber.adv.br</p>
                </div>
                <p className="text-[hsl(var(--dark-brown))]/80 text-sm text-center leading-relaxed">
                  Para casos complexos ou documentos, prefere o e-mail.
                </p>
              </div>
            </div>


          </div>
        </div>
      </div>
    </section>
  );
}
