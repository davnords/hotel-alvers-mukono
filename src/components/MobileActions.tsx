"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Phone } from "lucide-react"
import { WhatsApp } from "@/assets/icons"
import { SHOW_BOOKING_LINKS } from "@/lib/booking/shared"

// Phones only: call, WhatsApp and book, always within reach of the thumb once the first screen is scrolled past.
export default function MobileActions() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const hero = document.getElementById("hero")
    if (!hero) return
    const o = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0))
    o.observe(hero)
    return () => o.disconnect()
  }, [])
  const round = "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-forest/15 bg-white text-forest"
  return (
    <div
      data-show={show}
      className={`mobile-actions fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-black/5 bg-white/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-[transform,visibility] duration-300 md:hidden ${show ? "visible" : "invisible translate-y-full"}`}
    >
      <a href="tel:+256392176623" className={round} aria-label="Call the hotel"><Phone className="h-5 w-5" /></a>
      <a href="https://wa.me/256752601770" target="_blank" rel="noopener noreferrer" className={round} aria-label="WhatsApp the hotel"><WhatsApp className="h-6 w-6" /></a>
      {SHOW_BOOKING_LINKS && (
        <Link href="/booking" className="flex h-12 flex-1 items-center justify-center rounded-full bg-brand text-base font-semibold text-white">Book a room</Link>
      )}
    </div>
  )
}
