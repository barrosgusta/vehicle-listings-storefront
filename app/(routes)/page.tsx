import ListingListSkeleton from "@/components/skeletons/listing-list-skeleton"
import Container from "@/components/ui/container"
import { Suspense } from "react"
import FeaturedListingsList from "./components/featured-listings-list"
import HeroSection from "@/components/hero-section"
import { isDemoMode } from "@/lib/storefront-config"
import { parseSearchParams, type SearchParams } from "@/lib/search-params"

export const dynamic = "force-dynamic"

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const filters = parseSearchParams(await searchParams, isDemoMode() ? 4 : 12)

  return (
    <Container>
      <div className="space-y-0 pb-10 pt-0 min-h-[calc(100svh-4rem)]">
        <HeroSection />
        <div className="flex flex-col gap-y-12 px-4 sm:px-6 lg:px-8 py-12">
          <Suspense
            fallback={
              <ListingListSkeleton title="Showroom" />
            }
          >
            <FeaturedListingsList filters={filters} />
          </Suspense>
        </div>
      </div>
    </Container>
  )
}
