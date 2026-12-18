import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = ["/", "/work/", "/about/", "/process/", "/play/", "/contact/"];

test.describe("InventoXtar routes and navigation", () => {
  test("homepage loads with no console errors", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /small team/i })).toBeVisible();
    expect(errors).toEqual([]);
  });

  for (const route of routes) {
    test(`direct route ${route} loads`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.ok()).toBeTruthy();
      await expect(page.locator("header.site-header")).toBeVisible();
      await expect(page.locator("footer.site-footer")).toBeVisible();
    });
  }

  test("navigation links move between routes", async ({ page }) => {
    await page.goto("/");
    await page.locator("#site-nav").getByRole("link", { name: "Work" }).click();
    await expect(page).toHaveURL(/\/work\/$/);
    await expect(page.getByRole("heading", { name: /built with curiosity/i })).toBeVisible();
    await page.locator("#site-nav").getByRole("link", { name: "Play" }).click();
    await expect(page).toHaveURL(/\/play\/$/);
    await expect(page.getByRole("heading", { name: /player one/i })).toBeVisible();
  });

  test("project filters update visible content", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /software 02/i }).click();
    await expect(page.getByRole("heading", { name: "Flowstate" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Copper & Co." })).toBeHidden();
  });

  test("play banners and external links are present", async ({ page }) => {
    await page.goto("/play/");
    await expect(page.locator(".play-game")).toHaveCount(5);
    await expect(page.locator(".play-game__image")).toHaveCount(5);
    await expect(page.getByRole("link", { name: "GitHub ↗" })).toHaveAttribute("target", "_blank");
  });

  test("pages expose essential SEO metadata", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/InventoXtar/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /software, mods/i);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("img.brand-avatar").first()).toHaveAttribute("src", /avatars\.githubusercontent\.com/);
  });

  test("mobile menu opens and closes", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    const menu = page.getByRole("button", { name: /menu/i });
    await menu.click();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await page.getByRole("navigation").getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/about\/$/);
  });

  test("go-to-top appears after scrolling", async ({ page }) => {
    await page.goto("/");
    const topButton = page.locator(".back-to-top");
    await expect(topButton).not.toHaveClass(/is-visible/);
    await page.evaluate(() => window.scrollTo(0, window.innerHeight));
    await expect(topButton).toHaveClass(/is-visible/);
    await topButton.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(20);
  });
});

test.describe("responsive layout", () => {
  for (const viewport of [
    { name: "mobile-375", width: 375, height: 812 },
    { name: "mobile-390", width: 390, height: 844 },
    { name: "tablet-768", width: 768, height: 1024 },
    { name: "laptop-1366", width: 1366, height: 768 },
    { name: "desktop-1920", width: 1920, height: 1080 },
  ]) {
    test(`${viewport.name} has no horizontal overflow`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto("/");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
    });
  }
});

test("home page has no detectable axe violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
