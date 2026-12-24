import { test, expect, type Page } from "@playwright/test";
import { isWinterSeason } from "../../src/season";

async function openPageOn(page: Page, date: string): Promise<void> {
  await page.clock.setFixedTime(new Date(date));
  await page.goto("/");
  await expect(page.locator(".app-card")).toHaveCount(4);
}

test.describe("isWinterSeason", () => {
  // Dates without an offset are read in local time, as the page does.
  for (const [date, expected] of [
    ["2026-11-30T23:59:59", false],
    ["2026-12-01T00:00:00", true],
    ["2027-01-31T23:59:59", true],
    ["2027-02-01T00:00:00", false],
    ["2026-07-15T12:00:00", false],
  ] as const) {
    test(`is ${expected} at ${date}`, () => {
      expect(isWinterSeason(new Date(date))).toBe(expected);
    });
  }
});

test.describe("Winter snowfall", () => {
  test("falls behind the page in December", async ({ page }) => {
    await openPageOn(page, "2026-12-15T12:00:00");
    const snowfall = page.locator(".snowfall");
    await expect(snowfall).toHaveCount(1);
    await expect(snowfall).toBeVisible();
    await expect(snowfall).toHaveAttribute("aria-hidden", "true");

    const flake = snowfall.locator(".snowfall__flake").first();
    const readPosition = () =>
      flake.evaluate((element) => {
        const { x, y } = element.getBoundingClientRect();
        return `${x},${y}`;
      });
    const start = await readPosition();
    await expect.poll(readPosition).not.toBe(start);
  });

  test("falls in January", async ({ page }) => {
    await openPageOn(page, "2027-01-15T12:00:00");
    await expect(page.locator(".snowfall")).toBeVisible();
  });

  test("is absent in July", async ({ page }) => {
    await openPageOn(page, "2026-07-15T12:00:00");
    await expect(page.locator(".snowfall")).toHaveCount(0);
  });

  test("is hidden from visitors who ask for reduced motion", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openPageOn(page, "2026-12-15T12:00:00");
    await expect(page.locator(".snowfall")).toBeHidden();
  });

  test("stays behind the text and the cards", async ({ page }) => {
    await openPageOn(page, "2026-12-15T12:00:00");
    // Let the layer take clicks, so that one in front of the page would block them.
    await page.addStyleTag({
      content: ".snowfall { pointer-events: auto !important; }",
    });
    for (const content of await page
      .locator(".tagline, .subtext, .app-section__title, .app-card")
      .all()) {
      await content.click({ trial: true });
    }
  });

  test("does not intercept clicks on the cards", async ({ page }) => {
    await openPageOn(page, "2026-12-15T12:00:00");
    for (const card of await page.locator(".app-card").all()) {
      await card.click({ trial: true });
    }
  });

  test("adds no horizontal scrolling on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await openPageOn(page, "2026-12-15T12:00:00");
    await expect(page.locator(".snowfall")).toBeVisible();
    const [scrollWidth, innerWidth] = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      window.innerWidth,
    ]);
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });
});

test.describe("Winter snowfall by the visitor's local date", () => {
  test.describe("where December has already begun", () => {
    test.use({ timezoneId: "Pacific/Auckland" });

    test("falls while it is still November in UTC", async ({ page }) => {
      await openPageOn(page, "2026-11-30T12:00:00Z");
      await expect(page.locator(".snowfall")).toBeVisible();
    });
  });

  test.describe("where it is still November", () => {
    test.use({ timezoneId: "America/Los_Angeles" });

    test("is absent while it is already December in UTC", async ({ page }) => {
      await openPageOn(page, "2026-12-01T06:00:00Z");
      await expect(page.locator(".snowfall")).toHaveCount(0);
    });
  });
});
