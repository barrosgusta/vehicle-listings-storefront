import { requestLiveApi } from "@/lib/live-api"
import { getFilterOptions } from "./get-filter-options"
import type { FilterOption } from "@/types"
import { getDemoListingPage } from "@/lib/demo-listings"
import { listingQuery, type ListingFilters } from "@/lib/search-params"
import { isDemoMode } from "@/lib/storefront-config"
import { isPublishedListing, listingSummary } from "@/lib/public-listings"

function filterName(value: string | undefined, options: FilterOption[]) {
  if (!value || !/^\d+$/.test(value)) return value
  return options.find(({ id }) => String(id) === value)?.name ?? null
}

export default async function getListings(filters: ListingFilters) {
  if (isDemoMode()) {
    const { items, hasNextPage } = getDemoListingPage(filters)
    return { items: items.map((item) => listingSummary.parse(item)), hasNextPage }
  }

  const query = listingQuery(filters)
  if (filters.brand || filters.state || filters.city) {
    const options = await getFilterOptions(filters.state)
    const names = {
      brand: filterName(filters.brand, options.brands),
      state: filterName(filters.state, options.states),
      city: filterName(filters.city, options.cities),
    }
    for (const [key, name] of Object.entries(names)) {
      if (name === null) return { items: [], hasNextPage: false }
      if (name) query.set(key, name)
    }
  }
  const data = await requestLiveApi<unknown>("get", `/anuncios?${query}`)
  if (!Array.isArray(data)) throw new Error("Invalid listings response.")

  // The API returns an array with no total. A full page may have a successor.
  return {
    items: data.filter(isPublishedListing).map((item) => listingSummary.parse(item)),
    hasNextPage: data.length === filters.per_page,
  }
}
