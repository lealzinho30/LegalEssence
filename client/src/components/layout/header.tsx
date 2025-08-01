import { useState } from "react";
import { Menu, X } from "lucide-react";
import biancaPhoto from "@assets/image_1753328615765.png";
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
          {/* Logo Only */}
          <div className="flex items-center">
            <div className="h-12 transition-transform duration-300 hover:scale-105 cursor-pointer">
              <img 
                src={biancaLogo} 
                alt="Bianca Weber - Advocacia & Consultoria Jurídica" 
                className="h-full w-auto object-contain"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.querySelector(item.href);
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-[hsl(var(--dark-brown))] hover:text-[hsl(var(--warm-brown))] transition-all duration-300 hover:scale-105 relative group cursor-pointer"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[hsl(var(--warm-brown))] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a
              href="/portal"
              className="bg-[hsl(var(--soft-green))] text-[hsl(var(--cream))] px-4 py-2 rounded-full hover:bg-[hsl(var(--soft-green))]/90 transition-all duration-300 hover:scale-105 hover:shadow-lg text-sm"
            >
              Portal do Cliente
            </a>
            <a
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-[hsl(var(--warm-brown))] text-[hsl(var(--cream))] px-6 py-2 rounded-full hover:bg-[hsl(var(--dark-brown))] transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              Contato
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-full hover:bg-[hsl(var(--soft-beige))]/30 transition-all duration-300 hover:scale-110"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-[hsl(var(--warm-brown))] transition-transform duration-300 rotate-180" />
            ) : (
              <Menu className="h-6 w-6 text-[hsl(var(--warm-brown))] transition-transform duration-300" />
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
                  className="text-[hsl(var(--dark-brown))] hover:text-[hsl(var(--warm-brown))] transition-colors cursor-pointer"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMenuOpen(false);
                    const element = document.querySelector(item.href);
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/portal"
                className="bg-[hsl(var(--soft-green))] text-[hsl(var(--cream))] px-4 py-2 rounded-full hover:bg-[hsl(var(--soft-green))]/80 transition-colors text-center text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                Portal do Cliente
              </a>
              <a
                href="#contato"
                className="bg-[hsl(var(--warm-brown))] text-[hsl(var(--cream))] px-6 py-2 rounded-full hover:bg-[hsl(var(--dark-brown))] transition-colors text-center cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
                }}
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
