export type FilterOption = {
  id: number
  name: string
}

// Fields the storefront reads from the API's listing response.
export type CarAd = {
  id: string
  seller: {
    firstName: string
    lastName: string
    phone: string
  }
  state: FilterOption & { acronym: string }
  city: FilterOption
  customBrand?: string | null
  customModel?: string | null
  customYear?: string | null
  brand: (FilterOption & { fipeId?: string }) | null
  model: (FilterOption & { fipeId?: string }) | null
  year: { id: string | number; name: string; fipeId?: string } | null
  price: string | number
  kms: number
  inductionType: FilterOption
  fuelType: FilterOption
  gearboxType: FilterOption
  engineTuning: FilterOption
  description: string
  images: { id: string; url: string }[]
  createdAt: string
}
