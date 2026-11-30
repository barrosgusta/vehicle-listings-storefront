# Vitrine Auto

A Brazilian Portuguese showroom for enthusiast cars. Browse by make and location, open a listing’s photo gallery, and read its specifications and story. Built with Next.js App Router, TypeScript, Tailwind CSS, Radix UI, and Motion.

[Open the demo showroom](https://projeto-classificado-store-git-cod-03aa9b-barrosgustas-projects.vercel.app) to browse six fictional listings without an account. The [BMW 330i E46](https://projeto-classificado-store-git-cod-03aa9b-barrosgustas-projects.vercel.app/anuncio/demo-bmw-330i) has a three-photo gallery with keyboard and touch navigation.

![Demo showroom showing make and location filters and two car listings](docs/screenshots/showroom.webp)

[View the BMW 330i E46 detail screenshot](docs/screenshots/listing.webp)

## Admin walkthrough

[Download the admin walkthrough (MP4, 1:15)](docs/admin-walkthrough.mp4?raw=true). See a seller submit a vehicle, the pending listing stay hidden, and an admin approve it so it appears in the showroom. Recorded locally with fictional accounts and vehicle data.

## Run locally

Use Node.js 24 and npm. From your checkout of the storefront, run:

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [localhost:3000](http://localhost:3000). The example environment starts the showroom with six fictional listings, local generated car imagery, and bundled fonts. Demo mode runs independently of the admin repository, listings API, and FIPE service. Seller contact and access tracking are disabled in demo.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `STOREFRONT_MODE` | Use `demo` for the bundled catalog or `live` for the existing listings API. If omitted, Vercel Preview uses demo. Other environments use live when `API_URL` is present and demo otherwise. Set `live` explicitly for a preview connected to a staging API. |
| `API_URL` | Live API base URL, such as `https://api.example.com`. Include the path prefix if the API has one. Server-side only. |
| `NEXT_PUBLIC_ADMIN_URL` | Optional live-mode destination for **Anunciar**, such as `https://admin.example.com`. Set it before building for production. |

Live mode keeps the existing `/anuncios` collection, detail, filter, and access endpoints. The collection accepts `brand`, `state`, `city`, `page`, and `per_page`. Showroom URLs keep option IDs. The storefront sends the corresponding names to the collection endpoint and a state ID to the city-options endpoint. It defaults to 12 records per page. The API returns an array without a total, so the storefront offers **Próxima** after a full page. FIPE pricing appears when the live listing includes FIPE brand, model, and year codes and the service responds.

## Try the demo

1. Open the showroom. Four cars appear on the first page. Click **Próxima** for the final two, then **Anterior** to return.
2. Open **BMW 330i E46** to see the photo gallery, price, specifications, and description. Use the expand button to view all three photos.
3. In the showroom, select **BMW** under **Marca**, **São Paulo** under **Estado**, and **Campinas** under **Cidade**. The **BMW 328i Coupé E36** is the only match.
4. Switch **Estado** to **Paraná** to clear the selected city and see the empty state. **Limpar Filtros** restores the showroom. You can also open [an unknown brand](https://projeto-classificado-store-git-cod-03aa9b-barrosgustas-projects.vercel.app/?brand=999999999) directly.

## Verify

```bash
npm run lint
npm run typecheck
npm run build
npx playwright install chromium webkit
npm run test:e2e
```

The browser tests start the production build on local ports 3100 and 3101 and a synthetic API on 3102. They exercise the demo showroom, gallery, combined filters, pagination boundaries, missing listings, empty results, keyboard focus, and the mobile layout in Chromium and WebKit. A touch test in mobile WebKit exercises swipe navigation and drag-to-close. The live-mode tests use the stub to verify request paths and parameters, API-only results, loading, and recovery from upstream errors. GitHub Actions runs the same checks on Linux with `npx playwright install --with-deps chromium webkit`. Pull requests also exercise keyboard navigation and focus restoration in native Safari on macOS.
