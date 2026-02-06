import type React from 'react'

import { GrainOverlay } from '@/components/grain-overlay'

export default function ReconciliationLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>

      <GrainOverlay />
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50" />
      <div className="relative z-0">
        {children}
      </div>
    </>
  )
}
