import test from "node:test";
import assert from "node:assert/strict";
import { bookingAttempt } from "../lib/booking-attempt.ts";

test("reuse a pending key after reload and release it after confirmation", async () => {
  const data = new Map();
  Object.defineProperty(globalThis, "sessionStorage", { configurable: true, value: {
    getItem(key) { return data.get(key) ?? null; },
    setItem(key, value) { data.set(key, value); },
    removeItem(key) { data.delete(key); },
  } });
  try {
    const body = JSON.stringify({ contactEmail: "guest@example.test", seatCount: 7 });
    const first = await bookingAttempt(body);
    const reloaded = await import("../lib/booking-attempt.ts?reload");
    assert.equal((await reloaded.bookingAttempt(body)).key, first.key);
    assert.notEqual((await bookingAttempt(body + " ")).key, first.key);
    assert.ok(!JSON.stringify([...data]).includes("guest@example.test"));
    first.clear();
    assert.notEqual((await bookingAttempt(body)).key, first.key);
  } finally {
    delete globalThis.sessionStorage;
  }
});
