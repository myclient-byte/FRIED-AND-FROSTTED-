import type { Metadata } from 'next'
import { brand } from '@/lib/brand'
import { reviews } from '@/lib/reviews'
import { ReviewCard } from '@/components/review-card'
import { Cta, GoogleGIcon, InstagramIcon, Stars } from '@/components/brand-ui'

export const metadata: Metadata = {
  title: 'Reviews',
  description: `Rated ${brand.rating.score}/5 from ${brand.rating.count} Google reviews. See what Coimbatore says about Fried and Frossted.`,
}

export default function ReviewsPage() {
  return (
    <section className="bg-espresso px-6 py-16 text-cream md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <header className="flex flex-col items-center gap-4 text-center">
          <p className="font-script text-4xl text-primary">Loved by Coimbatore</p>
          <div className="flex items-center justify-center gap-4">
            <GoogleGIcon className="size-14 shrink-0 md:size-16" />
            <h1 className="rise text-7xl font-bold tracking-tight md:text-8xl">
              {brand.rating.score}
              <span className="text-cream/40"> / 5</span>
            </h1>
          </div>
          <Stars className="h-8 w-48" />
          <p className="text-lg text-cream/75">
            From {brand.rating.count} Google reviews ·{' '}
            <span className="font-semibold text-peach">{brand.instagramFollowers}</span> Instagram followers
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Cta href={brand.googleReviewsUrl} external>
              Read Google Reviews
            </Cta>
            <Cta href={brand.instagramUrl} external variant="outline">
              <InstagramIcon className="size-5" />
              Follow Us
            </Cta>
          </div>
        </header>
        <ul className="columns-1 gap-6 md:columns-2 lg:columns-3 [&>li]:mb-6 [&>li]:break-inside-avoid">
          {reviews.map((r) => (
            <li key={r.author}>
              <ReviewCard review={r} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
