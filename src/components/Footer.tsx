import Link from "next/link";
import { Instagram, Star } from "lucide-react";
import { SERVICE_LINKS } from "@/data/services";

const Footer = () => {
  return (
    <footer className="bg-background text-foreground py-12">
      <div className="container mx-auto px-8">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:items-end">
          {/* Brand - Left */}
          <div className="space-y-2 flex flex-col justify-start">
            <h3 className="text-2xl font-bold tracking-tighter">prôto.</h3>
            <p className="text-xs text-muted-foreground leading-tight max-w-[320px]">
              Atelier d'architecture lyonnais dédié à la rénovation écologique et durable.
            </p>
            <a
              href="https://www.instagram.com/proto.architecture/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-accent-text transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" strokeWidth={2} />
              @proto.architecture
            </a>
            <a
              href="https://maps.google.com/?cid=6522312676909855040"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-accent-text transition-colors"
            >
              <Star className="w-3.5 h-3.5" strokeWidth={2} />
              Avis Google
            </a>
          </div>

          {/* Empty middle column */}
          <div></div>

          {/* Camille Brachet - Right */}
          <div className="space-y-2 flex flex-col justify-start items-end text-right">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Camille Brachet</h4>
            <p className="text-xs text-muted-foreground leading-tight max-w-[320px]">
              Architecte EPFL inscrite à l'ordre des architectes Auvergne-Rhône-Alpes
            </p>

            <div className="flex items-center gap-5">
              <a 
                href="https://www.epfl.ch/" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="EPFL"
                className="opacity-60 hover:opacity-100 transition-opacity"
              >
                <img 
                  src="/logo-epfl.svg"
                  width={182}
                  height={53}
                  loading="lazy"
                  alt="EPFL"
                  className="h-5 w-auto"
                />
              </a>

              <a 
                href="https://www.architectes.org/" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Ordre des Architectes"
                className="opacity-60 hover:opacity-100 transition-opacity"
              >
                <img
                  src="/logo-ordre-architectes.png"
                  width={247}
                  height={48}
                  loading="lazy"
                  alt="Ordre des Architectes"
                  className="h-5 w-auto"
                />
              </a>
            </div>
            
          </div>
        </div>

        {/* Bottom bar: discreet service links + legal notice */}
        <div className="mt-8 pt-6 border-t border-border flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-muted-foreground">
          <nav aria-label="Services">
            <ul className="flex flex-wrap gap-x-4">
              {SERVICE_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="inline-block py-1 hover:text-accent-text transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href="/mentions-legales" className="shrink-0 py-1 hover:text-accent-text transition-colors">
            Mentions légales
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
