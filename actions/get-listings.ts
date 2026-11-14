import { requestLiveApi } from "@/lib/live-api"
import type { CarAd } from "@/types"
import { getDemoListingPage } from "@/lib/demo-listings"
import { listingQuery, type ListingFilters } from "@/lib/search-params"
import { isDemoMode } from "@/lib/storefront-config"

export default async function getListings(filters: ListingFilters) {
  if (isDemoMode()) return getDemoListingPage(filters)

  const data = await requestLiveApi<CarAd[]>("get", `/anuncios?${listingQuery(filters)}`)
  if (!Array.isArray(data)) throw new Error("Invalid listings response.")

  // The API returns an array with no total. A full page may have a successor.
  return { items: data, hasNextPage: data.length === filters.per_page }
}
