import { test, expect } from "@playwright/test";

test.describe("EquiFuel Pro Happy Path", () => {
  test("create 600kg jumper in heavy work, add feeds, analyze and expect recommendations", async ({
    page,
  }) => {
    // Navigate to the app
    await page.goto("/");

    // Navigate to Diet Builder
    await page.getByRole("link", { name: "Diet Builder" }).click();
    await page.waitForURL("/diet");

    // Fill in horse profile for 600kg jumper in heavy work
    await page.getByLabel("Horse Name").fill("Test Jumper");
    await page.getByLabel("Age (years)").fill("8");
    await page.getByLabel("Body Weight (kg)").fill("600");
    await page.getByLabel("Activity Level").selectOption("heavy_work");
    await page.getByLabel("Life Stage").selectOption("mature");
    await page.getByLabel("Sex").selectOption("gelding");
    await page.getByLabel("Discipline (Optional)").selectOption("jumping");

    // Wait for the profile to be set and live totals to update
    await page.waitForTimeout(1000);

    // Add Timothy Hay (forage) - use first available forage
    const forageSelect = page.getByLabel("Forage").first();
    await forageSelect.selectOption({ index: 1 });
    await page.getByLabel("Amount (kg/day)").first().fill("8");
    await page.getByRole("button", { name: "Add Forage" }).click();

    // Wait for forage to be added
    await page.waitForTimeout(500);

    // Add feed - use first available feed
    const feedSelect = page.getByLabel("Feed").first();
    await feedSelect.selectOption({ index: 1 });
    await page.getByLabel("Amount (kg/day)").nth(1).fill("4");
    await page.getByRole("button", { name: "Add Feed" }).click();

    // Wait for feed to be added
    await page.waitForTimeout(500);

    // Add supplement (oil equivalent)
    const supplementSelect = page.getByLabel("Supplement").first();
    await supplementSelect.selectOption({ index: 1 });
    await page.getByLabel("Amount").first().fill("100");
    await page.getByRole("button", { name: "Add Supplement" }).click();

    // Wait for supplement to be added
    await page.waitForTimeout(500);

    // Wait for live totals to calculate
    await page.waitForTimeout(2000);

    // Verify live totals are showing some values (not "unknown")
    await expect(page.getByText("DE Energy")).toBeVisible();

    // Navigate to Results for analysis
    await page.getByRole("button", { name: /Analyze Nutrition/ }).click();
    await page.waitForURL("/results");

    // Wait for analysis to complete
    await expect(page.getByText("Nutritional Adequacy")).toBeVisible({
      timeout: 10000,
    });

    // Verify nutrient bars are displayed
    await expect(page.getByText("Energy (DE)")).toBeVisible();
    await expect(page.getByText("Crude Protein")).toBeVisible();
    await expect(page.getByText("Vitamin E")).toBeVisible();

    // Check for special considerations
    await expect(page.getByText("Calcium:Phosphorus Ratio")).toBeVisible();
    await expect(page.getByText("Starch Load")).toBeVisible();

    // Verify recommendations section exists and has content
    await expect(page.getByText("Recommendations")).toBeVisible();

    // Check for at least one recommendation with priority badge
    const priorityBadges = page.getByText(/Critical|High|Medium|Low/).first();
    await expect(priorityBadges).toBeVisible();

    // Verify discipline chip is shown
    await expect(page.getByText("jumping")).toBeVisible();

    // Count recommendations - expect at least one for a performance horse
    const recommendationCards = page.locator(
      '[class*="border-gray-200 rounded-lg"]',
    );
    const recommendationCount = await recommendationCards.count();
    expect(recommendationCount).toBeGreaterThan(0);

    console.log(
      `✅ Found ${recommendationCount} recommendations for heavy work jumper`,
    );

    // Test navigation back to Diet Builder
    await page.getByRole("button", { name: "Modify Diet" }).click();
    await page.waitForURL("/diet");

    // Verify we're back on diet builder with our data preserved
    await expect(page.getByDisplayValue("Test Jumper")).toBeVisible();
    await expect(page.getByDisplayValue("600")).toBeVisible();

    console.log(
      "✅ Heavy work jumper nutrition analysis completed successfully!",
    );
  });

  test("library search and navigation", async ({ page }) => {
    // Navigate to Library
    await page.goto("/library");

    // Test tab switching
    await page.getByRole("button", { name: "Feeds" }).click();
    await expect(page.getByText("Feeds (")).toBeVisible();

    await page.getByRole("button", { name: "Supplements" }).click();
    await expect(page.getByText("Supplements (")).toBeVisible();

    // Go back to Forages
    await page.getByRole("button", { name: "Forages" }).click();

    // Test search functionality
    await page.getByPlaceholder(/Search/).fill("hay");

    // Wait for search debounce
    await page.waitForTimeout(500);

    // Verify search functionality works (results or no results message)
    const hasResults = (await page.locator("tbody tr").count()) > 0;
    const hasNoResultsMessage = await page
      .getByText("No forages found")
      .isVisible();

    expect(hasResults || hasNoResultsMessage).toBeTruthy();

    console.log("✅ Library search and navigation completed successfully!");
  });
});
