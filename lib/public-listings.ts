import "server-only"

import { z } from "zod"

const option = z.object({ id: z.number(), name: z.string() })
const vehicleOption = option.extend({ fipeId: z.string().optional() }).nullable()

// Accept moderation flags from older APIs and omit them from the public models.
const publication = z.object({
  isPending: z.boolean().optional(),
  isRejected: z.boolean().optional(),
  isArchived: z.boolean().optional(),
})

export function isPublishedListing(value: unknown): boolean {
  const flags = publication.parse(value)
  return !flags.isPending && !flags.isRejected && !flags.isArchived
}

export const listingSummary = z.object({
  id: z.string(),
  brand: option.nullable(),
  model: option.nullable(),
  customBrand: z.string().nullish(),
  customModel: z.string().nullish(),
  state: option,
  city: option,
  price: z.union([z.string(), z.number()]),
  kms: z.number(),
  gearboxType: option,
  images: z.array(z.object({ id: z.string(), url: z.string() })),
  createdAt: z.string(),
})

export const listingDetail = listingSummary.extend({
  brand: vehicleOption,
  model: vehicleOption,
  year: vehicleOption,
  customYear: z.string().nullish(),
  state: option.extend({ acronym: z.string() }),
  inductionType: option,
  fuelType: option,
  engineTuning: option,
  description: z.string(),
  seller: z.object({
    firstName: z.string(),
    lastName: z.string(),
    phone: z.string(),
  }),
})
