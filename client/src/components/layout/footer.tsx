import { Instagram, Linkedin, MessageCircle, Calendar, Mail, MapPin } from "lucide-react";
import biancaPhoto from "@assets/image_1753310861101.png";
import biancaLogo from "@assets/image_1753310896027.png";

export default function Footer() {
  const navLinks = [
    { href: "#inicio", label: "Início" },
    { href: "#sobre", label: "Sobre" },
    { href: "#servicos", label: "Serviços" },
    { href: "#atendimento", label: "Atendimento" },
    { href: "#blog", label: "Blog" },
    { href: "#contato", label: "Contato" }
  ];

  return (
    <footer className="bg-[hsl(var(--dark-brown))] text-[hsl(var(--cream))] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo and Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-4 mb-4 text-[#5c4a3d]">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-[hsl(var(--warm-brown))]/30">
                <img 
                  src={biancaPhoto} 
                  alt="Bianca Weber" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-10">
                <img 
                  src={biancaLogo} 
                  alt="Bianca Weber - Advocacia & Consultoria Jurídica" 
                  className="h-full w-auto object-contain brightness-0 invert opacity-90"
                />
              </div>
            </div>
            <p className="text-[hsl(var(--cream))]/80 mb-6 max-w-md">
              Direito humano e acolhimento em cada caso. Especialista em Direito de Família e Inventário com atendimento humanizado e moderno.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-[hsl(var(--warm-brown))]/20 rounded-full flex items-center justify-center hover:bg-[hsl(var(--warm-brown))]/30 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="text-[hsl(var(--warm-brown))] h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-[hsl(var(--warm-brown))]/20 rounded-full flex items-center justify-center hover:bg-[hsl(var(--warm-brown))]/30 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="text-[hsl(var(--warm-brown))] h-5 w-5" />
              </a>
              <a 
                href="https://wa.me/5511952442436" 
                className="w-10 h-10 bg-[hsl(var(--warm-brown))]/20 rounded-full flex items-center justify-center hover:bg-[hsl(var(--warm-brown))]/30 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <MessageCircle className="text-[hsl(var(--warm-brown))] h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-[hsl(var(--cream))] mb-4">Navegação</h4>
            <ul className="space-y-2 text-[hsl(var(--cream))]/70">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[hsl(var(--warm-brown))] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-[hsl(var(--cream))] mb-4">Contato</h4>
            <div className="space-y-3 text-[hsl(var(--cream))]/70">
              <div className="flex items-center">
                <MessageCircle className="mr-3 text-[hsl(var(--warm-brown))] h-4 w-4 flex-shrink-0" />
                <span>(11) 95244-2436</span>
              </div>
              <div className="flex items-center">
                <Mail className="mr-3 text-[hsl(var(--warm-brown))] h-4 w-4 flex-shrink-0" />
                <span>contato@biancaweber.adv.br</span>
              </div>
              <div className="flex items-start">
                <MapPin className="mr-3 text-[hsl(var(--warm-brown))] h-4 w-4 flex-shrink-0 mt-1" />
                <span>São Paulo - SP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[hsl(var(--cream))]/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-[hsl(var(--cream))]/60 text-sm mb-4 md:mb-0">
            © 2024 Bianca Weber. Todos os direitos reservados.
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-[hsl(var(--warm-brown))]/20 px-3 py-1 rounded-full text-xs text-[hsl(var(--warm-brown))]">
              OAB/SP 999.999
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
