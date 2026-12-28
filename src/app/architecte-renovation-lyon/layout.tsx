import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Architecte Rénovation Lyon | Appartements & Maisons',
  description: 'Architecte rénovation Lyon et alentours. Appartements anciens, maisons en pisé, en pierre, corps de ferme. Matériaux biosourcés. Premier échange gratuit.',
  alternates: {
    canonical: '/architecte-renovation-lyon',
  },
  openGraph: {
    title: 'Architecte Rénovation Lyon | prôto.architecture',
    description: 'Architecte rénovation Lyon. Appartements anciens, maisons en pisé, en pierre, corps de ferme. Matériaux biosourcés.',
    url: 'https://proto-architecture.fr/architecte-renovation-lyon',
    locale: 'fr_FR',
    type: 'website',
    siteName: 'prôto.architecture',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Architecte Rénovation Lyon | prôto.architecture',
    description: 'Architecte rénovation Lyon. Appartements anciens, maisons en pisé, en pierre, corps de ferme. Matériaux biosourcés.',
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function ArchitecteRenovationLyonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
