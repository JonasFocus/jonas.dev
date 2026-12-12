import { expect, test } from "@playwright/test";

test("mobile intro centers the dot and greeting through word changes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  // Measure both the incoming and outgoing greeting while they overlap.
  const greetings = page.locator("[data-preloader] p");
  await expect
    .poll(() =>
      greetings.evaluateAll((words) => {
        if (words.length < 2) return false;
        return words.every((word) => {
          const dot = word.firstElementChild!.getBoundingClientRect();
          const text = word.lastElementChild!.getBoundingClientRect();
          const center = (dot.left + text.right) / 2;
          return Math.abs(center - window.innerWidth / 2) < 1;
        });
      }),
    )
    .toBe(true);
  await expect(page.locator("[data-preloader]")).toHaveCount(0);
});
