import type { infer as Infer } from "zod"
import type { listingDetail, listingSummary } from "@/lib/public-listings"

export type FilterOption = {
  id: number
  name: string
}

export type ListingSummary = Infer<typeof listingSummary>
export type CarAd = Infer<typeof listingDetail>
export type ListingPhotos = Pick<ListingSummary, "id" | "images">
