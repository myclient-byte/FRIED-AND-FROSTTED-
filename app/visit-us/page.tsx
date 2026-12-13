import type { Metadata } from 'next'
import Image from 'next/image'
import { MapPin, Phone, Clock } from 'lucide-react'
import { brand } from '@/lib/brand'
import { Cta, Eyebrow, InstagramIcon } from '@/components/brand-ui'

export const metadata: Metadata = {
  title: 'Visit Us',
  description: `Find Fried and Frossted at ${brand.address.line1}, ${brand.address.line2}. Open daily ${brand.hours.time}.`,
}

export default function VisitUsPage() {
  return (
    <>
      <section className="px-6 pt-16 pb-20 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <Eyebrow>Visit us</Eyebrow>
              <h1 className="rise text-5xl leading-tight font-bold tracking-tight md:text-6xl">
                Come Find
                <span className="block font-script font-normal text-primary-text">Your Cravings.</span>
              </h1>
              <p className="text-lg text-muted-foreground">Good food, good vibes. We&apos;d love to see you.</p>
            </div>
            <ul className="flex flex-col gap-6">
              <li className="flex gap-4">
                <MapPin className="mt-1 size-6 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h2 className="font-semibold">Our Address</h2>
                  <p className="leading-relaxed text-muted-foreground">
                    {brand.address.line1}
                    <br />
                    {brand.address.line2}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 size-6 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h2 className="font-semibold">Call Us</h2>
                  <a href={brand.phone.href} className="text-muted-foreground underline-offset-4 hover:underline">
                    {brand.phone.display}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 size-6 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h2 className="font-semibold">Our Hours</h2>
                  <p className="text-muted-foreground">
                    {brand.hours.days}: {brand.hours.time}
                  </p>
                </div>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <Cta href={brand.directionsUrl} external>
                Get Directions
              </Cta>
              <Cta href={brand.phone.href} external variant="outline">
                <Phone className="size-4" aria-hidden="true" />
                Call Now
              </Cta>
            </div>
          </div>
          <div className="min-h-96 overflow-hidden rounded-3xl bg-muted shadow-xl shadow-chocolate/10">
            <iframe
              title="Map showing Fried and Frossted in R.S. Puram, Coimbatore"
              src={brand.mapEmbedUrl}
              className="h-full min-h-96 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className="bg-espresso px-6 py-16 text-cream md:px-12">
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_2fr]">
          <div className="flex flex-col gap-4">
            <p className="font-script text-4xl text-primary">Look for the neon.</p>
            <p className="leading-relaxed text-cream/75">
              Our kiosk glows every evening at the Old Maruthi Theatre on East Bashyakarlu Road.
            </p>
            <Cta href={brand.instagramUrl} external variant="outline" className="w-fit">
              <InstagramIcon className="size-5" />
              Follow Us on Instagram
            </Cta>
          </div>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { src: '/images/optimized/storefront-night.webp', alt: 'Kiosk at night', fit: 'object-cover' },
              { src: '/images/optimized/storefront-dusk.webp', alt: 'Kiosk neon sign at dusk', fit: 'object-cover object-top' },
              { src: '/images/optimized/loaded-fries.webp', alt: 'Loaded fries', fit: 'object-cover' },
              { src: '/images/optimized/og-cold-coffee.webp', alt: 'The OG cold coffee', fit: 'object-contain bg-[#151311]' },
            ].map((img) => (
              <li key={img.src} className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 15vw, 45vw" className={`transition-transform duration-700 hover:scale-105 ${img.fit}`} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
