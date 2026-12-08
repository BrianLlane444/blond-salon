import assert from "node:assert/strict";
import test from "node:test";
import { getBookingDestination } from "./booking.ts";

const fallback = "https://www.instagram.com/sallon_blond/";

test("missing configuration keeps the Instagram enquiry flow", () => {
  for (const value of [undefined, "", "   "]) {
    assert.deepEqual(getBookingDestination(value, fallback), {
      kind: "instagram", href: fallback,
    });
  }
});

test("a verified HTTPS booking link preserves its path and query", () => {
  const url = "https://calendly.com/example/visit?month=2026-10";
  assert.deepEqual(getBookingDestination(` ${url} `, fallback), {
    kind: "provider", href: url,
  });
});

test("unsafe or malformed configuration cannot become a booking link", () => {
  for (const value of ["javascript:alert(1)", "http://example.com", "/visit", "invalid", "https://user:secret@example.com/"]) {
    assert.equal(getBookingDestination(value, fallback).kind, "instagram");
  }
});
