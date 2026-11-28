import { cache } from "react"
import { requestLiveApi } from "@/lib/live-api"
import type { FilterOption } from "@/types"
import { demoListings } from "@/lib/demo-listings"
import { isDemoMode } from "@/lib/storefront-config"

function uniqueOptions(options: FilterOption[]): FilterOption[] {
  return [...new Map(options.map(({ id, name }) => [id, { id, name }])).values()]
    .sort((left, right) => left.name.localeCompare(right.name, "pt-BR"))
}

async function fetchOptions(path: string): Promise<FilterOption[]> {
  const data = await requestLiveApi<FilterOption[] | null>("get", `/anuncios/filters/${path}`)
  if (data === null) return []
  if (!Array.isArray(data)) throw new Error("Invalid filter options response.")
  return data
}

export const getFilterOptions = cache(async (stateId?: string) => {
  if (isDemoMode()) {
    return {
      brands: uniqueOptions(demoListings.flatMap(({ brand }) => brand ? [brand] : [])),
      states: uniqueOptions(demoListings.map(({ state }) => state)),
      cities: uniqueOptions(demoListings
        .filter(({ state }) => String(state.id) === stateId)
        .map(({ city }) => city)),
    }
  }

  const [brands, states, cities] = await Promise.all([
    fetchOptions("brands"),
    fetchOptions("states"),
    stateId && /^\d+$/.test(stateId) ? fetchOptions(`cities?stateId=${stateId}`) : [],
  ])
  return { brands, states, cities }
})
