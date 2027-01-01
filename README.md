# YouMind website refresh

The pages of the refresh, in the site's own design: its widgets, colors, photos and icons. The words, figures and links are Keith's and final. Please copy them exactly.

| Task | Page | File | Address on the site |
| --- | --- | --- | --- |
| 212 | Start a hotel pilot | `hotel-pilot/index.html` | `/hotel-pilot/` |
| 210 (and 196) | Offerings | `offerings/index.html` | `/offerings/` |
| 208 | Menu, footer and the shared parts | `shared-parts/index.html` | not a page of the site |
| 209 (replaces 201) | Home | `home/index.html` | `/` |
| 211 | Hospitality | `hospitality/index.html` | `/hospitality/` |
| 213 (replaces 198) | Contact | `contact-us/index.html` | `/contact-us/` |
| 216 | Start a clinic pilot (phase 2) | `clinic-pilot/index.html` | `/clinic-pilot/` |
| 215 (replaces 202) | Healthcare (phase 2) | `healthcare/index.html` | `/healthcare/` |
| 222 | Data and safety (phase 2) | `data-and-safety/index.html` | `/data-and-safety/` |

**The previews are hidden from Google** with a `robots` line in the `<head>`. Do not copy that line to the site, except on `/hotel-pilot/`: that page stays hidden until Keith says so.

## Start a hotel pilot: to apply on WordPress

1. Create the page at `/hotel-pilot/`. Take everything inside `<main class="csx-page">`, keep that class around it, and load `assets/youmind-pages.css` and then `assets/hotel-pilot.css`. `youmind-pages.css` is the same file as `case-studies.css` of the Case Studies pages: load it once.
2. Where the site has the widget, use it: Split Hero, Metrics Block, FAQ and CTA Band. A comment in the HTML names each one. The parts with `csx-` and `hp-` classes have no widget; paste them as HTML.
3. Upload the pictures and icons from `assets/images/` and change the paths.
4. Take the title, the description, the canonical address and the three schema blocks from the `<head>`, as they are.
5. **The two buttons "Open the sign-up form" go to `/contact-us/`** until the form is live (Keith, 31 December). Then both get the address of the form.
6. "All hotel questions" goes to `/faqs/`. Change it to `/faqs/#hotels` when the Faqs page has its Hotels group (phase 2).
7. The Case Studies link in the menu works once task 194 is live.
8. Keep the page hidden from Google (`noindex`) and out of the sitemap until Keith says so.

## What differs from Keith's files

- The look is the site's own. The words, their order, the figures and the links are his.
- Two labels in capitals are shown in normal case.
- The first question is open, like the site's own FAQ. In the reference all are closed.
- The QR code on the room card is a real one. It opens `/hospitality/`, like the button "See what guests get". In the reference it is a drawing.
- The menu and the footer are the ones of task 208.

## Offerings: to apply on WordPress

1. This replaces what is on `/offerings/` today, with the stray code "u003c" in the first card. Keep the address.
2. Take everything inside `<main class="csx-page">`, keep that class around it, and load `assets/youmind-pages.css` and then `assets/offerings.css`. The heading is the Split Hero widget and the band is the CTA Band widget. Paste the six cards as HTML.
3. Upload the pictures and icons from `assets/images/` and change the paths.
4. Take the title, the description, the canonical address and the two schema blocks from the `<head>`, as they are.
5. "See universities and research" goes to `/contact-us/` until `/university-research/` is live (phase 2).
6. When it is live, check that "u003c" is nowhere on the page, then close tasks 210 and 196.

**What differs from Keith's files:** the look, with a photo and an icon on each card. The whole card is the link, not only its last line. The words, their order and the addresses are his.

## Contact: to apply on WordPress

