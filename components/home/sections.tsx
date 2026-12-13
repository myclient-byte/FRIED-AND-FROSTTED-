import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock, MapPin } from 'lucide-react'
import { brand } from '@/lib/brand'
import { highlights } from '@/lib/menu'
import { reviews } from '@/lib/reviews'
import { Cta, Eyebrow, GoogleGIcon, InstagramIcon, Stars } from '@/components/brand-ui'
import { InstagramReviewMarquee } from '@/components/instagram-review-marquee'

export function MenuHighlights() {
  return (
    <section className="px-6 pt-28 pb-20 md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Crowd favourites</Eyebrow>
            <h2 className="mt-2 font-script text-5xl text-primary-text md:text-6xl">The Good Stuff</h2>
          </div>
          <Cta href="/menu">See the Full Menu</Cta>
        </div>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {highlights.map((item) => (
            <li key={item.title}>
              <Link href={`/menu#${item.section}`} className="group block overflow-hidden rounded-2xl bg-card shadow-lg shadow-chocolate/10">
                <div className="relative aspect-[4/5] overflow-hidden bg-chocolate">
                  <Image src={item.image} alt={item.alt} fill sizes="(min-width: 768px) 22vw, 45vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex items-center justify-between p-4">
                  <span className="font-semibold">{item.title}</span>
                  <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function StoryTeaser() {
  return (
    <section className="bg-peach/50 px-6 py-20 md:px-12">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative aspect-[303/389] -rotate-2 overflow-hidden rounded-3xl shadow-2xl shadow-chocolate/30">
            <Image src="/images/optimized/founders.webp" alt="The three chef-founders of Fried and Frossted" fill sizes="(min-width: 768px) 30vw, 90vw" quality={85} className="object-cover" />
          </div>
          <p className="absolute -right-4 -bottom-6 rotate-3 rounded-2xl bg-primary px-5 py-3 font-script text-2xl text-primary-foreground shadow-xl">
            Three minds. One kitchen.
          </p>
        </div>
        <div className="flex flex-col gap-5">
          <Eyebrow>Our story</Eyebrow>
          <h2 className="text-4xl leading-tight font-bold tracking-tight text-balance md:text-5xl">
            Three Chefs. One Dream. <span className="font-script font-normal text-primary-text">A whole lot of flavour.</span>
          </h2>
          <p className="max-w-lg leading-relaxed text-muted-foreground">
            Fried and Frossted started with three chefs, one shared passion, and a dream to create something of their own. Independently owned and run by its founders, every idea and every serving starts with them.
          </p>
          <Cta href="/our-story" className="w-fit">
            Meet the Chefs
          </Cta>
        </div>
      </div>
    </section>
  )
}

export function RatingBand() {
  const featured = reviews.slice(0, 3)
  return (
    <section className="bg-chocolate px-6 py-20 text-cream md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex items-center justify-center gap-4">
            <GoogleGIcon className="size-12 shrink-0 md:size-14" />
            <p className="text-6xl font-bold md:text-7xl">
              {brand.rating.score}
              <span className="text-cream/50"> / 5</span>
            </p>
          </div>
          <Stars className="h-7 w-40" />
          <p className="text-cream/75">{brand.rating.count} Google reviews</p>
          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-4 py-1.5 text-sm font-medium text-cream/90 transition-colors hover:bg-cream/10"
          >
            <InstagramIcon className="size-4 text-primary" />
            <span>
              <strong className="font-semibold text-peach">{brand.instagramFollowers}</strong> followers on Instagram
            </span>
          </a>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {featured.map((r) => (
            <li key={r.author} className="rounded-2xl bg-cream/5 p-6 ring-1 ring-cream/10">
              <p className="leading-relaxed text-cream/85 text-pretty">{`“${r.quote}”`}</p>
              <p className="mt-4 text-sm font-semibold text-peach">{r.author}</p>
            </li>
          ))}
        </ul>
        <InstagramReviewMarquee />
        <div className="flex justify-center">
          <Cta href="/reviews">Read More Reviews</Cta>
        </div>
      </div>
    </section>
  )
}

export function VisitBand() {
  return (
    <section className="px-6 py-20 md:px-12">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-primary text-primary-foreground shadow-2xl shadow-primary/30 md:grid-cols-[3fr_2fr]">
        <div className="flex flex-col justify-center gap-5 p-8 md:p-12">
          <h2 className="text-4xl font-bold tracking-tight text-balance md:text-5xl">
            Come find <span className="font-script font-normal">your cravings.</span>
          </h2>
          <ul className="flex flex-col gap-3 text-primary-foreground/90">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              {brand.address.line1}, {brand.address.line2}
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              Open daily, {brand.hours.time}
            </li>
          </ul>
          <Cta href="/visit-us" className="w-fit bg-espresso text-cream shadow-espresso/30">
            Plan Your Visit
          </Cta>
        </div>
        <div className="relative min-h-80 md:min-h-[380px]">
          <Image src="/images/optimized/storefront-dusk.webp" alt="Fried and Frossted kiosk at dusk with its neon sign lit" fill sizes="(min-width: 768px) 38vw, 100vw" className="object-cover object-[50%_18%]" />
        </div>
      </div>
    </section>
  )
}
