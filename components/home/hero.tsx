import Image from 'next/image'
import { ChefHat, Leaf, Heart, MapPin } from 'lucide-react'
import { brand } from '@/lib/brand'
import { Cta, InstagramIcon } from '@/components/brand-ui'

const pillars = [
  { icon: ChefHat, label: 'Chef-Led' },
  { icon: Leaf, label: 'Made with Care' },
  { icon: Heart, label: 'Good Vibes' },
  { icon: MapPin, label: 'Local Favourite' },
]

export function HomeHero() {
  return (
    <section className="bg-espresso text-cream">
      <div className="relative grid min-h-[80vh] overflow-hidden lg:grid-cols-2">
        <div className="relative z-10 flex flex-col justify-center gap-6 px-6 py-16 md:px-12 lg:py-24">
          <p className="rise text-xs font-semibold tracking-[0.3em] text-peach uppercase">R.S. Puram · {brand.city}</p>
          <h1 className="rise text-5xl leading-none font-bold tracking-tight text-balance md:text-7xl" style={{ animationDelay: '80ms' }}>
            Big Cravings.
            <span className="mt-2 block font-script text-6xl font-normal text-primary md:text-8xl">Bold Flavours.</span>
          </h1>
          <p className="rise max-w-md text-lg leading-relaxed text-cream/80" style={{ animationDelay: '160ms' }}>
            A chef-led neighbourhood snack bar in Coimbatore. Loaded fries, stacked burgers, Khao Suey and a whole lot of frosty sweetness.
          </p>
          <div className="rise flex flex-wrap items-center gap-3" style={{ animationDelay: '240ms' }}>
            <Cta href="/menu">Explore the Menu</Cta>
            <Cta href={brand.instagramUrl} external variant="ghost">
              <InstagramIcon className="size-5" />
              Follow Us
            </Cta>
          </div>
        </div>
        <div className="relative min-h-96 lg:min-h-0">
          <Image
            src="/images/optimized/storefront-night-hd.webp"
            alt="The Fried and Frossted kiosk at night with its glowing neon sign"
            fill
            preload
            quality={85}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <Image
            src="/images/optimized/storefront-night-hd-off.webp"
            alt=""
            aria-hidden="true"
            fill
            quality={85}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="neon-blink pointer-events-none object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent lg:bg-gradient-to-r" />
        </div>
      </div>

      <div className="relative z-10 mx-auto -mb-12 max-w-5xl px-6">
        <ul className="grid grid-cols-2 overflow-hidden rounded-2xl bg-cream text-chocolate shadow-2xl shadow-espresso/40 md:grid-cols-4">
          {pillars.map(({ icon: Icon, label }) => (
            <li key={label} className="flex flex-col items-center gap-2 border-border p-6 text-center odd:border-r md:border-r md:last:border-r-0 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0">
              <Icon className="size-7 text-primary" aria-hidden="true" />
              <span className="text-sm font-semibold">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
