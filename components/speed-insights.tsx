"use client"

import { useEffect } from "react"
import { usePathname, useSearchParams } from "next/navigation"

export function SpeedInsights() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    // This would be replaced with actual Vercel Speed Insights code
    // when deployed on Vercel
  }, [pathname, searchParams])

  return null
}
