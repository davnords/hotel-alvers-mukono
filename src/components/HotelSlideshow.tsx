"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

// Photo slideshow under "Welcome to Hotel Alvers". Changes picture every 5 seconds,
// pauses while the mouse is over it, and can be swiped on a phone.
const slides = [
  { src: "/hotel/slides/garden-tree.jpg", caption: "Our garden" },
  { src: "/hotel/slides/front-flags.jpg", caption: "Hotel Alvers, Mukono" },
  { src: "/hotel/restaurant.jpeg", caption: "Restaurant & garden terrace" },
  { src: "/hotel/slides/garden-table.jpg", caption: "A quiet table in the garden" },
  { src: "/food/picture-1.jpeg", caption: "Fresh local food" },
  { src: "/hotel/slides/driveway.jpg", caption: "Secure parking on site" },
  { src: "/booking/gallery/dinner-1.jpg", caption: "Dinners & celebrations" },
  { src: "/hotel/picture-1.jpg", caption: "Rooms with garden view" },
]

const DELAY = 5000

export default function HotelSlideshow() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef<number | null>(null)
  const n = slides.length
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n])

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    if (paused || reduce) return
    const t = setTimeout(() => go(i + 1), DELAY)
    return () => clearTimeout(t)
  }, [i, paused, go])

  return (
    <div
      className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#e9e3d6] sm:aspect-[16/9] md:rounded-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1))
        touchX.current = null
      }}
      aria-roledescription="carousel"
      aria-label="Photos of Hotel Alvers"
    >
      {slides.map((s, k) => (
        <Image
          key={s.src}
          src={s.src}
          alt={s.caption}
          fill
          sizes="(max-width: 1200px) 100vw, 1152px"
          className={`object-cover transition-opacity duration-1000 ease-in-out ${k === i ? "opacity-100" : "opacity-0"}`}
          aria-hidden={k !== i}
        />
      ))}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-5 pb-6 pt-24 text-left md:px-8 md:pb-8">
        <p className="font-display text-2xl text-white md:text-3xl">{slides[i].caption}</p>
      </div>

      <button type="button" onClick={() => go(i - 1)} aria-label="Previous photo"
        className="absolute right-[68px] bottom-5 md:right-20 md:bottom-7 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-forest transition-colors hover:bg-white">
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button type="button" onClick={() => go(i + 1)} aria-label="Next photo"
        className="absolute right-4 bottom-5 md:right-7 md:bottom-7 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-forest transition-colors hover:bg-white">
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="absolute inset-x-5 top-4 flex gap-1.5 md:inset-x-8 md:top-6">
        {slides.map((s, k) => (
          <button key={s.src} type="button" onClick={() => go(k)} aria-label={`Show photo ${k + 1}: ${s.caption}`} className="flex h-6 flex-1 items-center">
            <span className={`h-[3px] w-full rounded-full transition-colors duration-500 ${k === i ? "bg-white" : "bg-white/40"}`} />
          </button>
        ))}
      </div>
    </div>
  )
}
