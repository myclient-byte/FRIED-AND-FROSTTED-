import type { Metadata } from 'next'
import Image from 'next/image'
import { Star, ChefHat, Heart } from 'lucide-react'
import { brand } from '@/lib/brand'
import { founders } from '@/lib/founders'
import { FounderCard } from '@/components/founder-card'
import { Cta, Eyebrow } from '@/components/brand-ui'

export const metadata: Metadata = {
  title: 'Our Story',
  description: 'Three chefs, one dream, and a whole lot of flavour. Meet the founders behind Fried and Frossted, Coimbatore.',
}

const values = [
  { icon: Star, title: 'Independent', text: 'Owned and run by its founders. No franchise playbook.' },
  { icon: ChefHat, title: 'Chef-Led', text: 'Every recipe is built, tested and served by the chefs themselves.' },
  { icon: Heart, title: 'Made with Care', text: 'A place that feels personal and serves with care.' },
]

export default function OurStoryPage() {
  return (
    <>
      <section className="px-6 pt-16 pb-20 md:px-12">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="flex flex-col gap-6">
            <Eyebrow>Our story</Eyebrow>
            <h1 className="rise text-5xl leading-[1.05] font-bold tracking-tight text-balance md:text-6xl">
              Three Chefs.
              <br />
              One Dream.
              <span className="mt-2 block font-script text-5xl font-normal text-primary-text md:text-6xl">A Whole Lot of Flavour.</span>
            </h1>
            <div className="flex max-w-lg flex-col gap-4 leading-relaxed text-muted-foreground">
              <p>
                Fried and Frossted started with three chefs, one shared passion, and a dream to create something of their own. Independently owned and run by its founders, we&apos;re bringing together exciting flavours, good vibes, and the kind of food moments people want to come back for.
              </p>
              <p>
                Every idea starts with us. Every creation carries our passion. From the first thought to the final serving, we&apos;re hands-on in building a place that feels personal, serves with care, and makes good food part of great memories.
              </p>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-[303/389] rotate-2 overflow-hidden rounded-3xl shadow-2xl shadow-chocolate/30">
              <Image src="/images/optimized/founders.webp" alt="The three chef-founders of Fried and Frossted seated together" fill preload quality={85} sizes="(min-width: 768px) 38vw, 90vw" className="object-cover" />
            </div>
            <span className="absolute -top-6 -left-6 block w-28 -rotate-6 overflow-hidden rounded-xl shadow-xl">
              <Image src={brand.logo} alt="Fried and Frossted logo" width={466} height={364} sizes="112px" className="h-auto w-full object-contain" />
            </span>
          </div>
        </div>
      </section>

      <section className="bg-peach/50 px-6 py-20 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-10">
          <div className="text-center">
            <Eyebrow>The people behind the counter</Eyebrow>
            <h2 className="mt-2 text-4xl font-bold tracking-tight">Meet the Chefs</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {founders.map((f, i) => (
              <FounderCard key={i} founder={f} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-12">
          <p className="-rotate-2 text-center font-script text-4xl leading-tight text-primary-text text-balance md:text-6xl">
            Three minds. One kitchen. Endless flavour.
          </p>
          <ul className="grid w-full gap-4 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col items-center gap-3 rounded-2xl bg-card p-8 text-center shadow-lg shadow-chocolate/10">
                <Icon className="size-8 text-primary" aria-hidden="true" />
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
          <Cta href="/menu">Taste What We Make</Cta>
        </div>
      </section>
    </>
  )
}
