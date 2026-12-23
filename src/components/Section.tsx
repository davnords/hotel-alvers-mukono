import { cn } from "@/lib/utils"

// Same spacing, width and heading style for every section on the homepage.
export function Section({ tone = "white", className, children }: { tone?: "white" | "surface"; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("section px-5 py-16 md:px-8 md:py-28", tone === "surface" ? "bg-surface" : "bg-white", className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </div>
  )
}

export function Heading({ children, intro, className }: { children: React.ReactNode; intro?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("reveal mb-8 md:mb-14", className)}>
      <h2 className="text-balance font-display text-[2.35rem] font-normal leading-[1.05] tracking-[-0.02em] text-forest md:text-[3.5rem]">{children}</h2>
      {intro && <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-[#5b625d]">{intro}</p>}
    </div>
  )
}
