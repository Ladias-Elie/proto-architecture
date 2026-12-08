import Link from "next/link";
import { Instagram, Star } from "lucide-react";

const SERVICE_LINKS = [
  { href: "/architecte-renovation-lyon", label: "Architecte rénovation Lyon" },
  { href: "/renovation-appartement-lyon", label: "Rénovation d'appartement" },
  { href: "/renovation-maison-lyon", label: "Rénovation de maison ancienne" },
  { href: "/extension-maison-lyon", label: "Extension de maison" },
  { href: "/mobilier-sur-mesure-lyon", label: "Mobilier sur mesure" },
];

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
              className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-accent transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" strokeWidth={2} />
              @proto.architecture
            </a>
            <a
              href="https://maps.google.com/?cid=6522312676909855040"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-accent transition-colors"
            >
              <Star className="w-3.5 h-3.5" strokeWidth={2} />
              Avis Google
            </a>
          </div>

          {/* Services - Middle */}
          <nav aria-label="Services" className="space-y-2 flex flex-col justify-start md:items-center">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Services</p>
            <ul className="space-y-1 md:text-center">
              {SERVICE_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-xs text-muted-foreground hover:text-accent transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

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
                  src="https://www.epfl.ch/wp/5.5/wp-content/themes/wp-theme-2018/assets/svg/epfl-logo.svg" 
                  alt="EPFL" 
                  className="h-5"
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
                  alt="Ordre des Architectes"
                  className="h-5"
                />
              </a>
            </div>
            
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-xs text-muted-foreground">
          <Link href="/mentions-legales" className="hover:text-accent transition-colors">
            Mentions légales
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
