import Image from 'next/image'
import type { Founder } from '@/lib/founders'

export function FounderCard({ founder, index }: { founder: Founder; index: number }) {
  return (
    <figure
      className="rise flex flex-col items-center gap-5 rounded-3xl bg-card px-6 pt-8 pb-6 text-center shadow-lg shadow-chocolate/10"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div className="relative size-28 overflow-hidden rounded-full bg-chocolate ring-4 ring-primary ring-offset-4 ring-offset-card">
        <Image
          src={founder.avatar}
          alt={`${founder.name}, ${founder.role} at Fried and Frossted`}
          fill
          sizes="112px"
          quality={85}
          className="object-cover"
        />
      </div>
      <blockquote className="font-script text-xl leading-snug text-primary-text text-pretty">{`“${founder.quote}”`}</blockquote>
      <figcaption className="mt-auto w-full border-t border-border pt-4">
        <p className="font-semibold">{founder.name}</p>
        <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">{founder.role}</p>
      </figcaption>
    </figure>
  )
}
