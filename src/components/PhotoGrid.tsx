"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react"

const PREVIEW = 5

// One large and four small photos. A tap opens them all full screen (swipe, arrow keys and Esc work).
export default function PhotoGrid({ images, label }: { images: string[]; label: string }) {
  const [open, setOpen] = useState(-1)
  const dialog = useRef<HTMLDialogElement>(null)
  const touchX = useRef<number | null>(null)
  const n = images.length
  const go = useCallback((d: number) => setOpen((i) => (i + d + n) % n), [n])
  const isOpen = open >= 0

  useEffect(() => {
    if (!isOpen) return
    const d = dialog.current
    d?.showModal()
    document.documentElement.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1)
      if (e.key === "ArrowLeft") go(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.documentElement.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [isOpen, go])

  const round = "absolute flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/25"

  return (
    <div className="relative">
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:grid-rows-2 md:gap-3">
        {images.slice(0, PREVIEW).map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            className={`group relative overflow-hidden rounded-xl bg-[#e9e3d6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:rounded-2xl ${i === 0 ? "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto" : "aspect-[4/3]"}`}
            aria-label={`Show ${label} photo ${i + 1} of ${n}`}
          >
            <Image
              src={src}
              alt={`${label} ${i + 1}`}
              fill
              sizes={i === 0 ? "(max-width: 768px) 100vw, 576px" : "(max-width: 768px) 50vw, 288px"}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </button>
        ))}
      </div>
      {n > PREVIEW && (
        <button
          type="button"
          onClick={() => setOpen(0)}
          className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-forest/20 bg-white px-5 text-[15px] font-semibold text-forest transition-colors hover:border-forest md:absolute md:bottom-4 md:right-4 md:mt-0 md:w-auto md:border-transparent md:shadow-lg"
        >
          <Images className="h-4 w-4" aria-hidden="true" /> Show all {n} photos
        </button>
      )}

      {isOpen && (
        <dialog
          ref={dialog}
          onClose={() => setOpen(-1)}
          aria-label={`${label} photos`}
          className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-[#0f1411] text-white backdrop:bg-[#0f1411]"
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return
            const dx = e.changedTouches[0].clientX - touchX.current
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
            touchX.current = null
          }}
        >
          <div className="absolute inset-x-0 bottom-20 top-16 md:inset-x-24">
            <Image key={images[open]} src={images[open]} alt={`${label} ${open + 1}`} fill sizes="100vw" className="object-contain" />
          </div>
          <p className="absolute left-5 top-6 text-sm tabular-nums text-white/70">{open + 1} / {n}</p>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={`${round} right-3 top-2`}><X className="h-6 w-6" /></button>
          <button type="button" aria-label="Previous" onClick={() => go(-1)} className={`${round} bottom-4 left-4 md:bottom-auto md:top-1/2 md:-translate-y-1/2`}><ChevronLeft className="h-6 w-6" /></button>
          <button type="button" aria-label="Next" onClick={() => go(1)} className={`${round} bottom-4 right-4 md:bottom-auto md:top-1/2 md:-translate-y-1/2`}><ChevronRight className="h-6 w-6" /></button>
        </dialog>
      )}
    </div>
  )
}
