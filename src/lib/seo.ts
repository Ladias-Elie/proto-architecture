/**
 * Next.js replaces (does not merge) the parent `openGraph` object, so every page
 * that defines its own must list the share image again.
 */
export const DEFAULT_OG_IMAGE = {
  url: '/og-default.jpg',
  width: 1200,
  height: 630,
  alt: 'prôto.architecture — Architecte Rénovation Lyon',
}
