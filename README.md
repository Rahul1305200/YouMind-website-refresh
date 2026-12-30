# YouMind website refresh

The pages of the refresh, in the site's own design: its widgets, colors, photos and icons. The words, figures and links are Keith's and final. Please copy them exactly.

| Task | Page | File | Address on the site |
| --- | --- | --- | --- |
| 212 | Start a hotel pilot | `hotel-pilot/index.html` | `/hotel-pilot/` |
| 210 (and 196) | Offerings | `offerings/index.html` | `/offerings/` |

## Start a hotel pilot: to apply on WordPress

1. Create the page at `/hotel-pilot/`. Take everything inside `<main class="csx-page">`, keep that class around it, and load `assets/youmind-pages.css` and then `assets/hotel-pilot.css`. `youmind-pages.css` is the same file as `case-studies.css` of the Case Studies pages: load it once.
2. Where the site has the widget, use it: Split Hero, Metrics Block, FAQ and CTA Band. A comment in the HTML names each one. The parts with `csx-` and `hp-` classes have no widget; paste them as HTML.
3. Upload the pictures and icons from `assets/images/` and change the paths.
4. Take the title, the description, the canonical address and the three schema blocks from the `<head>`, as they are.
5. **Two buttons open the sign-up form.** They point to the test address now. Change both when the form has its address on a YouMind domain.
6. "All hotel questions" goes to `/faqs/`. Change it to `/faqs/#hotels` when the Faqs page has its Hotels group (phase 2).
7. The Case Studies link in the menu works once task 194 is live.
8. Add the page to the sitemap.

## What differs from Keith's files

- The look is the site's own. The words, their order, the figures and the links are his.
- Two labels in capitals are shown in normal case.
- The first question is open, like the site's own FAQ. In the reference all are closed.
- The QR code on the room card is a real one. It opens `/hospitality/`, like the button "See what guests get". In the reference it is a drawing.
- The menu and the footer are the ones of task 194. The new menu and footer of the refresh are task 208.

## Offerings: to apply on WordPress

1. This replaces what is on `/offerings/` today, with the stray code "u003c" in the first card. Keep the address.
2. Take everything inside `<main class="csx-page">`, keep that class around it, and load `assets/youmind-pages.css` and then `assets/offerings.css`. The heading is the Split Hero widget and the band is the CTA Band widget. Paste the six cards as HTML.
3. Upload the pictures and icons from `assets/images/` and change the paths.
4. Take the title, the description, the canonical address and the two schema blocks from the `<head>`, as they are.
5. "See universities and research" goes to `/contact-us/` until `/university-research/` is live (phase 2).
6. When it is live, check that "u003c" is nowhere on the page, then close tasks 210 and 196.

**What differs from Keith's files:** the look, with a photo and an icon on each card. The whole card is the link, not only its last line. The words, their order and the addresses are his.
