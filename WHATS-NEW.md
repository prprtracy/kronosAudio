# Maintaining What's New

Edit `src/content/en/whats-new.json`. Give each article a unique, stable slug and ID. Place approved photos in `public/media/whats-new/<slug>/` and set `image` to the corresponding path beginning with `/media/`. Supply descriptive `imageAlt`. Omit image fields for text-only stories.

A regular news entry looks like this:

```json
{
  "id": "studio-notes", "slug": "studio-notes", "title": "Studio notes",
  "summary": "A look inside the listening room.", "category": "News",
  "publicationDate": "2027-01-05", "date": "January 5, 2027"
}
```

For a scheduled event:

```json
{
  "id": "listening-day", "slug": "listening-day", "title": "Listening day",
  "summary": "Join us for a listening session.", "category": "Listening Event",
  "publicationDate": "2027-01-05", "date": "January 16, 2027",
  "eventStartDate": "2027-01-16", "eventEndDate": "2027-01-16",
  "eventTimezone": "Europe/Zurich"
}
```

The archive lists stories by publication date, newest first. Drafts (`"status": "draft"`) and future publications are hidden. Publication days start at midnight UTC. The legacy BAV announcement has no confirmed publication date and sorts after dated stories.

On each homepage request, an ongoing event takes priority, followed by the nearest upcoming event and then the latest published story. Single-day events display HAPPENING TODAY. Multi-day events display HAPPENING NOW through the end of the last local day. Omit event dates until confirmed. Expired events stay in the archive.

Run the selection tests with `node --test tests/whats-new.test.mjs` on Node 24.
