'use client'

import { useEffect } from 'react'
import { RotateCcw } from 'lucide-react'
import { Cta, Eyebrow } from '@/components/brand-ui'

export default function Error({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className="flex min-h-[60vh] items-center justify-center px-6 py-24 md:px-12">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center">
        <Eyebrow>Unexpected error</Eyebrow>
        <h1 className="rise text-5xl leading-[1.08] font-bold tracking-tight text-balance md:text-6xl">
          Kitchen hiccup.
          <span className="mt-2 block font-script font-normal text-primary-text">Please try again.</span>
        </h1>
        <p className="max-w-md leading-relaxed text-muted-foreground">
          Something went wrong while loading this page. Try reloading this section or head back to the home page.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 hover:shadow-xl"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Try Again
          </button>
          <Cta href="/" variant="outline">
            Back to Home
          </Cta>
        </div>
      </div>
    </section>
  )
}
