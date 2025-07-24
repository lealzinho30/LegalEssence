import { useState } from "react";
import { MessageCircle, Mail, MapPin, Send, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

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
    <section id="contato" className="py-20 bg-[hsl(var(--cream))]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--dark-brown))] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Vamos conversar?
          </h2>
          <p className="text-lg text-[hsl(var(--dark-brown))]/80">
            Conte seu caso e descubra como posso ajudar você
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="card-elegant rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 relative overflow-hidden group">
            <div className="absolute inset-0 soft-glow opacity-50"></div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-[hsl(var(--dark-brown))] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Conte seu caso
              </h3>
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
                className="w-full bg-[#5c4a3d] hover:bg-[#7d6047] text-white hover:scale-105 hover:shadow-lg py-4 h-auto transition-all duration-300 group border-2 border-[#5c4a3d] shadow-lg font-semibold relative z-20"
                disabled={submitContactForm.isPending}
                style={{ color: 'white !important', backgroundColor: '#5c4a3d' }}
              >
                {submitContactForm.isPending ? (
                  <span style={{ color: 'white' }}>Enviando...</span>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" style={{ color: 'white' }} />
                    <span style={{ color: 'white' }}>Enviar mensagem</span>
                  </>
                )}
              </Button>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* CTA Principal para Consulta */}
            <div className="card-elegant rounded-2xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-500 group relative overflow-hidden bg-gradient-to-br from-[hsl(var(--warm-brown))]/5 to-[hsl(var(--dark-brown))]/5">
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
              <div className="relative z-10 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--dark-brown))] to-[hsl(var(--warm-brown))] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <Calendar className="text-white h-8 w-8 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h4 className="font-bold text-[hsl(var(--dark-brown))] mb-2 text-lg">Agende sua Consulta</h4>
                <p className="text-[hsl(var(--dark-brown))]/70 text-sm mb-4">
                  Primeira consulta para entender seu caso e traçar a melhor estratégia
                </p>
                <a 
                  href="https://wa.me/5511952442436?text=Olá! Gostaria de agendar uma consulta para conversar sobre meu caso." 
                  className="inline-flex items-center bg-gradient-to-r from-[#5c4a3d] to-[#7d6047] text-white px-6 py-3 rounded-full font-semibold hover:scale-105 hover:shadow-lg transition-all duration-300 group/btn shadow-md"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'white !important' }}
                >
                  <Calendar className="mr-2 h-4 w-4 group-hover/btn:scale-110 transition-transform duration-300" style={{ color: 'white' }} />
                  <span style={{ color: 'white' }}>Agendar Agora</span>
                </a>
              </div>
            </div>
            <div className="card-elegant rounded-2xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-[hsl(var(--soft-green))]/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-[hsl(var(--soft-green))]/20 group-hover:scale-110 transition-all duration-300">
                    <MessageCircle className="text-[hsl(var(--soft-green))] h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                <div>
                  <h4 className="font-semibold text-[hsl(var(--dark-brown))]">WhatsApp</h4>
                  <p className="text-[hsl(var(--dark-brown))]/60">(11) 95244-2436</p>
                </div>
              </div>
                <p className="text-[hsl(var(--dark-brown))]/80 text-sm">
                  Atendimento rápido e direto pelo WhatsApp. Respondo pessoalmente suas mensagens.
                </p>
              </div>
            </div>

            <div className="card-elegant rounded-2xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-[hsl(var(--warm-brown))]/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-[hsl(var(--warm-brown))]/20 group-hover:scale-110 transition-all duration-300">
                    <Mail className="text-[hsl(var(--warm-brown))] h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                <div>
                  <h4 className="font-semibold text-[hsl(var(--dark-brown))]">E-mail</h4>
                  <p className="text-[hsl(var(--dark-brown))]/60">contato@biancaweber.adv.br</p>
                </div>
              </div>
                <p className="text-[hsl(var(--dark-brown))]/80 text-sm">
                  Para casos mais complexos ou documentos, prefere o e-mail.
                </p>
              </div>
            </div>

            <div className="card-elegant rounded-2xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-[hsl(var(--light-gold))]/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-[hsl(var(--light-gold))]/20 group-hover:scale-110 transition-all duration-300">
                    <MapPin className="text-[hsl(var(--light-gold))] h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                <div>
                  <h4 className="font-semibold text-[hsl(var(--dark-brown))]">Escritório</h4>
                  <p className="text-[hsl(var(--dark-brown))]/60">São Paulo - SP</p>
                </div>
              </div>
                <p className="text-[hsl(var(--dark-brown))]/80 text-sm">
                  Atendimento presencial em ambiente acolhedor e moderno.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
