'use client'

import { useState } from 'react'
import Image from 'next/image'
import { menuFilters, menuSections, type MenuFilter, type MenuSection } from '@/lib/menu'
import { cn } from '@/lib/utils'

function VegMark() {
  return (
    <span className="flex size-4 shrink-0 items-center justify-center rounded-sm border-2 border-green-700" title="Vegetarian">
      <span className="size-1.5 rounded-full bg-green-700" />
      <span className="sr-only">Vegetarian</span>
    </span>
  )
}

function SectionCard({ section }: { section: MenuSection }) {
  const isContain = section.imageFit === 'contain'
  const captionInHeader = section.captionPlacement === 'header'

  return (
    <article id={section.id} className="grid scroll-mt-24 overflow-hidden rounded-3xl bg-card shadow-lg shadow-chocolate/10 md:grid-cols-[2fr_3fr]">
      <div className={cn('relative min-h-64 overflow-hidden', section.imageAspect, section.imageBg ?? 'bg-chocolate')}>
        <Image
          src={section.image}
          alt={section.imageAlt}
          fill
          sizes="(min-width: 768px) 38vw, 100vw"
          className={cn(
            'transition-transform duration-700 hover:scale-105',
            isContain ? 'object-contain' : 'object-cover',
          )}
        />
        {!captionInHeader && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/90 to-transparent p-5 pt-16">
            <p className="font-script text-2xl text-peach">{section.script}</p>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-5 p-6 md:p-8">
        <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight uppercase">{section.title}</h2>
            {captionInHeader && <p className="mt-1 font-script text-xl text-primary-text">{section.script}</p>}
          </div>
          {section.note && <span className="rounded-full bg-peach px-3 py-1 text-xs font-semibold">{section.note}</span>}
        </header>
        <ul className="flex flex-col gap-4">
          {section.items.map((item) => (
            <li key={item.name} className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                {item.veg && <VegMark />}
                <h3 className="font-semibold">{item.name}</h3>
                {item.price && (
                  <>
                    <span className="flex-1 border-b-2 border-dotted border-border" aria-hidden="true" />
                    <span className="rounded-md bg-primary px-2 py-0.5 text-sm font-bold text-primary-foreground">{item.price}</span>
                  </>
                )}
              </div>
              {item.description && <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>}
              {item.options && (
                <ul className="mt-1 flex flex-wrap gap-2">
                  {item.options.map((opt) => (
                    <li key={opt} className="rounded-full bg-peach/70 px-3 py-1 text-xs font-semibold">
                      {opt}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function MenuExplorer() {
  const [filter, setFilter] = useState<MenuFilter>('All')
  const visible = filter === 'All' ? menuSections : menuSections.filter((s) => s.filter === filter)

  return (
    <div className="flex flex-col gap-8">
      <div role="tablist" aria-label="Menu categories" className="sticky top-[68px] z-30 -mx-6 flex gap-2 overflow-x-auto bg-background/95 px-6 py-3 backdrop-blur">
        {menuFilters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              'shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-colors',
              filter === f ? 'bg-primary text-primary-foreground' : 'bg-peach/60 text-chocolate hover:bg-peach',
            )}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-8">
        {visible.map((section) => (
          <SectionCard key={section.id} section={section} />
        ))}
      </div>
    </div>
  )
}
