import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-border/40 bg-background/50 backdrop-blur-sm">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Vitor.dev. Todos os direitos reservados.
        </p>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          Feito com <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" /> e muito código.
        </div>
      </div>
    </footer>
  );
}
