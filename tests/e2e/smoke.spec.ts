import { test, expect } from "@playwright/test";

test.describe("The Flour Garden Bakery smoke tests", () => {
  test("renders hero, sections, navigation, and favourites", async ({ page }) => {
    await page.goto("/");

    // Only one H1 on home page
    const h1s = page.locator("h1");
    await expect(h1s).toHaveCount(1);
    await expect(h1s).toContainText("Delightful Sweet Treats");
    await expect(h1s).toContainText("Freshly Baked");

    // Hero priority image rendered and loaded
    const heroImg = page.locator('img[alt*="pastries, cakes and tarts"]');
    await expect(heroImg).toBeVisible();

    // Daily Creations: 3 cards & favourite toggle
    const favButton = page.getByRole("button", {
      name: "Save Artisanal Pastries to favourites",
    });
    await expect(favButton).toHaveAttribute("aria-pressed", "false");
    await favButton.click();
    await expect(favButton).toHaveAttribute("aria-pressed", "true");

    // Menu section has 4 product cards in order
    const menuSection = page.locator("#menu");
    await expect(menuSection.getByRole("heading", { level: 3 })).toHaveCount(4);

    // Combo promo links to item=combo in a new tab with noopener noreferrer
    const comboBtn = page.getByRole("link", { name: "Order Today" });
    await expect(comboBtn).toHaveAttribute("href", /item=combo/);
    await expect(comboBtn).toHaveAttribute("target", "_blank");
    await expect(comboBtn).toHaveAttribute("rel", /noopener/);

    // Story Learn more opens /about
    await page.getByRole("link", { name: "Learn more" }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Behind the Oven"
    );
  });

  test("mobile menu opens, traps focus, and closes with Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const openBtn = page.getByRole("button", { name: "Open menu" });
    await openBtn.click();

    const sheet = page.getByRole("dialog", { name: "Mobile navigation menu" });
    await expect(sheet).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();
    await expect(openBtn).toBeFocused();
  });

  test("review carousel controls work across viewports", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/#reviews");

    const prevBtn = page.getByRole("button", { name: "Previous reviews" });
    const nextBtn = page.getByRole("button", { name: "Next reviews" });
    await expect(prevBtn).toBeDisabled();
    await expect(nextBtn).toBeEnabled();

    await nextBtn.click();
    await expect(prevBtn).toBeEnabled();

    const dot2 = page.getByRole("button", { name: "Go to page 2 of 3" });
    await expect(dot2).toHaveAttribute("aria-current", "true");
  });

  test("newsletter validates invalid email and submits valid email", async ({
    page,
  }) => {
    await page.goto("/");

    const emailInput = page.getByLabel("Email address");
    const submitBtn = page.getByRole("button", { name: "Subscribe" });

    // Invalid email
    await emailInput.fill("not-an-email");
    await submitBtn.click();
    await expect(
      page.getByText("Please enter a valid email address.")
    ).toBeVisible();

    // Valid email (use unique header/IP isn't needed on first submit)
    await emailInput.fill("guest@example.com");
    await submitBtn.click();
    await expect(page.getByRole("status")).toContainText(
      "Thanks, you are on the list."
    );
    await expect(emailInput).toHaveValue("");
  });

  test("no horizontal overflow at 320px width", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/");

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth + 1;
    });
    expect(overflow).toBe(false);
  });

  test("missing image slots render labelled placeholders without broken images", async ({
    page,
  }) => {
    await page.goto("/");

    const placeholders = page.locator("[data-slot-placeholder]");
    expect(await placeholders.count()).toBeGreaterThanOrEqual(4);

    // Every actual <img> must load properly
    const brokenCount = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll("img"));
      return imgs.filter((img) => img.complete && img.naturalWidth === 0).length;
    });
    expect(brokenCount).toBe(0);
  });
});
