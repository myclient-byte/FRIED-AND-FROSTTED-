import { Quote } from 'lucide-react'
import type { Review } from '@/lib/reviews'
import { Stars } from '@/components/brand-ui'

export function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex h-full flex-col gap-4 rounded-2xl bg-cream p-6 text-chocolate shadow-lg shadow-espresso/30">
      <Quote className="size-6 text-primary" aria-hidden="true" />
      <blockquote className="flex-1 leading-relaxed text-pretty">{review.quote}</blockquote>
      {review.favourite && (
        <p className="w-fit rounded-full bg-peach px-3 py-1 text-xs font-semibold">Fav: {review.favourite}</p>
      )}
      <figcaption className="flex items-center justify-between gap-3 border-t border-border pt-4">
        <div>
          <p className="font-semibold">{review.author}</p>
          <p className="text-xs text-muted-foreground">{review.meta}</p>
        </div>
        <Stars className="h-4 w-20" />
      </figcaption>
    </figure>
  )
}
