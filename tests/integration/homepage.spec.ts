import { test, expect } from "@playwright/test";

test.describe("HEARTH homepage", () => {
  test("renders the HEARTH header", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("img", { name: "HEARTH" })).toBeVisible();
    const bbqsTools = page.getByRole("region", {
      name: "BBQS-Developed Tools",
    });
    const communityTools = page.getByRole("region", {
      name: "Community-Developed Tools",
    });
    await expect(bbqsTools).toContainText(
      "Custom tools developed in response to input from BBQS consortium members.",
    );
    await expect(communityTools).toContainText(
      "Community-developed tools integrated with EMBER data.",
    );
    await expect(bbqsTools.getByRole("link")).toHaveCount(3);
    await expect(communityTools.getByRole("link")).toHaveCount(1);
  });

  test("links to the Upload app", async ({ page }) => {
    await page.goto("/");
    const uploadCard = page.getByRole("link", { name: /upload/i });
    await expect(uploadCard).toBeVisible();
    await expect(uploadCard).toHaveAttribute(
      "href",
      "https://upload.brain-bbqs.org",
    );
    await expect(uploadCard).toHaveAttribute("target", "_blank");
  });

  test("links to the Clip Extractor app", async ({ page }) => {
    await page.goto("/");
    const clipCard = page.getByRole("link", { name: /clip extractor/i });
    await expect(clipCard).toBeVisible();
    await expect(clipCard).toHaveAttribute(
      "href",
      "https://clip-extractor.brain-bbqs.org",
    );
    await expect(clipCard).toHaveAttribute("target", "_blank");
  });

  test("links to the Encoding Helper app", async ({ page }) => {
    await page.goto("/");
    const encodingCard = page.getByRole("link", { name: /encoding helper/i });
    await expect(encodingCard).toBeVisible();
    await expect(encodingCard).toHaveAttribute(
      "href",
      "https://encoding-helper.brain-bbqs.org",
    );
    await expect(encodingCard).toHaveAttribute("target", "_blank");
  });

  test("links to the EMBER RAVE Visualizer app", async ({ page }) => {
    await page.goto("/");
    const raveCard = page.getByRole("link", {
      name: /ember rave visualizer/i,
    });
    await expect(raveCard).toBeVisible();
    await expect(raveCard).toHaveAttribute(
      "href",
      "https://rave-visualizer.brain-bbqs.org",
    );
    await expect(raveCard).toHaveAttribute("target", "_blank");
    const logo = raveCard.locator("img");
    const ratios = await logo.evaluate((element) => {
      const image = element as HTMLImageElement;
      const bounds = image.getBoundingClientRect();
      return {
        natural: image.naturalWidth / image.naturalHeight,
        rendered: bounds.width / bounds.height,
      };
    });
    expect(ratios.rendered).toBeCloseTo(ratios.natural, 2);
    const uploadLogo = page
      .getByRole("link", { name: /^upload/i })
      .locator("img");
    const [raveHeight, uploadHeight] = await Promise.all([
      logo.evaluate((element) => element.getBoundingClientRect().height),
      uploadLogo.evaluate((element) => element.getBoundingClientRect().height),
    ]);
    expect(raveHeight).toBeGreaterThan(uploadHeight * 1.25);
  });
});
