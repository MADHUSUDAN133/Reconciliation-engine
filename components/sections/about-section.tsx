"use client"

import { MagneticButton } from "@/components/magnetic-button"
import { useReveal } from "@/hooks/use-reveal"

export function AboutSection({ scrollToSection }: { scrollToSection?: (index: number) => void }) {
  const { ref, isVisible } = useReveal(0.3)

  return (
    <section
      ref={ref}
      className="flex h-screen w-screen shrink-0 snap-start items-center px-4 pt-20 md:px-12 md:pt-0 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div
          className={`mb-12 transition-all duration-700 md:mb-16 ${
            isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
          }`}
        >
          <h2 className="mb-2 font-sans text-5xl font-light tracking-tight text-foreground md:text-6xl lg:text-7xl uppercase">
            Charges Breakdown
          </h2>
          <p className="font-mono text-sm text-foreground/60 md:text-base">/ Core feature preview</p>
        </div>

        <div className="space-y-4 md:space-y-6">
          <div
            className={`rounded-2xl border border-foreground/10 bg-foreground/5 backdrop-blur-md overflow-hidden transition-all duration-700 ${
              isVisible ? "scale-100 opacity-100" : "scale-95 opacity-0"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm md:text-base">
                <thead>
                  <tr className="border-b border-foreground/10">
                    <th className="px-4 py-3 md:px-6 md:py-4 text-left font-mono text-xs text-foreground/60 md:text-sm">Transaction</th>
                    <th className="px-4 py-3 md:px-6 md:py-4 text-right font-mono text-xs text-foreground/60 md:text-sm">Amount</th>
                    <th className="px-4 py-3 md:px-6 md:py-4 text-right font-mono text-xs text-foreground/60 md:text-sm">MDR</th>
                    <th className="px-4 py-3 md:px-6 md:py-4 text-right font-mono text-xs text-foreground/60 md:text-sm">GST</th>
                    <th className="px-4 py-3 md:px-6 md:py-4 text-right font-mono text-xs text-foreground/60 md:text-sm">Expected</th>
                    <th className="px-4 py-3 md:px-6 md:py-4 text-right font-mono text-xs text-foreground/60 md:text-sm">Actual</th>
                    <th className="px-4 py-3 md:px-6 md:py-4 text-center font-mono text-xs text-foreground/60 md:text-sm">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-foreground/5">
                  {[
                    { id: "TXN001", amount: "₹10,000", mdr: "₹330", gst: "₹60", expected: "₹390", actual: "₹390", status: "Matched" },
                    { id: "TXN002", amount: "₹25,000", mdr: "₹825", gst: "₹149", expected: "₹974", actual: "₹1,025", status: "Mismatch" },
                    { id: "TXN003", amount: "₹15,500", mdr: "₹512", gst: "₹92", expected: "₹604", actual: "₹604", status: "Matched" },
                    { id: "TXN004", amount: "₹8,750", mdr: "₹289", gst: "₹52", expected: "₹341", actual: "₹310", status: "Mismatch" },
                  ].map((row, i) => (
                    <tr
                      key={i}
                      className="hover:bg-foreground/5 transition-colors group"
                      style={{ transitionDelay: `${300 + i * 50}ms` }}
                    >
                      <td className="px-4 py-3 md:px-6 md:py-4 font-mono text-foreground/80">{row.id}</td>
                      <td className="px-4 py-3 md:px-6 md:py-4 text-right text-foreground">{row.amount}</td>
                      <td className="px-4 py-3 md:px-6 md:py-4 text-right text-foreground/80">{row.mdr}</td>
                      <td className="px-4 py-3 md:px-6 md:py-4 text-right text-foreground/80">{row.gst}</td>
                      <td className="px-4 py-3 md:px-6 md:py-4 text-right text-foreground/80">{row.expected}</td>
                      <td className="px-4 py-3 md:px-6 md:py-4 text-right font-light text-foreground">{row.actual}</td>
                      <td className="px-4 py-3 md:px-6 md:py-4 text-center">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-mono transition-colors ${
                            row.status === "Matched"
                              ? "bg-foreground/10 text-foreground"
                              : "bg-accent/20 text-accent"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={`flex flex-wrap gap-3 transition-all duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          style={{ transitionDelay: "800ms" }}>
            <MagneticButton size="lg" variant="primary" onClick={() => scrollToSection?.(4)}>
              Get Started Now
            </MagneticButton>
            <MagneticButton size="lg" variant="secondary" onClick={() => scrollToSection?.(1)}>
              View Problem
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  )
}
