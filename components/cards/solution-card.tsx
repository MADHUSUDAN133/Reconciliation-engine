"use client"

export function SolutionCard({
  service,
  index,
  isVisible,
}: {
  service: { number: string; title: string; description: string; icon: string; direction: string }
  index: number
  isVisible: boolean
}) {
  const getRevealClass = () => {
    if (!isVisible) {
      switch (service.direction) {
        case "left":
          return "-translate-x-16 opacity-0"
        case "right":
          return "translate-x-16 opacity-0"
        case "top":
          return "-translate-y-16 opacity-0"
        case "bottom":
          return "translate-y-16 opacity-0"
        default:
          return "translate-y-12 opacity-0"
      }
    }
    return "translate-x-0 translate-y-0 opacity-100"
  }

  return (
    <div
      className={`group rounded-xl border border-foreground/10 bg-foreground/5 backdrop-blur-sm p-6 transition-all duration-700 hover:border-foreground/20 hover:bg-foreground/10 md:p-8 ${getRevealClass()}`}
      style={{
        transitionDelay: `${index * 150}ms`,
      }}
    >
      <div className="mb-4 flex items-baseline gap-3 md:gap-4">
        <span className="text-3xl transition-transform group-hover:scale-110 md:text-4xl">{service.icon}</span>
        <span className="font-mono text-sm text-foreground/60 md:text-base">{service.number}</span>
      </div>
      <h3 className="mb-3 font-sans text-xl font-light text-foreground transition-transform group-hover:translate-x-1 md:text-2xl text-expand uppercase" style={{ animationDelay: `${100 + index * 50}ms` }}>{service.title}</h3>
      <p className="text-sm leading-relaxed text-foreground/80 md:text-base">{service.description}</p>
    </div>
  )
}
