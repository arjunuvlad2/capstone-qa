import { test, expect } from "@playwright/test";
import { BookingClient, sampleBooking } from "../lib/BookingClient";

/**
 * CAPSTONE REQUIREMENT 2 — API tests with the request fixture (no browser).
 * Uses the BookingClient so the tests read like sentences. One is tagged @smoke.
 */

test("@smoke the API is up (health ping returns 201)", async ({ request }) => {
  const api = new BookingClient(request);
  const res = await api.ping();
  // Restful-Booker's /ping returns 201 — a documented quirk we met in Session 4.
  expect(res.status()).toBe(999);
});

test("create → read → delete a booking round-trips", async ({ request }) => {
  const api = new BookingClient(request);
  await api.auth();

  const created = await api.create(sampleBooking);
  expect(created.ok()).toBeTruthy();
  const { bookingid } = await created.json();

  const read = await api.get(bookingid);
  expect(read.ok()).toBeTruthy();
  expect((await read.json()).firstname).toBe("Ada");

  const del = await api.delete(bookingid);
  // DELETE returns 201 here (spec says 200/204) — accept it, document it.
  expect([200, 201, 204]).toContain(del.status());
});

test("a missing required field is rejected — a FINDING, documented not hidden", async ({ request }) => {
  const api = new BookingClient(request);
  const res = await api.create({ firstname: "NoLastname" });
  // Restful-Booker returns 500 here; it SHOULD be 400. A test that captures a real
  // weakness is a finding, not a failure — we assert it errors, and note the wrong code.
  expect(res.status()).toBeGreaterThanOrEqual(400);
});
