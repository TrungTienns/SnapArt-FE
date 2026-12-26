import { expect, test } from "@playwright/test";

const workshops = [
  {
    id: "acrylic",
    title: "Acrylic on canvas",
    description: "Layer bold colour, one brushstroke at a time.",
    maxGroupSize: 7,
  },
  {
    id: "watercolor",
    title: "Watercolour on paper",
    description: "Let pigment and water find their own edges.",
    maxGroupSize: 5,
  },
];

test.describe("Workshop booking flow (/booking)", () => {
  test("validates required fields and completes multi-step booking", async ({ page }) => {
    await page.route("**/api/snapart/workshops", (route) =>
      route.fulfill({ json: workshops }),
    );

    let receivedBody: Record<string, unknown> | null = null;
    await page.route("**/api/snapart/booking-requests", (route) => {
      receivedBody = route.request().postDataJSON() as Record<string, unknown>;
      return route.fulfill({ json: { code: "SA-BOOK-001" } });
    });

    await page.goto("/booking");
    await expect(page.getByLabel("Acrylic on canvas")).toBeVisible();

    await page.locator("label.workshop-choice", { hasText: "Watercolour on paper" }).click();
    await page.getByRole("button", { name: /Continue to your visit/i }).click();

    // Verify Step 1 validation before filling required inputs.
    await page.getByRole("button", { name: /Review request/i }).click();
    await expect(page.locator(".workshop-alert")).toContainText("Check the marked fields before continuing.");
    await expect(page.locator("#workshop-name-error")).toHaveText("Enter your name.");

    await page.getByLabel("Preferred date").fill("05/03/2099");
    await page.getByRole("button", { name: "Add one guest" }).click();
    await page.locator('[name="contactName"]').fill("Minh Anh");
    await page.locator('[name="contactPhone"]').fill("0901234567");
    await page.getByLabel("Email for your ticket").fill("minhanh@example.test");
    await page.locator('[name="notes"]').fill("First time painting together.");

    await page.getByRole("button", { name: /Review request/i }).click();
    await expect(page.locator(".workshop-review")).toContainText("Watercolour on paper");
    await expect(page.locator(".workshop-review")).toContainText("Minh Anh");

    await page.getByRole("button", { name: /Send booking request/i }).click();
    await expect(page.getByRole("heading", { name: "Request received." })).toBeVisible();
    await expect(page.locator(".workshop-reference")).toContainText("SA-BOOK-001");

    expect(receivedBody).toMatchObject({
      workshopId: "watercolor",
      preferredDate: "2099-03-05",
      seatCount: 2,
      contactName: "Minh Anh",
      contactPhone: "0901234567",
      contactEmail: "minhanh@example.test",
      notes: "First time painting together.",
    });
  });

  test("reuses the same Idempotency-Key across failed attempt and page reload", async ({ page }) => {
    await page.route("**/api/snapart/workshops", (route) =>
      route.fulfill({ json: workshops }),
    );

    const idempotencyKeys: string[] = [];
    await page.route("**/api/snapart/booking-requests", (route) => {
      const key = route.request().headers()["idempotency-key"];
      if (key) idempotencyKeys.push(key);
      if (idempotencyKeys.length === 1) {
        return route.abort("failed");
      }
      return route.fulfill({ json: { code: "SA-RETRY-999" } });
    });

    const fillAndSubmit = async () => {
      await page.goto("/booking");
      await page.getByRole("button", { name: /Continue to your visit/i }).click();
      await page.getByLabel("Preferred date").fill("10/04/2099");
      await page.locator('[name="contactName"]').fill("QA Guest");
      await page.locator('[name="contactPhone"]').fill("0901234567");
      await page.getByLabel("Email for your ticket").fill("qa@example.test");
      await page.getByRole("button", { name: /Review request/i }).click();
      await page.getByRole("button", { name: /Send booking request/i }).click();
    };

    await fillAndSubmit();
    await expect(page.locator(".workshop-alert")).toContainText("We couldn’t verify your request.");

    // Reload and resubmit with identical details — sessionStorage preserves the pending key.
    await fillAndSubmit();
    await expect(page.getByRole("heading", { name: "Request received." })).toBeVisible();
    await expect(page.locator(".workshop-reference")).toContainText("SA-RETRY-999");

    expect(idempotencyKeys).toHaveLength(2);
    expect(idempotencyKeys[0]).toBeTruthy();
    expect(idempotencyKeys[0]).toBe(idempotencyKeys[1]);
  });
});
