'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { brand } from '@/lib/brand'
import { videoReviews } from '@/lib/reviews'
import { InstagramIcon } from '@/components/brand-ui'

// Duplicate the 5 unique reels once (10 total) so the loop spans >1152px seamlessly.
const fullTrack = [...videoReviews, ...videoReviews]

export function InstagramReviewMarquee() {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const [inView, setInView] = useState(false)
  const [paused, setPaused] = useState(false)
  const [activeAudioIndex, setActiveAudioIndex] = useState<number | null>(null)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = (matches: boolean) => {
      setReducedMotion(matches)
      if (matches) {
        for (const v of videoRefs.current) {
          v?.pause()
        }
      }
    }
    syncMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => syncMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '300px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inView || reducedMotion) return
    for (const v of videoRefs.current) {
      if (!v) continue
      v.play().catch(() => {
        // Autoplay may be blocked by browser policy; user can still unmute/play manually.
      })
    }
  }, [inView, reducedMotion])

  useEffect(() => {
    videoRefs.current.forEach((v, idx) => {
      if (!v) return
      v.muted = activeAudioIndex !== idx
      if (activeAudioIndex === idx) {
        v.play().catch(() => {})
      }
    })
  }, [activeAudioIndex])

  const toggleAudio = (idx: number) => {
    setActiveAudioIndex((prev) => (prev === idx ? null : idx))
  }

  return (
    <div ref={containerRef} className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href={brand.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 text-xs font-semibold tracking-[0.25em] text-peach uppercase transition-colors hover:text-cream"
        >
          <InstagramIcon className="size-4 text-primary" />
          From Instagram · {brand.instagramFollowers} followers
        </a>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 px-3.5 py-1.5 text-xs font-semibold text-cream/90 transition-colors hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
          {paused ? 'Resume' : 'Pause'}
        </button>
      </div>

      <div
        className="marquee-wrap overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
        role="region"
        aria-label="Instagram customer video reviews"
      >
        <ul
          data-paused={paused ? 'true' : 'false'}
          className="marquee-ltr flex w-max gap-4 py-1"
        >
          {fullTrack.map((item, idx) => {
            const isPrimary = idx < videoReviews.length
            const isUnmuted = activeAudioIndex === idx
            return (
              <li
                key={`${item.id}-${idx}`}
                aria-hidden={!isPrimary ? true : undefined}
                className="relative aspect-[9/14] w-52 shrink-0 overflow-hidden rounded-2xl bg-espresso ring-1 ring-cream/15 shadow-xl shadow-espresso/40 sm:w-56 md:w-60"
              >
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el
                  }}
                  src={inView ? item.src : undefined}
                  width={item.width}
                  height={item.height}
                  autoPlay={inView && !reducedMotion}
                  loop
                  muted={!isUnmuted}
                  playsInline
                  preload={inView ? 'metadata' : 'none'}
                  onCanPlay={(e) => {
                    if (inView && !reducedMotion && e.currentTarget.paused) {
                      e.currentTarget.play().catch(() => {})
                    }
                  }}
                  aria-label={isPrimary ? item.title : undefined}
                  tabIndex={-1}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/95 via-espresso/60 to-transparent p-3.5 pt-12">
                  <p className="text-xs font-semibold text-cream">{item.title}</p>
                  <p className="text-[11px] text-peach/90">{item.meta}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleAudio(idx)}
                  tabIndex={isPrimary ? undefined : -1}
                  aria-label={isUnmuted ? `Mute ${item.title}` : `Unmute ${item.title}`}
                  className="absolute top-2.5 right-2.5 flex size-8 items-center justify-center rounded-full bg-espresso/85 text-cream ring-1 ring-cream/30 backdrop-blur-sm transition-colors hover:bg-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {isUnmuted ? <Volume2 className="size-4 text-primary" aria-hidden="true" /> : <VolumeX className="size-4" aria-hidden="true" />}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
