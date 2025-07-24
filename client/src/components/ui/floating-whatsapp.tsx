import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/5511952442436"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[hsl(var(--soft-green))] w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:bg-[hsl(var(--soft-green))]/90 hover:scale-125 hover:shadow-2xl transition-all duration-300 floating-element pulse-soft hover:rotate-12 hover:animate-none text-[hsl(var(--cream))]"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="h-8 w-8" />
    </a>
  );
}
