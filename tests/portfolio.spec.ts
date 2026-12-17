import { test, expect } from "@playwright/test";

for (const width of [360, 1440]) {
  test(`portfolio navigation and profile at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 890 });
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Jonas Bubela", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByText("Austin, TX", { exact: true }).filter({ visible: true }),
    ).toBeVisible();
    await expect(
      page.getByText("Get in touch", { exact: true }).first(),
    ).toHaveAttribute("href", "https://krevo.io/#contact");
    await expect(page.locator("body")).not.toContainText(
      /Mohan|igmoni|Bengaluru/,
    );
    const banner = page.getByRole("img", { name: /Downtown Austin/ });
    await expect(banner).toBeVisible();
    await expect(banner).toHaveAttribute("src", /austin\.webp/);
    await expect
      .poll(() => banner.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await expect(
      page.getByRole("img", { name: "Jonas Bubela", exact: true }),
    ).toHaveAttribute("src", /jonas.jpeg/);
    await page.getByRole("button", { name: "Switch avatar" }).click();
    await expect(
      page.getByRole("img", { name: "JB monogram" }),
    ).toHaveAttribute("src", /jb.svg/);
    const theme = await page.locator("html").getAttribute("class");
    await page.getByRole("button", { name: /toggle theme/i }).click();
    await expect(page.locator("html")).not.toHaveAttribute("class", theme!);
    await expect(
      page.getByText("Sponsorships are open. Inquire today.", { exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Inquire today." }),
    ).toHaveCount(0);
    await expect(
      page.getByText(/Victoria, TX/).first(),
    ).toBeAttached();
    await expect(
      page.getByText(/Austin, TX/).first(),
    ).toBeAttached();
    await expect(
      page.getByRole("heading", { name: "Experience", exact: true }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "Development", exact: true }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "Personal", exact: true }),
    ).toHaveCount(0);
    const letsTalk = page.getByRole("button", { name: "Let's talk" });
    await expect(letsTalk).toBeVisible();
    await letsTalk.click();
    await expect(page).toHaveURL(/\/$/);
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Projects" })
      .click();
    await expect(page).toHaveURL(/\/projects$/);
    for (const slug of ["krevo", "chartme"])
      await expect(
        page.locator(`a[href="/projects/${slug}"]`).first(),
      ).toBeAttached();
    await expect(page.locator('a[href="/projects/line"]')).toHaveCount(0);
  });
}
test("portfolio routes, feed, downloadable resume and CRM handoff", async ({
  request,
}) => {
  for (const path of [
    "projects",
    "projects/krevo",
    "projects/chartme",
    "blog",
    "blog/welcome",
    "designs",
    "side-quests",
    "resume",
    "contact",
    "sponsor",
    "sponsor/claim",
    "testimonials",
    "llms.txt",
    "sitemap.xml",
    "robots.txt",
    "assets/resume.pdf",
    "meta/og-img.png",
  ]) {
    const res = await request.get("/" + path);
    expect(res.status(), path).toBe(200);
  }
  const lineRes = await request.get("/projects/line");
  expect(await lineRes.text()).toContain("Page not found");
  for (const removed of ["work", "gears", "setup", "books", "movies"]) {
    const res = await request.get("/" + removed);
    expect(res.status(), removed).toBe(404);
  }
  const feed = await request.get("/blog/feed.xml");
  expect(await feed.text()).toContain(
    "https://www.jonasinfocus.com/blog/welcome",
  );
  for (const [path, to] of [
    ["/admin/login", "/admin/login"],
    ["/privacy", "/privacy"],
    ["/new", "/"],
  ]) {
    const res = await request.get(path, { maxRedirects: 0 });
    expect(new URL(res.headers().location).href).toBe("https://krevo.io" + to);
  }
  expect((await request.post("/api/requests")).status()).toBe(404);
  expect((await request.post("/api/sponsor/checkout")).status()).toBe(503);
  expect((await request.get("/api/spotify/callback")).status()).toBe(404);
});
