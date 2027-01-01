'use client'

import type { ReactNode } from 'react'
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/toaster"
import GridOverlay from "@/components/GridOverlay"
import { Analytics } from '@/components/Analytics'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <TooltipProvider>
      <Toaster />
      <div className="relative">
        <GridOverlay />
        {children}
      </div>
      <Analytics />
    </TooltipProvider>
  )
}
