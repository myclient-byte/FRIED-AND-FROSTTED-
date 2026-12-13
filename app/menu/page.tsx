import type { Metadata } from 'next'
import Image from 'next/image'
import { MenuExplorer } from '@/components/menu-explorer'
import { MenuCard3D } from '@/components/menu-card-3d'
import { Eyebrow } from '@/components/brand-ui'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Loaded fries, wings, fried momo, Khao Suey, gourmet burgers, combos, sweet endings, cold coffees and froasted chicken deals.',
}

const strip = [
  { src: '/images/optimized/khao-suey.webp', alt: 'Khao Suey noodles' },
  { src: '/images/optimized/mango-bango.webp', alt: 'Mango Bango dessert' },
  { src: '/images/hazelnut-cold-coffee.png', alt: 'Hazelnut cold coffee' },
]

export default function MenuPage() {
  return (
    <>
      <section className="bg-espresso px-6 pt-16 pb-14 text-cream md:px-12">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[3fr_2fr]">
          <div className="flex flex-col gap-4">
            <Eyebrow className="text-peach">The full menu</Eyebrow>
            <h1 className="rise font-script text-6xl text-primary md:text-8xl">The Good Stuff</h1>
            <p className="max-w-lg leading-relaxed text-cream/75">
              Snacks to share, saucy wings, Burmese noodles, stacked burgers, sweet endings and cold drinks. Everything made fresh by our three chefs.
            </p>
          </div>
          <ul className="grid grid-cols-3 gap-3">
            {strip.map((img, i) => (
              <li key={img.src} className="rise relative aspect-[3/4] overflow-hidden rounded-2xl" style={{ animationDelay: `${i * 100}ms` }}>
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 15vw, 31vw" loading="eager" className="object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="px-6 py-10 md:px-12">
        <div className="mx-auto max-w-6xl">
          <MenuCard3D />
          <MenuExplorer />
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Prices for items without a listed price are available at the counter.
          </p>
        </div>
      </section>
    </>
  )
}
