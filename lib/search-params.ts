import { z } from "zod"

const searchParamsSchema = z.object({
  page: z.coerce.number().int().positive().catch(1),
  per_page: z.coerce.number().int().min(1).max(50).optional().catch(undefined),
  brand: z.string().optional(),
  state: z.string().optional(),
  city: z.string().optional(),
})

export type SearchParams = Record<string, string | string[] | undefined>
export type ListingFilters = Omit<z.infer<typeof searchParamsSchema>, "per_page"> & { per_page: number }

export function parseSearchParams(params: SearchParams, defaultPageSize: number): ListingFilters {
  const normalized = Object.fromEntries(
    Object.entries(params).map(([key, value]) => [key, Array.isArray(value) ? value[0] : value])
  )
  const filters = searchParamsSchema.parse(normalized)
  return { ...filters, per_page: filters.per_page ?? defaultPageSize }
}

export function listingQuery({ brand, state, city, page, per_page }: ListingFilters): URLSearchParams {
  const params = new URLSearchParams({ page: String(page), per_page: String(per_page) })
  if (brand) params.set("brand", brand)
  if (state) params.set("state", state)
  if (city) params.set("city", city)
  return params
}
