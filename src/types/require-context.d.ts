import type { StaticImageData } from 'next/image'

declare global {
  /** Images d'un dossier, chargées au build avec require.context */
  interface ImageContext {
    keys(): string[];
    (key: string): { default: StaticImageData };
  }

  namespace NodeJS {
    interface Require {
      context(directory: string, useSubdirectories: boolean, regExp: RegExp): ImageContext;
    }
  }
}
