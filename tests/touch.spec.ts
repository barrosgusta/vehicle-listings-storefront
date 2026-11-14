import { expect, test, type Locator } from "@playwright/test"

async function swipe(image: Locator, dx: number, dy: number) {
  await image.evaluate(async (target, { dx, dy }) => {
    const { x, y, width, height } = target.getBoundingClientRect()
    const startX = Math.max(0, x) + Math.min(width, innerWidth) / 2
    const startY = y + height / 2

    function dispatch(type: string, clientX: number, clientY: number) {
      // Desktop WebKit's mobile emulation lacks the Touch constructor.
      const touch = { identifier: 1, target, clientX, clientY }
      const event = new Event(type, { bubbles: true, cancelable: true })
      Object.defineProperties(event, {
        touches: { value: type === "touchend" ? [] : [touch] },
        changedTouches: { value: [touch] },
      })
      target.dispatchEvent(event)
    }

    dispatch("touchstart", startX, startY)
    dispatch("touchmove", startX + dx, startY + dy)
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
    dispatch("touchend", startX + dx, startY + dy)
  }, { dx, dy })
}

test("swipes between photos and drags the gallery closed", async ({ page }) => {
  await page.goto("/anuncio/demo-bmw-330i")
  await page.getByRole("button", { name: "Ampliar fotos do anúncio" }).tap()
  const gallery = page.getByRole("dialog", { name: "Fotos do anúncio" })
  await expect(gallery.getByText("1 / 3")).toBeVisible()
  await swipe(gallery.getByRole("img", { name: "Imagem" }), -110, 0)
  await expect(gallery.getByText("2 / 3")).toBeVisible()
  const secondPhoto = gallery.locator('img[src*="bmw-330i-rear"][alt="Imagem"]')
  await expect(secondPhoto).toBeInViewport()
  await swipe(secondPhoto, 0, 175)
  await expect(gallery).toBeHidden()
})
