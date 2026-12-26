import { expect, test } from "@playwright/test";

test.describe("Admin bookings console (/admin/bookings)", () => {
  test("authenticates, updates status, confirms with QR ticket, checks in, and signs out", async ({ page }) => {
    let authenticated = false;
    let currentBooking = {
      id: "bk-1",
      code: "SA-ADMIN-101",
      workshop: "Acrylic on canvas",
      contactName: "Lan Phuong",
      contactPhone: "0912345678",
      contactEmail: "lanphuong@example.test",
      ticketCode: null as string | null,
      checkedInAt: null as string | null,
      preferredDate: "2099-05-12",
      seatCount: 2,
      notes: "Window table if available.",
      status: "pending" as "pending" | "contacted" | "confirmed" | "cancelled",
      confirmedStartAt: null as string | null,
    };

    await page.route("**/api/snapart/admin/bookings*", (route) => {
      if (!authenticated) {
        return route.fulfill({ status: 401, json: { message: "Sign in required." } });
      }
      return route.fulfill({ json: { bookings: [currentBooking], nextCursor: null } });
    });

    await page.route("**/api/snapart/admin/products*", (route) =>
      route.fulfill({ json: { products: [] } }),
    );

    await page.route("**/api/snapart/admin/login", (route) => {
      const payload = route.request().postDataJSON() as { email?: string; password?: string };
      if (payload.email === "admin@snapart.test" && payload.password === "studio-secret") {
        authenticated = true;
        return route.fulfill({ status: 204 });
      }
      return route.fulfill({ status: 401, json: { message: "Invalid credentials." } });
    });

    await page.route("**/api/snapart/admin/bookings/SA-ADMIN-101", (route) => {
      const payload = route.request().postDataJSON() as {
        status: "contacted" | "confirmed" | "cancelled";
        confirmedStartAt?: string;
      };
      currentBooking = {
        ...currentBooking,
        status: payload.status,
        confirmedStartAt: payload.confirmedStartAt ?? currentBooking.confirmedStartAt,
        ticketCode: payload.status === "confirmed" ? "TICKET-101" : currentBooking.ticketCode,
      };
      return route.fulfill({ json: currentBooking });
    });

    await page.route("**/api/snapart/admin/tickets/TICKET-101/check-in", (route) => {
      currentBooking = { ...currentBooking, checkedInAt: "2099-05-12T07:05:00.000Z" };
      return route.fulfill({ status: 204 });
    });

    await page.route("**/api/snapart/admin/logout", (route) => {
      authenticated = false;
      return route.fulfill({ status: 204 });
    });

    await page.goto("/admin/bookings");

    // Unauthenticated visitors see the login form.
    await expect(page.getByLabel("Admin email")).toBeVisible();
    await page.getByLabel("Admin email").fill("admin@snapart.test");
    await page.getByLabel("Password").fill("studio-secret");
    await page.getByRole("button", { name: "Sign in" }).click();

    // Bookings list loads after login.
    await expect(page.getByRole("heading", { name: "Acrylic on canvas" })).toBeVisible();
    await expect(page.getByText("Reference SA-ADMIN-101")).toBeVisible();
    await expect(page.getByText("Window table if available.")).toBeVisible();

    // Mark as contacted.
    await page.getByRole("button", { name: "Mark contacted" }).click();
    await expect(page.getByText("contacted", { exact: true })).toBeVisible();

    // Confirm booking with Vietnam local time.
    await page.getByLabel("Start time in Vietnam").fill("2099-05-12T14:00");
    await page.getByRole("button", { name: "Confirm booking" }).click();
    await expect(page.getByText("confirmed", { exact: true })).toBeVisible();
    await expect(page.getByText(/Agreed start .* \(Vietnam time\)/)).toBeVisible();

    // Expand group QR ticket and check in.
    await page.getByText("View group ticket").click();
    await expect(page.getByAltText("QR code for the studio to look up your booking")).toBeVisible();
    await expect(page.getByRole("link", { name: "Download QR" })).toHaveAttribute("download", "snapart-booking-TICKET-101.png");

    await page.getByRole("button", { name: /Check in group · 2 guests/i }).click();
    await expect(page.getByRole("status")).toContainText("Checked in");

    // Sign out returns to login form.
    await page.getByRole("button", { name: "Sign out" }).click();
    await expect(page.getByLabel("Admin email")).toBeVisible();
  });
});
