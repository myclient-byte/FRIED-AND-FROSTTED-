'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Maximize2, X } from 'lucide-react'
import { Eyebrow } from '@/components/brand-ui'

export function MenuCard3D() {
  const cardRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Fallback backdrop light-dismiss for browsers without native dialog closedby="any" (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
    }
    let pressedOutside = false
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e)
    }
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close()
    }
    dialog.addEventListener('pointerdown', onDown)
    dialog.addEventListener('pointerup', onUp)
    return () => {
      dialog.removeEventListener('pointerdown', onDown)
      dialog.removeEventListener('pointerup', onUp)
    }
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === 'touch' || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
      active: true,
    })
  }

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })

  const openModal = () => {
    dialogRef.current?.showModal()
  }

  return (
    <section aria-labelledby="full-menu-card-heading" className="mb-12 rounded-3xl bg-peach/45 p-6 ring-1 ring-border md:p-10">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-4">
          <Eyebrow>Counter menu</Eyebrow>
          <h2 id="full-menu-card-heading" className="text-3xl leading-tight font-bold tracking-tight md:text-4xl">
            Our Complete <span className="font-script font-normal text-primary-text">Menu Card.</span>
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Browse our full counter menu at a glance — from snacks and wings to Khao Suey, burgers, combos, desserts and cold drinks.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={openModal}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Maximize2 className="size-4" aria-hidden="true" />
              View Full Size
            </button>
          </div>
        </div>

        <div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          className="menu-card-3d-stage relative mx-auto w-full max-w-2xl [perspective:1400px]"
        >
          <button
            type="button"
            onClick={openModal}
            aria-label="Open full-size Fried and Frossted menu card"
            className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-2xl"
          >
            <div
              className="menu-card-3d-float relative aspect-[1024/724] w-full overflow-hidden rounded-2xl bg-card ring-1 ring-chocolate/15 shadow-[0_26px_55px_-14px_rgba(24,13,7,0.38)] transition-transform duration-300 ease-out"
              style={
                tilt.active
                  ? {
                      transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(14px) scale(1.015)`,
                    }
                  : undefined
              }
            >
              <Image
                src="/images/optimized/full-menu-card.webp"
                alt="Complete Fried and Frossted trifold menu card showing Snacks to Share, Wingin' It, Fried Momo, Khao Suey, Gourmet Burger, Sweet Endings, Combos and Quench Your Thirst"
                fill
                sizes="(min-width: 1024px) 52vw, 95vw"
                quality={85}
                className="object-contain"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 248, 238, 0.28) 0%, transparent 55%)`,
                }}
              />
            </div>
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="menu-modal-title"
        className="m-auto w-[min(95vw,68rem)] max-h-[92dvh] overflow-auto rounded-3xl bg-card p-4 text-foreground shadow-2xl md:p-6"
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <h1 id="menu-modal-title" className="text-lg font-bold tracking-tight">
            Fried and Frossted — Full Menu Card
          </h1>
          <form method="dialog">
            <button
              type="submit"
              autoFocus
              aria-label="Close full menu card"
              className="inline-flex size-10 items-center justify-center rounded-full bg-peach/70 text-chocolate transition-colors hover:bg-peach focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </form>
        </div>
        <div className="relative aspect-[1024/724] w-full overflow-hidden rounded-2xl border border-border bg-card">
          <Image
            src="/images/optimized/full-menu-card.webp"
            alt="Complete Fried and Frossted trifold menu card"
            fill
            sizes="95vw"
            quality={85}
            className="object-contain"
          />
        </div>
      </dialog>
    </section>
  )
}
