import { useState } from "react";
import { Menu, X } from "lucide-react";
import biancaPhoto from "@assets/image_1753310861101.png";
import biancaLogo from "@assets/image_1753310896027.png";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { href: "#inicio", label: "Início" },
    { href: "#sobre", label: "Sobre" },
    { href: "#servicos", label: "Serviços" },
    { href: "#atendimento", label: "Atendimento" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#blog", label: "Blog" },
  ];

  return (
    <nav className="fixed w-full top-0 z-50 nav-sticky border-b border-[hsl(var(--soft-beige))]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo and Photo Integration */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-4">
              {/* Professional Photo */}
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[hsl(var(--warm-brown))]/20 shadow-sm">
                <img 
                  src={biancaPhoto} 
                  alt="Bianca Weber" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Logo */}
              <div className="h-12">
                <img 
                  src={biancaLogo} 
                  alt="Bianca Weber - Advocacia & Consultoria Jurídica" 
                  className="h-full w-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[hsl(var(--dark-brown))] hover:text-[hsl(var(--warm-brown))] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contato"
              className="bg-[hsl(var(--warm-brown))] text-white px-6 py-2 rounded-full hover:bg-[hsl(var(--dark-brown))] transition-colors"
            >
              Contato
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-[hsl(var(--warm-brown))]" />
            ) : (
              <Menu className="h-6 w-6 text-[hsl(var(--warm-brown))]" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-[hsl(var(--soft-beige))]/30">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[hsl(var(--dark-brown))] hover:text-[hsl(var(--warm-brown))] transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contato"
                className="bg-[hsl(var(--warm-brown))] text-white px-6 py-2 rounded-full hover:bg-[hsl(var(--dark-brown))] transition-colors text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Contato
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
