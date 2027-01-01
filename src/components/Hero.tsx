'use client'

import Link from "next/link";
import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/renovation-maison-village-960.webp";
import heroImageSmall from "@/assets/renovation-maison-village-640.webp";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    aboutSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden bg-background">
      {/* Grid overlay moved to global `GridOverlay` component in App.tsx */}
      
      <div className="container mx-auto px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Typography */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-6">
              <p className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none text-balance">
                prôto.<br/>
                architecture
              </p>

              <h1 className="text-xl md:text-2xl font-light leading-relaxed max-w-xl text-balance">
                Architecte écologique à Lyon, rénovation d'appartements et de maisons anciennes
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="text-base px-8 py-6">
                <Link href="/#contact">Parler de mon projet</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base px-8 py-6">
                <Link href="/projets">Voir les réalisations</Link>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Premier échange gratuit • Architecte EPFL inscrite à l'Ordre
            </p>
          </div>

          {/* Right: Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={heroImage.src}
                srcSet={`${heroImageSmall.src} ${heroImageSmall.width}w, ${heroImage.src} ${heroImage.width}w`}
                sizes="(min-width: 1400px) 530px, (min-width: 1024px) 40vw, calc(100vw - 4rem)"
                width={heroImage.width}
                height={heroImage.height}
                fetchPriority="high"
                alt="Rénovation architecturale Lyon - transformation maison village"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Frame effect */}
              <div className="absolute inset-0 border-4 border-background pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
        
      <button 
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
        aria-label="Défiler vers le bas"
      >
        <ArrowDown className="w-4 h-4 animate-bounce" strokeWidth={2} />
      </button>
    </section>
  );
};

export default Hero;
