"use client"

import { useCallback, useEffect, useRef, useState } from "react"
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
      className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5 aspect-[4/3] sm:aspect-[16/9] bg-[#e9e3d6]"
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
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={s.src}
          src={s.src}
          alt={s.caption}
          loading={k < 2 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${k === i ? "opacity-100" : "opacity-0"}`}
          aria-hidden={k !== i}
        />
      ))}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-5 pb-10 pt-12 text-left">
        <p className="text-white text-lg font-semibold drop-shadow">{slides[i].caption}</p>
      </div>

      <button type="button" onClick={() => go(i - 1)} aria-label="Previous photo"
        className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-[#22372B] shadow hover:bg-white">
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button type="button" onClick={() => go(i + 1)} aria-label="Next photo"
        className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-[#22372B] shadow hover:bg-white">
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="absolute bottom-3 inset-x-0 flex justify-center gap-2">
        {slides.map((s, k) => (
          <button key={s.src} type="button" onClick={() => go(k)} aria-label={`Show photo ${k + 1}: ${s.caption}`}
            className={`h-2.5 rounded-full transition-all ${k === i ? "w-6 bg-[#C4742E]" : "w-2.5 bg-white/80 hover:bg-white"}`} />
        ))}
      </div>
    </div>
  )
}
