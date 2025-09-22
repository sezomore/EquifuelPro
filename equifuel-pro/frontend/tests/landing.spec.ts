import { test, expect } from "@playwright/test";

test("landing page displays EquiFuel Pro correctly", async ({ page }) => {
  await page.goto("/");

  // Expect the page to have "EquiFuel Pro" in the title
  await expect(page).toHaveTitle(/EquiFuel Pro/i);

  // Expect the main heading to be visible
  await expect(
    page.getByRole("heading", { name: "EquiFuel Pro" }),
  ).toBeVisible();

  // Expect the navbar to contain navigation links
  await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Horses" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Nutrition" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Reports" })).toBeVisible();

  // Expect the subtitle to be visible
  await expect(
    page.getByText("Professional equine sports nutrition management"),
  ).toBeVisible();
});
