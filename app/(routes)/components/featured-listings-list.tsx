import { getFilterOptions } from "@/actions/get-filter-options"
import getListings from "@/actions/get-listings"
import ListingList from "@/components/listing/listing-list"
import type { ListingFilters } from "@/lib/search-params"

export default async function FeaturedListingsList({ filters }: { filters: ListingFilters }) {
  const [{ items, hasNextPage }, options] = await Promise.all([
    getListings(filters),
    getFilterOptions(filters.state),
  ])

  return (
    <ListingList
      title="Showroom"
      items={items}
      filters={filters}
      options={options}
      hasNextPage={hasNextPage}
    />
  )
}
