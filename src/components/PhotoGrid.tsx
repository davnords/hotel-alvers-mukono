"use client"

import { useCallback, useEffect, useState } from "react"

// Small clickable thumbnails; a click opens the photo large (arrows / Esc work too).
export default function PhotoGrid({ images, label }: { images: string[]; label: string }) {
  const [open, setOpen] = useState(-1)
  const close = useCallback(() => setOpen(-1), [])
  const next = useCallback(() => setOpen((i) => (i + 1) % images.length), [images.length])
  const prev = useCallback(() => setOpen((i) => (i - 1 + images.length) % images.length), [images.length])

  useEffect(() => {
    if (open < 0) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      if (e.key === "ArrowRight") next()
      if (e.key === "ArrowLeft") prev()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, close, next, prev])

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-w-5xl mx-auto">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-[#e9e3d6] ring-1 ring-black/5 cursor-zoom-in focus-visible:outline focus-visible:outline-3 focus-visible:outline-[#C4742E]"
            aria-label={`Show ${label} photo ${i + 1} of ${images.length}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`${label} ${i + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {open >= 0 && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f1411]/90 p-4"
          onClick={close}
          role="dialog"
          aria-label={`${label} photo`}
        >
          <figure className="m-0 text-center text-white" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images[open]} alt={`${label} ${open + 1}`} className="mx-auto max-h-[80vh] max-w-[92vw] rounded-lg" />
            <figcaption className="mt-2 text-sm text-gray-300">{open + 1} / {images.length}</figcaption>
          </figure>
          <button type="button" aria-label="Previous" onClick={(e) => { e.stopPropagation(); prev() }}
            className="absolute left-3 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/15 text-4xl leading-none text-white hover:bg-white/30">‹</button>
          <button type="button" aria-label="Next" onClick={(e) => { e.stopPropagation(); next() }}
            className="absolute right-3 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/15 text-4xl leading-none text-white hover:bg-white/30">›</button>
          <button type="button" aria-label="Close" onClick={close}
            className="absolute right-3 top-3 h-12 w-12 rounded-full bg-white/15 text-3xl leading-none text-white hover:bg-white/30">×</button>
        </div>
      )}
    </>
  )
}
