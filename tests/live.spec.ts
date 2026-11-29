import { expect, test } from "@playwright/test"

import { fipeQuoteUrl } from "../lib/fipe"

test("uses FIPE codes independently of the admin database IDs", () => {
  const brand = { id: 101, name: "VW", fipeId: "59" }
  const model = { id: 404, name: "Amarok", fipeId: "5940" }
  const year = { id: 505, name: "2014 Diesel", fipeId: "2014-3" }
  expect(fipeQuoteUrl({ brand, model, year })).toBe(
    "https://parallelum.com.br/fipe/api/v1/carros/marcas/59/modelos/5940/anos/2014-3"
  )
  expect(fipeQuoteUrl({ brand, model, year: { id: 505, name: "2014" } })).toBeNull()
})

test("keeps the live query, detail and access contract and displays only API records", async ({ page, request }) => {
  await page.goto("/?brand=101&state=202&city=303&page=2&per_page=3")
  const listing = page.getByRole("link", { name: "Marca da API Modelo de teste" })
  await expect(listing).toBeVisible()
  await expect(page.locator('a[href^="/anuncio/"]')).toHaveCount(1)
  await expect(page.getByText("Modo demo")).toHaveCount(0)
  await expect(page.getByRole("combobox", { name: "Cidade" })).toContainText("Cidade da API")
  await expect(page.getByText("Sem fotos")).toBeVisible()
  await listing.click()
  const heading = page.getByRole("heading", { name: "Marca da API Modelo de teste" })
  await expect(heading).toBeVisible()
  await expect.poll(async () => (await heading.boundingBox())?.y).toBeLessThan(220)
  await expect(page.getByRole("button", { name: "Ampliar fotos do anúncio" })).toHaveCount(0)

  await page.route("https://wa.me/**", route => route.fulfill({ status: 200, body: "Synthetic contact" }))
  await page.getByRole("button", { name: "Conversar com o vendedor" }).click()
  await expect(page).toHaveURL("https://wa.me/5500900000000")

  const response = await request.get("http://127.0.0.1:3102/requests")
  expect(await response.json()).toEqual(expect.arrayContaining([
    "GET /anuncios?page=2&per_page=3&brand=Marca+da+API&state=Estado+da+API&city=Cidade+da+API",
    "GET /anuncios/filters/brands",
    "GET /anuncios/filters/states",
    "GET /anuncios/filters/cities?stateId=202",
    "GET /anuncios/live-example",
    "PUT /anuncios/live-example/access",
  ]))
})

test("shows live API empty results without demo fallback", async ({ page }) => {
  await page.goto("/?brand=999")
  await expect(page.getByText("Nenhum resultado encontrado.")).toBeVisible()
  await expect(page.locator('a[href^="/anuncio/"]')).toHaveCount(0)
  await page.goto("/anuncio/demo-bmw-330i")
  await expect(page.getByRole("heading", { name: "Anúncio não encontrado" })).toBeVisible()
})

test("keeps a new brand when the state changes before the first navigation completes", async ({ page }) => {
  const brandRequest = Promise.withResolvers<void>()
  const releaseBrandRequest = Promise.withResolvers<void>()
  await page.route(
    (url) => url.pathname === "/" && url.searchParams.get("brand") === "101" && !url.searchParams.has("state"),
    async (route) => {
      brandRequest.resolve()
      await releaseBrandRequest.promise
      await route.continue()
    }
  )

  await page.goto("/?brand=102&page=2&per_page=3")
  const brand = page.getByRole("combobox", { name: "Marca" })
  const state = page.getByRole("combobox", { name: "Estado" })
  await expect(brand).toHaveText("Fiat")
  try {
    await brand.press("Enter")
    await page.getByRole("option", { name: "Marca da API", exact: true }).click()
    await brandRequest.promise

    await state.press("Enter")
    await page.getByRole("option", { name: "Estado da API", exact: true }).click()
  } finally {
    releaseBrandRequest.resolve()
  }

  await expect(page).toHaveURL((url) =>
    url.searchParams.get("brand") === "101" &&
    url.searchParams.get("state") === "202" &&
    url.searchParams.get("page") === "1" &&
    url.searchParams.get("per_page") === "3"
  )
  await expect(brand).toHaveText("Marca da API")
  await expect(state).toHaveText("Estado da API")
  await expect(page.getByRole("link", { name: "Marca da API Modelo de teste" })).toBeVisible()

  await page.goBack()
  await expect(brand).toHaveText("Fiat")
  await expect(state).toHaveText("Selecionar Estado")
  await page.goForward()
  await expect(brand).toHaveText("Marca da API")
  await expect(state).toHaveText("Estado da API")
})

test("keeps unpublished listings and private seller fields out of the public payload", async ({ request }) => {
  const catalog = await request.get("/")
  expect(catalog.ok()).toBe(true)
  const catalogHtml = await catalog.text()
  expect(catalogHtml).toContain("live-example")
  expect(catalogHtml).not.toMatch(/hidden-(pending|rejected|archived)|00900000000|private-seller/)

  const detail = await request.get("/anuncio/live-example")
  expect(detail.ok()).toBe(true)
  const detailHtml = await detail.text()
  expect(detailHtml).toContain("Vendedor de teste")
  expect(detailHtml).toContain("00900000000")
  expect(detailHtml).not.toMatch(/private-seller|private-customer-id|subscriptionId|isAdmin/)
})

test("shows not found for an unpublished listing received from a legacy API", async ({ page }) => {
  for (const status of ["pending", "rejected", "archived"]) {
    await page.goto(`/anuncio/hidden-${status}`)
    await expect(page.getByRole("heading", { name: "Anúncio não encontrado" })).toBeVisible()
  }
})

test("shows loading and a recoverable error when the showroom API fails", async ({ page }) => {
  await page.goto("/?brand=500", { waitUntil: "commit" })
  await expect(page.getByRole("status", { name: "Carregando anúncios" })).toBeVisible()
  await expect(page.getByRole("heading", { name: "Erro ao carregar o showroom" })).toBeVisible()
  await expect(page.getByText("Nenhum resultado encontrado.")).toHaveCount(0)
  await page.getByRole("button", { name: "Tentar novamente" }).click()
  await expect(page.getByRole("link", { name: "Marca da API Modelo de teste" })).toBeVisible()
})

test("shows a detail error for an upstream failure", async ({ page }) => {
  await page.goto("/anuncio/unavailable")
  await expect(page.getByRole("heading", { name: "Erro ao carregar anúncio" })).toBeVisible()
  await expect(page.getByRole("heading", { name: "Anúncio não encontrado" })).toHaveCount(0)
})