1. This replaces what is on `/contact-us/` today. Keep the address.
2. The panel and the form are the site's own Contact Form widget. Take everything inside `<main class="csx-page">`, keep that class around it, and load `assets/youmind-pages.css` and then `assets/contact-us.css`. The widget's own styles are already on the site.
3. **Do not copy `assets/contact-us-preview.js`.** In this preview the form sends nothing: that file only shows the thank-you text.
4. Change Contact Form 7 form 149 (keep a copy of the old one). The template below makes the same markup as the page, so the styles fit:

```
<fieldset class="cu-about"><legend>I am asking about</legend>
[radio about use_label_element "Clinic" "Hotel or spa" "Team or organization" "Sport" "Defense or first responders" "University or research"]
</fieldset>
<div class="ym-lf-row ym-lf-row--2">
<label>First name [text* first-name autocomplete:given-name]</label>
<label>Last name [text* last-name autocomplete:family-name]</label>
<label>Work email [email* work-email autocomplete:email]</label>
<label>Organization [text* organization autocomplete:organization]</label>
</div>
<label>What would you like a pilot to show? (optional) [textarea pilot x3]</label>
<div class="cu-check">[turnstile]</div>
```

   After it, paste the blocks `cu-send` and `cu-sent` from the page as they are. If Contact Form 7 adds `<p>` or `<br>` tags, turn that off for this form.
5. Nothing is chosen at the start in "I am asking about". Check that the form does not send without a choice.
6. The thank-you text shows by itself: Contact Form 7 puts the class `sent` on the form after a real send. Take away any redirect to `/thank-you/`.
7. The mail: section 3 of the forms sheet P1-65 has the receiving address, the sender name and the reply address. The subject is `[about]: [first-name] [last-name], [organization]`. No automatic email goes to the visitor.
8. "Start a clinic pilot" goes to `/contact-us/` until `/clinic-pilot/` is live (phase 2). "Start a hotel pilot" needs task 212 live.
9. Take the title, the description, the canonical address and the two schema blocks from the `<head>`, as they are.
10. **The page must not move sideways.** The Contact Form widget is as wide as the window with its scroll bar. The first rule in `assets/contact-us.css` puts that right.
11. Test: send one message as "Clinic" and one as "Hotel or spa", and open `/contact-us/#next`. It opens on "How a pilot works". Then close tasks 213 and 198.

**Please answer in task 213:** which address receives the form today?

**What differs from Keith's files:** the look, with a photo in the panel and an icon on each choice and step. The words, their order and the fields are his.

## Home: to apply on WordPress

1. This replaces what is on the home page today. **Keep the old page as a draft:** "The missing layer", the comparison table, "Research Context" and four questions leave Home now and go to How it works, The Science and Faqs in phase 2.
2. Take everything inside `<main class="csx-page">`, keep that class around it, and load `assets/youmind-pages.css` and then `assets/home.css`. The hero is the Split Hero widget, the questions are the FAQ widget and the last band is the CTA Band widget. Paste the other sections as HTML.
3. Upload the pictures and icons from `assets/images/` and change the paths.
4. Take the title, the description, the canonical address and the three schema blocks from the `<head>`, as they are.
5. One H1 only. The old hero has its H1 text in the code twice: take the old hero away completely.
6. "See universities and research" and "Start a clinic pilot" go to `/contact-us/` until their own pages are live (phase 2).
7. Check on a 1366 x 768 laptop: the small line, the headline, the text and both buttons show without scrolling.
8. Then close tasks 209 and 201.

**What differs from Keith's files:** the look, with photos and icons. His labels in capitals are shown in normal case, the first question is open like the site's own FAQ, and whole cards are links. The words, their order, the figures and the addresses are his.

## Menu, footer and shared parts (task 208): apply this first

