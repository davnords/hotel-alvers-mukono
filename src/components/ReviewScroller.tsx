"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

// Swipe sideways on a phone, arrows on a computer.
export default function ReviewScroller({ heading, children }: { heading: React.ReactNode; children: React.ReactNode }) {
  const list = useRef<HTMLUListElement>(null)
  const move = (d: number) => list.current?.scrollBy({ left: d * 380, behavior: "smooth" })
  const round = "flex h-12 w-12 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors hover:border-forest"
  return (
    <>
      <div className="mb-8 flex items-end justify-between gap-6 md:mb-14">
        {heading}
        <div className="hidden shrink-0 gap-2 md:flex">
          <button type="button" className={round} onClick={() => move(-1)} aria-label="Previous reviews"><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" className={round} onClick={() => move(1)} aria-label="More reviews"><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>
      <ul ref={list} tabIndex={0} aria-label="Guest reviews"
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pt-1 md:mx-0 md:scroll-px-0 md:gap-5 md:px-0">
        {children}
      </ul>
    </>
  )
}
