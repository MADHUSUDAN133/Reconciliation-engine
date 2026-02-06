"use client"

export function ProblemCard({
  problem,
  index,
  isVisible,
}: {
  problem: { number: string; title: string; category: string; description: string; direction: string }
  index: number
  isVisible: boolean
}) {
  const getRevealClass = () => {
    if (!isVisible) {
      return problem.direction === "left" ? "-translate-x-16 opacity-0" : "translate-x-16 opacity-0"
    }
    return "translate-x-0 opacity-100"
  }

  return (
    <div
      className={`group rounded-xl border border-foreground/10 bg-foreground/5 backdrop-blur-sm p-6 transition-all duration-700 hover:border-foreground/30 hover:bg-foreground/10 md:p-8 ${getRevealClass()}`}
      style={{
        transitionDelay: `${index * 150}ms`,
      }}
    >
      <div className="flex items-start gap-4 md:gap-6">
        <div className="text-3xl font-light text-foreground/40 group-hover:text-foreground/60 transition-colors md:text-4xl">
          {problem.number}
        </div>
        <div className="flex-1">
          <h3 className="mb-2 font-sans text-xl font-light text-foreground transition-colors group-hover:text-foreground md:text-2xl text-expand uppercase" style={{ animationDelay: `${100 + index * 50}ms` }}>
            {problem.title}
          </h3>
          <p className="mb-1 font-mono text-xs text-foreground/60 md:text-sm">{problem.category}</p>
          <p className="text-sm leading-relaxed text-foreground/80 md:text-base">{problem.description}</p>
        </div>
      </div>
    </div>
  )
}
