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
  brand: FilterOption | null
  model: FilterOption | null
  yearId?: string | null
  year: { id: string; name: string } | null
  price: number
  kms: number
  inductionType: FilterOption
  fuelType: FilterOption
  gearboxType: FilterOption
  engineTuning: FilterOption
  description: string
  images: { id: string; url: string }[]
  createdAt: string
}
