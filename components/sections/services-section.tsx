"use client"

import { useReveal } from "@/hooks/use-reveal"
import { SolutionCard } from "@/components/cards/solution-card" // Import SolutionCard

export function ServicesSection() {
  const { ref, isVisible } = useReveal(0.3)

  return (
    <section
      ref={ref}
      className="flex h-screen w-screen shrink-0 snap-start items-center px-6 pt-20 md:px-12 md:pt-0 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div
          className={`mb-12 transition-all duration-700 md:mb-16 ${
            isVisible ? "translate-y-0 opacity-100" : "-translate-y-12 opacity-0"
          }`}
        >
          <h2 className="mb-2 font-sans text-5xl font-light tracking-tight text-foreground md:text-6xl lg:text-7xl uppercase">
            Our Solution
          </h2>
          <p className="font-mono text-sm text-foreground/60 md:text-base">/ How it works in 4 steps</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 md:gap-x-16 md:gap-y-12 lg:gap-x-24">
          {[
            {
              number: "01",
              title: "Automatic Data Capture",
              description: "Connect gateway webhooks and settlement APIs in minutes",
              icon: "⚡",
              direction: "top",
            },
            {
              number: "02",
              title: "Merchant Setup",
              description: "Define MDR %, GST, and custom charge rules once",
              icon: "⚙️",
              direction: "right",
            },
            {
              number: "03",
              title: "Reconciliation Engine",
              description: "Automatic calculation and mismatch detection",
              icon: "🔍",
              direction: "left",
            },
            {
              number: "04",
              title: "Clear Explanations",
              description: "Human-readable breakdown of every charge",
              icon: "📊",
              direction: "bottom",
            },
          ].map((service, i) => (
            <SolutionCard key={i} service={service} index={i} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}
