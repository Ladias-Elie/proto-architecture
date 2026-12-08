import type { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: "Mentions légales du site proto-architecture.fr : éditeur, inscription à l'Ordre des architectes, hébergement.",
  alternates: {
    canonical: '/mentions-legales',
  },
  // Page exclue des moteurs de recherche pour limiter l'exposition de l'adresse.
  robots: {
    index: false,
    follow: true,
  },
}

// Informations légales de l'éditeur — à tenir à jour en cas de changement.
const EDITEUR = {
  denomination: '[À COMPLÉTER : dénomination sociale]',
  formeJuridique: "EURL (société d'architecture)",
  capital: '[À COMPLÉTER : montant] €',
  adresse: '3 cours Gambetta, 69003 Lyon',
  siret: '913 285 466 00029',
  rcs: 'RCS Lyon 913 285 466',
  ordreSociete: 'S23362',
  architecte: 'Camille Brachet',
  ordreArchitecte: '089384',
  email: 'mail@proto-architecture.fr',
  telephone: '07 82 15 63 64',
  telephoneHref: '+33782156364',
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-3">
    <h2 className="text-xl font-bold tracking-tight">{title}</h2>
    <div className="space-y-2 text-muted-foreground leading-relaxed">{children}</div>
  </section>
)

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-32 pb-20">
        <div className="container mx-auto px-8 max-w-3xl space-y-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">Mentions légales</h1>

          <Section title="Éditeur du site">
            <p>
              Le site proto-architecture.fr est édité par {EDITEUR.denomination}, {EDITEUR.formeJuridique} au
              capital de {EDITEUR.capital}, exerçant sous le nom commercial prôto.architecture.
            </p>
            <p>
              Siège social : {EDITEUR.adresse}
              <br />
              SIRET : {EDITEUR.siret} — {EDITEUR.rcs}
              <br />
              Email : <a href={`mailto:${EDITEUR.email}`} className="underline hover:text-accent">{EDITEUR.email}</a>
              <br />
              Téléphone : <a href={`tel:${EDITEUR.telephoneHref}`} className="underline hover:text-accent">{EDITEUR.telephone}</a>
            </p>
          </Section>

          <Section title="Profession réglementée">
            <p>
              Architecte : titre professionnel délivré en France. Société inscrite au tableau de l'Ordre des
              architectes, Conseil régional Auvergne-Rhône-Alpes, sous le numéro {EDITEUR.ordreSociete}.
            </p>
            <p>
              {EDITEUR.architecte}, architecte diplômée de l'École Polytechnique Fédérale de Lausanne (EPFL),
              inscrite au tableau de l'Ordre des architectes, Conseil régional Auvergne-Rhône-Alpes, sous le
              numéro {EDITEUR.ordreArchitecte}.
            </p>
            <p>
              Règles professionnelles : loi n° 77-2 du 3 janvier 1977 sur l'architecture et code de déontologie
              des architectes (décret n° 80-217 du 20 mars 1980), consultables sur{' '}
              <a
                href="https://www.architectes.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-accent"
              >
                architectes.org
              </a>
              .
            </p>
          </Section>

          <Section title="Directrice de la publication">
            <p>{EDITEUR.architecte}</p>
          </Section>

          <Section title="Hébergement">
            <p>
              GitHub, Inc. (service GitHub Pages)
              <br />
              88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis
              <br />
              <a
                href="https://github.com/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-accent"
              >
                github.com/contact
              </a>
            </p>
          </Section>

          <Section title="Propriété intellectuelle">
            <p>
              L'ensemble des contenus de ce site (textes, photographies, plans, logos) est la propriété de
              prôto.architecture ou de ses partenaires, sauf mention contraire. Toute reproduction ou
              utilisation, totale ou partielle, sans autorisation écrite préalable est interdite.
            </p>
          </Section>

          <Section title="Données personnelles">
            <p>
              Les informations transmises via le formulaire de contact (nom, email, téléphone, message) sont
              utilisées uniquement pour répondre à votre demande et ne sont ni vendues ni cédées à des tiers.
              Conformément au RGPD, vous pouvez demander l'accès, la rectification ou la suppression de vos
              données en écrivant à{' '}
              <a href={`mailto:${EDITEUR.email}`} className="underline hover:text-accent">{EDITEUR.email}</a>.
            </p>
          </Section>

          <p className="text-sm text-muted-foreground">
            <Link href="/" className="underline hover:text-accent">Retour à l'accueil</Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
