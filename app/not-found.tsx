import type { Metadata } from 'next'
import { Cta, Eyebrow } from '@/components/brand-ui'

export const metadata: Metadata = {
  title: 'Page Not Found',
}

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-6 py-24 md:px-12">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center">
        <Eyebrow>404 · Page not found</Eyebrow>
        <h1 className="rise text-5xl leading-[1.08] font-bold tracking-tight text-balance md:text-6xl">
          Not on the menu.
          <span className="mt-2 block font-script font-normal text-primary-text">Let&apos;s get you back.</span>
        </h1>
        <p className="max-w-md leading-relaxed text-muted-foreground">
          The page you&apos;re looking for might have moved or doesn&apos;t exist. Browse our menu or head back to the home page.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Cta href="/menu">Explore the Menu</Cta>
          <Cta href="/" variant="outline">
            Back to Home
          </Cta>
        </div>
      </div>
    </section>
  )
}
