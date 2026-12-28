import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Rénovation Maison Ancienne Lyon | Pisé & Pierre',
  description: 'Rénovation maison ancienne Lyon et région. Maisons en pisé, pierre, corps de ferme. Rénovation lourde, extension, rénovation énergétique. Premier échange gratuit.',
  alternates: {
    canonical: '/renovation-maison-lyon',
  },
  openGraph: {
    title: 'Rénovation Maison Ancienne Lyon | prôto.architecture',
    description: 'Rénovation maison ancienne Lyon et région. Maisons en pisé, pierre, corps de ferme. Rénovation lourde et énergétique.',
    url: 'https://proto-architecture.fr/renovation-maison-lyon',
    locale: 'fr_FR',
    type: 'website',
    siteName: 'prôto.architecture',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rénovation Maison Ancienne Lyon | prôto.architecture',
    description: 'Rénovation maison ancienne Lyon et région. Maisons en pisé, pierre, corps de ferme. Rénovation lourde et énergétique.',
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RenovationMaisonLyonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
