import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Rénovation Appartement Lyon | Architecte',
  description: 'Rénovation appartement Lyon par une architecte inscrite à l\'Ordre. Canuts Croix-Rousse, haussmannien, années 60. Cuisine, salle de bain. Matériaux écologiques.',
  alternates: {
    canonical: '/renovation-appartement-lyon',
  },
  openGraph: {
    title: 'Rénovation Appartement Lyon | prôto.architecture',
    description: 'Rénovation appartement Lyon par une architecte inscrite à l\'Ordre. Canuts, haussmannien, années 60. Matériaux écologiques.',
    url: 'https://proto-architecture.fr/renovation-appartement-lyon',
    locale: 'fr_FR',
    type: 'website',
    siteName: 'prôto.architecture',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rénovation Appartement Lyon | prôto.architecture',
    description: 'Rénovation appartement Lyon par une architecte inscrite à l\'Ordre. Canuts, haussmannien, années 60. Matériaux écologiques.',
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RenovationAppartementLyonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
