import { expect, test } from "@playwright/test";

test.describe("Bilingual ENG / VIE switching", () => {
  test("switches subpages to Vietnamese and persists across navigation and reload", async ({ page }) => {
    await page.route("**/api/snapart/products*", (route) =>
      route.fulfill({ json: { products: [] } }),
    );

    await page.goto("/workshops");
    await expect(page.getByRole("heading", { name: "Workshops" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Book now/i })).toBeVisible();

    await page.getByRole("button", { name: "VIE" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "vi");
    await expect(page.getByRole("link", { name: /Đặt lịch ngay/i })).toBeVisible();

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "vi");
    await expect(page.getByRole("link", { name: /Đặt lịch ngay/i })).toBeVisible();

    await page.goto("/gallery");
    await expect(page.getByRole("heading", { name: /Triển lãm/i })).toBeVisible();

    await page.goto("/about");
    await expect(page.getByRole("heading", { name: /Một chút sắc màu/i })).toBeVisible();

    await page.goto("/custom-art");
    await expect(page.getByRole("heading", { name: "Tranh đang có sẵn" })).toBeVisible();
  });
});