**Menu**
1. The order stays. In the Offerings list, change the six names, their lines and their order to the ones in our file. The icons stay.
2. **The Science** becomes a plain link to `/science/`. Its list goes away: the six science pages are all linked from that page. (Build sheet P1-04 and the reference HTML show it so.)
3. **Resources** is a button that only opens its list. It has no page of its own.
4. On a phone both lists show open under their headings, without the one-line descriptions.
5. From 980px down the "Menu" button shows. The header widget does this from 900px today; `assets/menu-footer.css` changes it.
6. The item of the section you are in gets the class `is-current` and `aria-current="page"`. Offerings also marks its six pages and `/hotel-pilot/`.

**Footer**
7. Add "Disclaimer" (`/disclaimer/`) under Privacy Policy, and the safety line under the links. Point "Testimonials" to `/testimonials/`. Every other link stays.
8. University Research and Data and safety come in when their pages are live (phase 2).
9. **Then take the same safety line out of the pages that have it above the footer today** (Offerings, Start a hotel pilot, the Case Studies pages), so that it shows once.

**Files for every page:** `assets/menu-footer.css` (after `site-wide.css`) and `assets/menu-lists.js` (after the header's own script). The script opens the lists with the keyboard and with a tap, and closes them with Escape.

**The parts:** `shared-parts/index.html` shows all 17 parts of the component sheet P1-60 in the site's design, with the name of the widget where the site has one. It is for the team: do not publish it. Keith's 20 icons are in `assets/icons/`.

**What differs from Keith's files:** the look of the parts. They use the site's own widgets, colors and icons; his 20 icons are on the page of parts, not on the pages.

## Hospitality: to apply on WordPress

1. This replaces what is on `/hospitality/` today. Keep the address, and **keep the old page as a draft:** its research sections go to Hospitality Science and twelve questions go to Faqs later.
2. **First make sure that a hotel's answers arrive.** The main button opens `/hotel-pilot/`, and the sign-up form behind that page must be ready, or its buttons must go to `/contact-us/`.
3. Take everything inside `<main class="csx-page">` and keep that class around it. Load, in this order: `assets/youmind-pages.css`, `hotel-pilot.css`, `offerings.css`, `home.css`, `hospitality.css`. The hero is the Split Hero widget, the questions are the FAQ widget and the last band is the CTA Band widget.
4. Upload the pictures and icons from `assets/images/` and change the paths.
5. Take the title, the description, the canonical address and the three schema blocks from the `<head>`, as they are.
6. "All hotel questions" goes to `/faqs/`. Change it to `/faqs/#hotels` when the Faqs page has its Hotels group (phase 2).
7. "Customized" is the sound from the room card, "personalized" is only the program from a voice check-in. Do not swap the two words.

**What differs from Keith's files:** the look, with photos and icons. The first question is open, and his labels in capitals are shown in normal case. The words, their order, the figures and the addresses are his.

## Start a clinic pilot: to apply on WordPress

1. Create the page at `/clinic-pilot/`, after Keith's OK. Take everything inside `<main class="csx-page">`, keep that class around it, and load, in this order: `assets/youmind-pages.css`, `hotel-pilot.css`, `contact-us.css`, `clinic-pilot.css`. The widgets are Split Hero, Metrics Block, FAQ and Contact Form.
2. Upload the pictures and icons from `assets/images/` and change the paths.
3. Take the title, the description, the canonical address and the four schema blocks from the `<head>`, as they are.
4. **The form** is a new form in Contact Form 7. Turn off its own `<p>` and `<br>` tags, use the markup of the page, and these fields:

```
[text* clinic autocomplete:organization]  [text* your-name autocomplete:name]
[select* role first_as_label "Choose" "Owner" "Medical director" "Clinic manager" "Practitioner" "Nurse or nursing sister" "Social worker" "Head office or franchise" "Other"]
[email* work-email autocomplete:email]  [text* country autocomplete:country-name]
[radio type use_label_element "IV" "Longevity" "Recovery" "Rehab and aftercare" "Oncology and infusion" "Wellness and aesthetic" "Other"]
[radio branches use_label_element "One" "2 to 5" "6 or more"]
[checkbox* lengths use_label_element "About 20 minutes" "About 40 minutes" "An hour or more"]
[radio patients use_label_element "Under 20" "20 to 50" "51 to 100" "More than 100"]
[text go-live]  [turnstile]
```

5. **"When would you like to go live?"** shows the next three months and then "Later". `assets/clinic-pilot.js` writes them from today's date, so load it on the live page too. Contact Form 7 refuses a month that is not in its own list, so keep `go-live` as a text field there and leave the list on the page as it is.
6. Nothing is chosen at the start. All fields are needed. `assets/clinic-pilot.js` also draws the two lists with icons over the real `<select>`, so the form itself does not change.
7. The mail goes to **keith@youmind.org only**, and the address must be a setting in one place. Subject: `Clinic pilot request: [clinic], [country]`. Every field with its label, reply to `[work-email]`. The CRM record is made as in TeamHub 139.
8. **Do not copy `assets/contact-us-preview.js`.** In this preview the form sends nothing.
9. "All clinic questions" goes to `/faqs/`. Change it to `/faqs/#clinics` when the Faqs page has its Clinics group.
10. When this page is live, point "Start a clinic pilot" on Home and on Contact to `/clinic-pilot/`, and add the page to the sitemap.

**Later:** when the clinic sign-up with the online letter is built (TeamHub 216, 31 December), the buttons open that form in place of the one on this page.

**What differs from Keith's files:** the look, with three photos and icons. The label in capitals is shown in normal case and the first question is open. The words, their order and the fields are his. His file has no schema; the four blocks are made as his build sheet asks, with the words of the page.

## Healthcare: to apply on WordPress

1. This replaces what is on `/healthcare/` today. Keep the address. **Keep a copy of the old page:** Keith says an old section may only go when the page it moves to is live (the six data and safety cards go to `/data-and-safety/`, task 222).
2. Take everything inside `<main class="csx-page">`, keep that class around it, and load `assets/youmind-pages.css`, then `hotel-pilot.css`, `offerings.css`, `home.css`, `hospitality.css` and `healthcare.css`, in this order.
3. Where the site has the widget, use it: Split Hero, FAQ and CTA Band. A comment in the HTML names each one. The other parts are pasted as HTML.
4. Upload the pictures and icons from `assets/images/` and change the paths.
5. Take the title, the description, the canonical address and the four schema blocks from the `<head>`, as they are. Do not copy the `robots` line: this page stays in Google.
6. Two addresses must be live first: `/clinic-pilot/` (task 216) and `/data-and-safety/` (task 222).
7. "All clinic questions" goes to `/faqs/#clinics`. It opens the top of the Faqs page until that page has its Clinics group (task 223).

**What differs from Keith's file:** the look, with photos and icons. The path "Home / Offerings / Healthcare" at the top is ours: today's page has one and his file does not. The two portraits at the top are the ones of today's page, in place of the two drawings of bars. Labels in capitals are shown in normal case, and the first question is open. The words, their order and the links are his.

## Data and safety: to apply on WordPress

1. Create the page at `/data-and-safety/`. Put it live before or together with Healthcare, which links to it.
2. Take everything inside `<main class="csx-page">`, keep that class around it, and load `assets/youmind-pages.css`, then `hotel-pilot.css`, `offerings.css` and `data-and-safety.css`, in this order. The heading is the Split Hero widget and the band is the CTA Band widget. The rest is pasted as HTML.
3. Upload the pictures and icons from `assets/images/` and change the paths.
4. Take the title, the description, the canonical address and the two schema blocks from the `<head>`, as they are. Do not copy the `robots` line: this page is open to Google. Add it to the sitemap.
5. **Footer, on every page:** when the page is live, add "Data and safety" above "Privacy Policy". The preview of this page shows it.

**What differs from Keith's file:** the look, with icons and one photo. "Home /" at the top is ours; his label "Data and safety" follows it. The words, their order and the links are his.
