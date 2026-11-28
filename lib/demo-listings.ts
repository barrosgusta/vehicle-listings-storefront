import type { CarAd } from "@/types"
import type { ListingFilters } from "./search-params"

const bmw = { id: 1, name: "BMW" }
const porsche = { id: 2, name: "Porsche" }
const toyota = { id: 3, name: "Toyota" }
const honda = { id: 4, name: "Honda" }

const saoPaulo = { id: 1, name: "São Paulo", acronym: "SP" }
const parana = { id: 2, name: "Paraná", acronym: "PR" }
const minasGerais = { id: 3, name: "Minas Gerais", acronym: "MG" }

const locations = {
  saoPaulo: { city: { id: 1, name: "São Paulo" }, state: saoPaulo },
  campinas: { city: { id: 2, name: "Campinas" }, state: saoPaulo },
  curitiba: { city: { id: 3, name: "Curitiba" }, state: parana },
  beloHorizonte: { city: { id: 4, name: "Belo Horizonte" }, state: minasGerais },
}

const shared = {
  seller: { firstName: "Perfil", lastName: "de demonstração", phone: "" },
  fuelType: { id: 1, name: "Gasolina" },
  gearboxType: { id: 2, name: "Manual" },
  inductionType: { id: 2, name: "Aspirado" },
  engineTuning: { id: 1, name: "Original" },
  createdAt: "2026-01-15T12:00:00.000Z",
}

type DemoListing = Pick<CarAd, "id" | "brand" | "price" | "kms" | "description"> & {
  model: { id: number; name: string }
  year: string
  photos: string[]
} & Pick<CarAd, "city" | "state">

function demoListing({ year, photos, ...listing }: DemoListing): CarAd {
  return {
    ...shared,
    ...listing,
    year: { id: Number(year), name: year },
    images: photos.map((name) => ({ id: name, url: `/demo/${name}.webp` })),
  }
}

export const demoListings = [
  demoListing({
    id: "demo-bmw-330i",
    brand: bmw,
    model: { id: 1, name: "330i E46" },
    year: "2002",
    price: 89000,
    kms: 118400,
    ...locations.saoPaulo,
    photos: ["bmw-330i-front", "bmw-330i-rear", "bmw-330i-interior"],
    description: "Sedã **azul metálico** com seis cilindros em linha e câmbio manual. O projeto mantém o foco na originalidade, com rodas de época e interior esportivo.\n\n**Detalhes do projeto**\n\n- Bancos esportivos em couro preto\n- Rodas aro 18 e suspensão revisada\n- Escapamento com acabamento discreto",
  }),
  demoListing({
    id: "demo-porsche-carrera",
    brand: porsche,
    model: { id: 2, name: "911 Carrera 2" },
    year: "1991",
    price: 495000,
    kms: 76600,
    ...locations.curitiba,
    photos: ["porsche-carrera-silver"],
    description: "**Carrera 2** em prata metálico, com motor refrigerado a ar e câmbio manual. A configuração combina interior escuro com rodas de desenho original.",
  }),
  demoListing({
    id: "demo-toyota-mr2",
    brand: toyota,
    model: { id: 3, name: "MR2 AW11" },
    year: "1988",
    price: 128000,
    kms: 97200,
    ...locations.beloHorizonte,
    photos: ["toyota-mr2-red"],
    description: "Cupê compacto de **motor central**, com pintura vinho, câmbio manual e faróis escamoteáveis.",
  }),
  demoListing({
    id: "demo-bmw-328i",
    brand: bmw,
    model: { id: 4, name: "328i Coupé E36" },
    year: "1997",
    price: 96000,
    kms: 142000,
    ...locations.campinas,
    photos: ["bmw-328i-blue"],
    description: "Cupê azul de seis cilindros com interior preto. O acerto prioriza o uso em estrada e preserva o desenho de época.",
  }),
  demoListing({
    id: "demo-honda-s2000",
    brand: honda,
    model: { id: 5, name: "S2000" },
    year: "2003",
    price: 115000,
    kms: 81000,
    ...locations.campinas,
    photos: ["honda-s2000-white"],
    description: "Roadster branco com capota preta, motor dianteiro e câmbio manual. Configuração voltada à leveza e à condução em estrada.",
  }),
  demoListing({
    id: "demo-porsche-carrera-4",
    brand: porsche,
    model: { id: 6, name: "911 Carrera 4" },
    year: "1996",
    price: 510000,
    kms: 86400,
    ...locations.saoPaulo,
    photos: ["porsche-carrera-green"],
    description: "Carrera verde com tração integral, câmbio manual e interior escuro. A configuração preserva os detalhes visuais da geração 993.",
  }),
]

export function getDemoListingPage({ brand, state, city, page, per_page }: ListingFilters) {
  const matches = demoListings.filter((ad) =>
    (!brand || String(ad.brand?.id) === brand) &&
    (!state || String(ad.state.id) === state) &&
    (!city || String(ad.city.id) === city)
  )
  const start = (page - 1) * per_page

  return {
    items: matches.slice(start, start + per_page),
    hasNextPage: start + per_page < matches.length,
  }
}
