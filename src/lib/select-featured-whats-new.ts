import type { WhatsNewItem } from "../types/whats-new";

export function publishedWhatsNew(items: readonly WhatsNewItem[], now: Date) {
  const publicationDay = now.toISOString().slice(0, 10);
  return items
    .filter(item => item.status !== "draft" && (!item.publicationDate || item.publicationDate <= publicationDay))
    .sort((a, b) => (b.publicationDate ?? "").localeCompare(a.publicationDate ?? ""));
}

export function selectFeaturedWhatsNew(items: readonly WhatsNewItem[], now: Date) {
  const published = publishedWhatsNew(items, now);
  let upcoming: WhatsNewItem | undefined;
  for (const item of published) {
    const start = item.eventStartDate;
    if (!start || !item.eventTimezone) continue;
    const end = item.eventEndDate ?? start;
    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: item.eventTimezone, year: "numeric", month: "2-digit", day: "2-digit",
    }).format(now);
    if (today >= start && today <= end) {
      return { item, status: start === end ? "HAPPENING TODAY" : "HAPPENING NOW" };
    }
    if (today < start && (!upcoming || start < upcoming.eventStartDate!)) upcoming = item;
  }
  if (upcoming) return { item: upcoming, status: "UPCOMING EVENT" };
  return published.length ? { item: published[0], status: "LATEST NEWS" } : null;
}
