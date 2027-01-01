'use client'

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { cn } from '@/lib/utils'

// Clé de site reCAPTCHA v2 ("Je ne suis pas un robot") — publique, sans risque dans le code.
// La clé secrète associée est configurée dans EmailJS, qui vérifie le jeton côté serveur.
export const RECAPTCHA_SITE_KEY = '6LfAbEIuAAAAAOpvB5KoxdyIFmggnkmXHRI7HPzg'

type Grecaptcha = {
  render: (
    container: HTMLElement,
    params: {
      sitekey: string
      size?: 'normal' | 'compact'
      callback?: (token: string) => void
      'expired-callback'?: () => void
      'error-callback'?: () => void
    }
  ) => number
  reset: (widgetId?: number) => void
}

declare global {
  interface Window {
    grecaptcha?: Grecaptcha
    __onRecaptchaLoad?: () => void
  }
}

let loader: Promise<Grecaptcha> | null = null

function loadRecaptcha(): Promise<Grecaptcha> {
  if (loader) return loader
  loader = new Promise((resolve, reject) => {
    if (window.grecaptcha?.render) {
      resolve(window.grecaptcha)
      return
    }
    window.__onRecaptchaLoad = () => resolve(window.grecaptcha!)
    const script = document.createElement('script')
    script.src = 'https://www.google.com/recaptcha/api.js?onload=__onRecaptchaLoad&render=explicit&hl=fr'
    script.async = true
    script.defer = true
    script.onerror = () => {
      loader = null
      reject(new Error('Impossible de charger reCAPTCHA'))
    }
    document.head.appendChild(script)
  })
  return loader
}

export type RecaptchaHandle = { reset: () => void }

type RecaptchaProps = {
  onChange: (token: string | null) => void
  className?: string
}

const Recaptcha = forwardRef<RecaptchaHandle, RecaptchaProps>(({ onChange, className }, ref) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetIdRef = useRef<number | null>(null)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  useImperativeHandle(ref, () => ({
    reset: () => {
      try {
        if (widgetIdRef.current !== null) window.grecaptcha?.reset(widgetIdRef.current)
      } catch {
        // Widget déjà retiré du DOM : rien à réinitialiser.
      }
      onChangeRef.current(null)
    },
  }))

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let cancelled = false

    const renderWidget = () => loadRecaptcha()
      .then((grecaptcha) => {
        const el = containerRef.current
        if (cancelled || !el || widgetIdRef.current !== null) return
        widgetIdRef.current = grecaptcha.render(el, {
          sitekey: RECAPTCHA_SITE_KEY,
          // Le widget standard fait 304px : on passe en compact sur les écrans étroits.
          // (offsetWidth vaut 0 si le widget est rendu dans une étape masquée : on garde alors la taille normale.)
          size: el.offsetWidth > 0 && el.offsetWidth < 304 ? 'compact' : 'normal',
          callback: (token) => onChangeRef.current(token),
          'expired-callback': () => onChangeRef.current(null),
          'error-callback': () => onChangeRef.current(null),
        })
      })
      .catch((error) => console.error(error))

    // reCAPTCHA pèse ~400 Ko et dépose des cookies Google : on ne le charge
    // que lorsque le visiteur approche du formulaire.
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        renderWidget()
      },
      { rootMargin: '600px 0px' }
    )
    observer.observe(container)

    return () => {
      cancelled = true
      observer.disconnect()
    }
  }, [])

  // Hauteur du widget réservée pour limiter le décalage du bouton d'envoi au chargement.
  return <div ref={containerRef} className={cn('min-h-[78px]', className)} />
})

Recaptcha.displayName = 'Recaptcha'

export default Recaptcha
