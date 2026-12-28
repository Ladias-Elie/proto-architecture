import { Metadata } from 'next'
import { DEFAULT_OG_IMAGE } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'À propos | Camille Brachet, Architecte Lyon',
  description: "prôto.architecture, atelier d'architecture à Lyon fondé par Camille Brachet (EPFL). Rénovation écologique et transformation durable du bâti existant.",
  alternates: {
    canonical: '/a-propos',
  },
  openGraph: {
    title: 'À propos | prôto.architecture',
    description: "Atelier d'architecture à Lyon fondé par Camille Brachet (EPFL). Rénovation écologique et transformation durable.",
    url: 'https://proto-architecture.fr/a-propos',
    locale: 'fr_FR',
    type: 'website',
    siteName: 'prôto.architecture',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'À propos | prôto.architecture',
    description: "Atelier d'architecture à Lyon fondé par Camille Brachet (EPFL). Rénovation écologique et transformation durable.",
    images: [DEFAULT_OG_IMAGE.url],
  },
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
