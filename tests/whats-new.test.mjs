import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { publishedWhatsNew, selectFeaturedWhatsNew } from "../src/lib/select-featured-whats-new.ts";

const { items } = JSON.parse(readFileSync(new URL("../src/content/en/whats-new.json", import.meta.url)));
const swiss = items.find(item => item.id === "audio-excess-perpetual-2026");
const italy = items.find(item => item.id === "kronos-italy-audiogamma-2026");
const hanoi = items.find(item => item.id === "hanoi-audio-show-2026");

for (const [when, item, status] of [
  ["2026-12-09T12:00Z", swiss, "UPCOMING EVENT"],
  ["2026-12-11T22:59:59Z", swiss, "UPCOMING EVENT"],
  ["2026-12-11T23:00Z", swiss, "HAPPENING TODAY"],
  ["2026-12-12T22:59:59Z", swiss, "HAPPENING TODAY"],
  ["2026-12-12T23:00Z", hanoi, "LATEST NEWS"],
  ["2026-11-25T22:59:59Z", italy, "HAPPENING NOW"],
]) {
  test(when + " selects " + status, () => {
    assert.deepEqual(selectFeaturedWhatsNew(items, new Date(when)), { item, status });
  });
}

test("nearest published event wins and expired events stay archived", () => {
  const later = { ...swiss, eventStartDate: "2026-12-30", eventEndDate: "2026-12-30" };
  const input = Object.freeze([later, { ...swiss, status: "draft" }, { ...swiss, publicationDate: "2027-01-01" }, italy, swiss]);
  const now = new Date("2026-12-09T12:00Z");
  assert.equal(selectFeaturedWhatsNew(input, now).item, swiss);
  assert.deepEqual(publishedWhatsNew(input, now), [later, swiss, italy]);
});

test("empty collections and events with unconfirmed dates", () => {
  const now = new Date("2026-12-09T12:00Z");
  assert.equal(selectFeaturedWhatsNew([], now), null);
  assert.deepEqual(selectFeaturedWhatsNew([hanoi], now), { item: hanoi, status: "LATEST NEWS" });
});
