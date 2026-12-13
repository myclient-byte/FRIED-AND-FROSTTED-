import { HomeHero } from '@/components/home/hero'
import { MenuHighlights, StoryTeaser, RatingBand, VisitBand } from '@/components/home/sections'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <MenuHighlights />
      <StoryTeaser />
      <RatingBand />
      <VisitBand />
    </>
  )
}
