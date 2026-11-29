export type FilterOption = {
  id: number
  name: string
}

type VehicleOption = FilterOption & { fipeId?: string }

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
  brand: VehicleOption | null
  model: VehicleOption | null
  year: VehicleOption | null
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
