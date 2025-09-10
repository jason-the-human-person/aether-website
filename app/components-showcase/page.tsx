"use client"

import dynamic from "next/dynamic"

const ComponentShowcase = dynamic(() => import("@aethernest/ui").then(mod => ({ default: mod.ComponentShowcase })), {
  ssr: false
})

export default function ComponentsShowcasePage() {
  return (
    <div className="min-h-screen bg-background">
      <ComponentShowcase />
    </div>
  )
}
