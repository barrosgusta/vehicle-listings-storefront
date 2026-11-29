import { createServer } from "node:http"
import { setTimeout } from "node:timers/promises"

const brand = { id: 101, name: "Marca da API" }
const state = { id: 202, name: "Estado da API", acronym: "SP" }
const city = { id: 303, name: "Cidade da API" }
const ad = {
  id: "live-example",
  brand,
  model: { id: 1, name: "Modelo de teste" },
  year: { id: 2001, name: "2001" },
  state,
  city,
  seller: {
    id: "private-seller-id",
    firstName: "Vendedor",
    lastName: "de teste",
    phone: "00900000000",
    email: "private-seller@example.test",
    stripeCustomerId: "private-customer-id",
    subscriptionId: 13579,
    isAdmin: true,
  },
  kms: 50000,
  price: 70000,
  fuelType: { id: 1, name: "Gasolina" },
  gearboxType: { id: 1, name: "Manual" },
  inductionType: { id: 1, name: "Aspirado" },
  engineTuning: { id: 1, name: "Original" },
  description: "Registro sintético do servidor de teste.",
  images: [],
  createdAt: "2026-01-15T12:00:00.000Z",
}

const unpublished = ["Pending", "Rejected", "Archived"].map((status) => ({
  ...ad,
  id: `hidden-${status.toLowerCase()}`,
  [`is${status}`]: true,
}))

const requests = []
let failOnce = true

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost")
  function send(status, data) {
    res.writeHead(status, { "Content-Type": "application/json" })
    res.end(JSON.stringify(data))
  }

  if (url.pathname === "/requests") return send(200, requests)
  requests.push(`${req.method} ${url.pathname}${url.search}`)

  if (req.method === "PUT" && url.pathname === "/anuncios/live-example/access") {
    return send(200, {})
  }
  if (req.method !== "GET") return send(405, {})

  switch (url.pathname) {
    case "/anuncios":
      if (url.searchParams.get("brand") === "Falha temporária" && failOnce) {
        failOnce = false
        await setTimeout(900)
        return send(503, {})
      }
      for (const [key, option] of Object.entries({ brand, state, city })) {
        const value = url.searchParams.get(key)
        if (value && value !== option.name && value !== "Falha temporária") return send(200, [])
      }
      return send(200, [ad, ...unpublished])
    case "/anuncios/filters/brands":
      return send(200, [brand, { id: 102, name: "Fiat" }, { id: 500, name: "Falha temporária" }])
    case "/anuncios/filters/states":
      return send(200, [state])
    case "/anuncios/filters/cities":
      return send(200, url.searchParams.get("stateId") === String(state.id) ? [city] : [])
    case "/anuncios/live-example":
      return send(200, ad)
    case "/anuncios/hidden-pending":
    case "/anuncios/hidden-rejected":
    case "/anuncios/hidden-archived":
      return send(200, unpublished.find((item) => url.pathname === `/anuncios/${item.id}`))
    case "/anuncios/unavailable":
      return send(503, {})
    default:
      return send(404, {})
  }
}).listen(3102, "127.0.0.1")
