"use client"

import { useReveal } from "@/hooks/use-reveal"
import { ProblemCard } from "@/components/cards/problem-card" // Import ProblemCard

export function WorkSection() {
  const { ref, isVisible } = useReveal(0.3)

  return (
    <section
      ref={ref}
      className="flex h-screen w-screen shrink-0 snap-start items-center px-6 pt-20 md:px-12 md:pt-0 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div
          className={`mb-12 transition-all duration-700 md:mb-16 ${
            isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
          }`}
        >
          <h2 className="mb-2 font-sans text-5xl font-light tracking-tight text-foreground md:text-6xl lg:text-7xl uppercase">
            The Problem
          </h2>
          <p className="font-mono text-sm text-foreground/60 md:text-base">/ What merchants face</p>
        </div>

        <div className="space-y-6 md:space-y-8">
          {[
            {
              number: "01",
              title: "Invisible Deductions",
              category: "Merchants only see net settlement amounts",
              description: "Payment gateways show numbers but no clear explanation",
              direction: "left",
            },
            {
              number: "02",
              title: "Complexity at Scale",
              category: "Multiple charge types: MDR, GST, refunds, chargebacks",
              description: "Manual reconciliation is time-consuming and error-prone",
              direction: "right",
            },
            {
              number: "03",
              title: "Hidden Revenue Loss",
              category: "No verification against pricing agreements",
              description: "Silent revenue loss from undetected mismatches",
              direction: "left",
            },
          ].map((problem, i) => (
            <ProblemCard key={i} problem={problem} index={i} isVisible={isVisible} />
          ))}
        </div>

        <div className={`mt-12 rounded-2xl border border-foreground/10 bg-foreground/5 backdrop-blur-md p-6 transition-all duration-700 md:p-8 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
        }`}
        style={{ transitionDelay: "600ms" }}>
          <p className="text-lg font-light italic text-foreground md:text-xl">
            "Digital payment charges exist, but transparency does not."
          </p>
        </div>
      </div>
    </section>
  )
}
