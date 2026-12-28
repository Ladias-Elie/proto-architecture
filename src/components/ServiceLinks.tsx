import Link from "next/link";
import { SERVICE_LINKS } from "@/data/services";

/** Liens vers les pages de services, sans la page courante. */
const ServiceLinks = ({ title, current }: { title: string; current?: string }) => (
  <section className="py-16 bg-background">
    <div className="container mx-auto px-8 max-w-6xl">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tighter mb-8">{title}</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SERVICE_LINKS.filter((service) => service.href !== current).map((service) => (
          <li key={service.href}>
            <Link
              href={service.href}
              className="group flex h-full items-center justify-between gap-4 border-2 border-border hover:border-foreground transition-colors p-5 font-semibold"
            >
              {service.label}
              <span className="text-accent group-hover:translate-x-1 transition-transform" aria-hidden>→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ServiceLinks;
