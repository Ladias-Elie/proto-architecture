import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Extension Maison Lyon | Surélévation & Agrandissement',
  description: 'Extension maison Lyon et région. Surélévation, agrandissement, véranda, combles. Intégration architecturale et matériaux biosourcés. Premier échange gratuit.',
  alternates: {
    canonical: '/extension-maison-lyon',
  },
  openGraph: {
    title: 'Extension Maison Lyon | prôto.architecture',
    description: 'Extension maison Lyon et région. Surélévation, agrandissement, véranda, combles. Matériaux biosourcés.',
    url: 'https://proto-architecture.fr/extension-maison-lyon',
    locale: 'fr_FR',
    type: 'website',
    siteName: 'prôto.architecture',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Extension Maison Lyon | prôto.architecture',
    description: 'Extension maison Lyon et région. Surélévation, agrandissement, véranda, combles. Matériaux biosourcés.',
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function ExtensionMaisonLyonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
