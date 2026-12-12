import { expect, test } from "@playwright/test";

test("Elowen stays beside the page and responds to keyboard pets", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1120, height: 800 });
  await page.addInitScript(() =>
    sessionStorage.setItem("has_seen_preloader", "true"),
  );
  await page.goto("/");
  const cat = page.getByRole("button", { name: /Pet Elowen/ });
  await expect(cat).toHaveCount(1);
  await expect(cat).toBeVisible();
  const start = await cat.boundingBox();
  expect(start!.x).toBeGreaterThanOrEqual((1120 + 768) / 2);
  await page.mouse.move(65, 180);
  await page.mouse.move(800, 380);
  await page.mouse.wheel(0, 480);
  await cat.press("Enter");
  await expect(cat).toHaveAttribute("data-pose", "smile");
  await expect(cat.locator("svg")).toBeVisible();
  await expect(cat).toHaveAttribute("data-pose", "sit");
  expect(await cat.boundingBox()).toEqual(start);
  await expect(page.locator('script[src*="oneko"], #oneko')).toHaveCount(0);
});

test.describe("small screens", () => {
  test.use({
    hasTouch: true,
    viewport: { width: 320, height: 720 },
    reducedMotion: "reduce",
  });

  test("Elowen perches clear of the profile controls and honors reduced motion", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    const cat = page.getByRole("button", { name: /Pet Elowen/ });
    await expect(cat).toHaveCount(1);
    const badge = page
      .getByText("Austin, TX", { exact: true })
      .filter({ visible: true });
    const location = await badge.boundingBox();
    const box = await cat.boundingBox();
    expect(box!.x).toBeGreaterThan(location!.x + location!.width);
    expect(box!.x + box!.width).toBeLessThanOrEqual(320);
    expect(
      await cat.evaluate(
        (el) => getComputedStyle(el.firstElementChild!).backgroundImage,
      ),
    ).toContain("elowen.webp");
    const sheet = await page.request.get("/assets/elowen.webp");
    expect(sheet.headers()["content-type"]).toBe("image/webp");
    await cat.tap();
    await expect(cat.locator("svg")).toBeVisible();
    await expect(cat).toHaveAttribute("data-pose", "sit");
    await expect(cat.locator("svg")).toHaveCSS("animation-name", "none");
    await expect(cat.locator("svg")).toHaveCount(0);
    await page.evaluate(() => window.scrollTo(0, 850));
    await expect(cat).not.toBeInViewport();
    expect(errors).toEqual([]);
  });
});
