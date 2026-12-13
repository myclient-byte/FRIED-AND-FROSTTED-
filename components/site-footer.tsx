import Image from 'next/image'
import { MapPin, Phone, Clock } from 'lucide-react'
import { brand } from '@/lib/brand'
import { InstagramIcon } from '@/components/brand-ui'

export function SiteFooter() {
  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[auto_1fr_1fr] md:items-center">
        <div className="flex items-center gap-5">
          <span className="block w-24 overflow-hidden rounded-xl">
            <Image src={brand.logo} alt="Fried and Frossted logo" width={466} height={364} sizes="96px" className="h-auto w-full object-contain" />
          </span>
          <p className="font-script text-3xl text-primary">Fried and Frossted</p>
        </div>
        <ul className="flex flex-col gap-3 text-sm leading-relaxed text-cream/75">
          <li className="flex gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              {brand.address.line1}, {brand.address.line2}
            </span>
          </li>
          <li className="flex gap-3">
            <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              {brand.hours.days}: {brand.hours.time}
            </span>
          </li>
        </ul>
        <ul className="flex flex-col gap-3 text-sm text-cream/75 md:items-end">
          <li>
            <a href={brand.phone.href} className="flex items-center gap-3 hover:text-cream">
              <Phone className="size-4 text-primary" aria-hidden="true" />
              {brand.phone.display}
            </a>
          </li>
          <li>
            <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-cream">
              <InstagramIcon className="size-4 text-primary" />
              Follow us on Instagram
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-cream/10 px-6 py-5 text-center text-xs tracking-[0.25em] text-cream/50 uppercase">
        Good Food · Good Vibes · Always Fried and Frossted
      </div>
    </footer>
  )
}
