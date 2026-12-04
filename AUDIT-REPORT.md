# OSB About Section: Refactor and Audit Report

## 1. What changed

### CSS: from 15 files / 6,381 lines to 9 files / 3,960 lines
| Before | After |
|---|---|
| `main.css` + `menu.css` (nav and mobile overlay duplicated in both, with conflicting values) | **`main.css`** holds everything shared: tokens, base type, layout, cards, nav, hero, bands |
| `AACSB.css`, `equis.css`, `global-recognitions.css`, `rankings.css`: hero logo panel, glance box, impact cards, timeline, audience cards, highlights strip, "other accreditation" card and next-links copied 2 to 4 times under `ac-`, `eq-`, `gr-` prefixes | One generic component each in `main.css`. `AACSB.css` is **deleted** (nothing page-specific was left) |
| `leaders-values.css` (loaded by 2 pages), `governance.css`, `meet-the-dean.css`, `olayan-legacy.css` | Merged into `main.css` as generic components (`.values`, `.media-split`, `.profile-layout`, `.quote`, `.callout`, `.signature`), then deleted |
| Page files | Contain **only** what is unique to that page: `about-osb`, `strategic-plan`, `history`, `people`, `work-at-osb`, `rankings`, `global-recognitions` (memberships), `equis` (criteria list, voices) |

No class in any CSS file is now unused. The one leftover rule (`rk-feature__indicator`) was removed.

### One type and spacing system
- **Removed `p { font-size: 1rem !important }`.** It silently overrode every lead paragraph, intro and subtitle size on the site.
- One type scale: `--fs-xs` (labels), `--fs-sm`, `--fs-md`, `--fs-base` (body), `--fs-lead` (intros/subtitles), `--fs-h4` (compact titles), `--fs-h3` (card titles), `--fs-subtitle`, `--fs-num` (big numbers), `--fs-h2`, `--fs-display` (h1). The old scale had 15 near-identical sizes (0.7 / 0.75 / 0.8 / 0.85 / 0.9 / 0.95…).
- h1 to h4 get their size, weight, colour and line-height from base styles, so components no longer restate them.
- Body line-height is 1.6 everywhere. Before, some paragraphs were 1.2 and others 1.6.
- Every section uses one vertical rhythm (`--section-space`, 4.5rem desktop / 3.5rem phone). The per-section overrides (5.5rem, 4rem, 2.5rem…) are gone.
- Uppercase labels had 6 different letter-spacings and 3 sizes. They are now `.eyebrow` (section kicker), `.label` (card/meta label) and `.tag` (outlined tag).

### Generic class names (old → new)
| Old (page-prefixed) | New (shared) |
|---|---|
| `ac-impact-card`, `eq-impact-card`, `gr-recognition-card`, `gr-label-card`, `ac-scope-card`, `explore-card`, `gov-access-card`, `sp-theme-card` | `.card` + `.card--hover` / `.card--link`, with `.card__title`, `.card__text`, `.card__links`, `.card__more`, `.card__num`, `.card__logo` |
| `ac-area`, `eq-audience-card`, `gr-audience-card`, `gr-reading__card` | `.card.card--accent` |
| `ac-held-card`, `eq-process-card` | `.card.card--glass` inside `.band-brand` |
| `ac-held`, `eq-held`, `gr-commitment` | `.band-brand.theme-dark` |
| `*-impact__grid`, `*-audience__grid`, `vm-grid`, `explore-grid`, `content-grid`… | `.grid.grid--2 / --3 / --4` (responsive built in) |
| `ac-explained__layout`, `ac-other__layout`, `who-layout`, `layout-split` | `.split` + `--wide-left` / `--feature` / `--aside` |
| `ac-glance`, `eq-glance` | `.glance` |
| `ac-timeline`, `gr-timeline` | `.milestones` |
| `ac-equis`, `eq-aacsb`, `gr-acc-row`, `gr-label-card--wide` (BSIS) | `.logo-card` (+ `.logo-card--row`), `.facts` |
| `ac-next`, `eq-next` | `.next-links` / `.next-link` |
| `gr-highlights` (copied in two CSS files) | `.highlights` |
| `inner-hero__logo-panel`, `abt-hero__aside-panel` | `.hero-logos` |
| `dean-spotlight` (governance + history) | `.media-split` |
| `vm-card`, `eq-scope-card` | `.image-card` (+ `--statement`, `--brand`) |
| `sp-leaders` (used on About too) | `.values` |
| `ac-standard` + inline script | `.accordion` + `[data-accordion-group]` handled in `main.js` |
| `filter-btn`, `gr-tabs__tab` (same pill design twice) | `.pill` |
| `logo-ph` | `.logo-img` |

### HTML
- **Header, mobile menu, sticky buttons and footer are now identical on every page.** Before, three versions existed: Global Recognitions linked AACSB/EQUIS in its menu and the other pages didn't.
- AACSB and EQUIS are now in the *Accreditations & Rankings* submenu on all pages, desktop and mobile.
- The nav had **duplicate IDs** on every page (`history-link`, `olayan-link`, and the mobile submenu IDs). The mobile "Accreditations" arrow toggled the *History* submenu. Both are fixed.
- **Breadcrumbs follow one pattern:** `About OSB / [parent] / Current page`, using `/` and linked parents. Before, some had plain-text "About", some used `›`, and Olayan read "Our Histroy".
- **Added the missing titles and subtitles:**
  - Every inner hero now has a subtitle (none had one).
  - Every section now has an eyebrow and h2, and most have a one-line subtitle. Sections that were missing them: Mission & Vision, Values, Imperatives, SDGs, Themes, Why work here, Directories, Rankings, and several AACSB/EQUIS/GR sections.
- `<title>` of `administration.html` said "Leadership & Governance". It is now "Administration".
- **Heading order fixed:** profile-card labels, dean greeting and directory groups no longer skip heading levels.
- Text tidy-ups: "contact Us" became "Contact Us", the EQUIS "Voices" section is now "In Their Words", and "Study, Partner, Hire —" has lost its dash.
- **Arrow convention:** `→` means a link on this site (same tab); `↗` means an external site (new tab). Every external link opens in a new tab with `rel="noopener noreferrer"`, and internal links no longer open new tabs.

### JavaScript
- `menu.js` was **not loaded by any page**, duplicated `main.js`, and logged debug output to the console. Deleted.
- `leaders-values.js` and the inline AACSB accordion script are merged into `main.js`. Each page now loads one script, plus the directory scripts on the two people pages.
- `people-render.js`:
  - **Admin cards were `<a>` links with a `mailto:` `<a>` inside.** Nested links are invalid HTML and clicking the email also opened the profile. Fixed.
  - **Faculty "All" view printed each track's heading twice** (once above Full-Time, again above Part-Time). Fixed.
  - Filtering by a single track showed **no heading at all**. Fixed.
  - The pills now expose state to screen readers (`aria-pressed`), and data is HTML-escaped.
- **Scroll reveal no longer hides content if JavaScript fails:** a 1-line script in `<head>` adds `.js` to `<html>`, and only then is `.reveal` hidden.

---

## 2. Buttons and links: what was broken or empty

| Page | Button / link | Was | Now |
|---|---|---|---|
| **AACSB** | Whole page | `css/aacsb.css` vs file `AACSB.css`: **page loads unstyled on any Linux host** | File renamed `aacsb.html`, styles in `main.css` |
| Global Recognitions | Menu → "Equis" | `Equis.html` (file is `equis.html`): **404 on Linux hosts** | `equis.html` |
| Rankings | 12 × "Explore the … program" | `/programs/mba` etc.: **these pages don't exist (404)** | Real AUB program pages (see "Please confirm") |
| Rankings | "Explore the … program" links | No CSS (unstyled link on burgundy) | Styled as `.rk-feature__cta` |
| About | "Explore Our Values" | `href="#"` | `#values` (scrolls to the section on the same page) |
| Every page | Sticky "Contact Us" | `href="#"` | `mailto:osb@aub.edu.lb` (see "Please confirm") |
| Dean's Welcome | "Office of the Dean" | `href="#"` | `mailto:osbdean@aub.edu.lb` (see "Please confirm") |
| Every page | Sticky "Download Brochure" | `download` attribute (ignored for another domain) | Opens the PDF in a new tab |
| About | "Leadership & Governance", "Careers" cards | Internal pages opened in a new tab | Same tab |
| AACSB | "Explore EQUIS at OSB" | Internal page opened in a new tab | Same tab |
| ~30 external links | (various) | `target="_blank"` without `rel="noopener"` | Fixed everywhere |

**Internal links:** all verified. No broken links, no case mismatches, no `#` placeholders and no duplicate IDs remain.

**External links: please click through these once.** My environment cannot reach outside websites, so they could not be checked live. The full list is in section 6. You can also run `npx linkinator . --recurse` from the project folder.

### Please confirm
1. **`osb@aub.edu.lb`** is used for the sticky Contact button. It came from the existing "Partner With Us" button.
2. **`osbdean@aub.edu.lb`** is used for "Office of the Dean". It came from the Work at OSB page.
3. **Rankings program links:** MSBA, MHRM and Master's in Finance all point to the generic *Specialized Masters* page. Supply dedicated pages if they exist.
4. **About → "Lifelong Learning Institute"** points to one LLI program (Aviation Certificate), not an LLI home page. This was already marked "once it's ready" in your comments.
5. **About → "OSB Online Programs"** was marked "once it is ready" in your comments.
6. **Strategic Plan → "Read the Plan"** points to Issuu ("lii - change link" in your comments).

These spots are marked with `<!-- CONFIRM: … -->` comments in the HTML.

---

## 3. Sections with odd or incoherent design, to discuss
These were **left as they are on purpose**; each is a design decision.

1. **Three different timeline designs.** History uses white cards on a photo with a centre spine. AACSB and Global Recognitions use horizontal dots. The Work page has numbered steps. Should History match the others, or is it the intended "story" variant?
2. **"One Accreditation. Two Campuses." looks different on sibling pages.** AACSB uses text cards with an outlined tag; EQUIS uses photo cards with a burgundy caption bar. Same content, two designs.
3. **"Excellence Labels / Measured Impact" (Global Recognitions) is a whole section with a single card (BSIS).** Consider merging it into "Program Accreditations", or into the institutional accreditation stack.
4. **Two CTA bands back to back** at the bottom of Global Recognitions: the grey "Where OSB Stands" band, then the burgundy "Study, Partner, Hire" band.
5. **Three different closing bands.** "Ready to Join OSB?" (About pages), "Study, Partner, Hire" (accreditation pages) and "The Standard Behind the Numbers" (Rankings). Intentional?
6. **Rankings colours outside the brand.** Indicator-ranking rows use yellow `#F7A70F` and beige `#F4F0E9`. They are the only off-palette colours on the site.
7. **Rankings "All" tab is very long.** It stacks all six programs; at 1440px it is about 3,500px of near-identical blocks. Consider defaulting to the first program, or a compact summary table for "All".
8. **The About hero is a different hero** (full-height photo, grain, glass logo panel) from every other page's inner hero. That's fine for a landing page, but the logo glass panel then reappears smaller on AACSB/EQUIS/Global Recognitions.
9. **Duplicated content.**
   - Mission & Vision and the L.E.A.D.E.R.S values appear in full on both About and Strategic Plan. They are now one shared block in the code, but visitors still see them twice.
   - The Dean's bio appears word for word on Governance and on Dean's Welcome.
10. **Strategic Plan has two identical "Read the Plan" buttons** (hero and end of page). It is also the only inner hero with a button.
11. **Work at OSB "Why work with us"** is a 4-cell joined grid that exists nowhere else on the site. The other pages would use cards.
12. **EQUIS "Voices"** has a full-width Provost card followed by three cards, so the grid is visually unbalanced at tablet width.
13. **AACSB timeline mixes formats:** "Nov 2024" sits among bare years.
14. **The giant outlined L.E.A.D.E.R.S letters** are very large on desktop (up to 10rem) and quite small on phones.
15. **Global Recognitions highlights** says "17 yrs" while the Rankings highlights strip uses a logo in the third column. The strips look slightly different between the two pages.

---

## 4. Deployment checklist (things that can go wrong)

| # | Risk | Status |
|---|---|---|
| 1 | **Case-sensitive file names.** Linux hosts (GitHub Pages, Netlify, Apache, Nginx) treat `AACSB.css` ≠ `aacsb.css` and `Equis.html` ≠ `equis.html`. | **Fixed.** All files are lowercase now. Keep it that way, and check image names too. |
| 2 | **The zip had no images.** `images/` and its subfolders were empty, so 60+ image references are currently missing, including the favicon, logo, banners, portraits, partner logos and `images/profile.png` (the directory fallback photo). | Upload the full `images/` folder with **exactly** these names; the list is in section 5. |
| 3 | **File name with a space:** `AUB-OSB-Dean-YUSUF SIDANI.png`. | Now referenced as `YUSUF%20SIDANI.png`, which works. Renaming the file to `AUB-OSB-Dean-Yusuf-Sidani.png` is safer. |
| 4 | **File name with `+`:** `AUB+OSB-Merged-Logo-white.png`. IIS/SharePoint servers block `+` in URLs by default ("double escaping"). | Rename it, e.g. `AUB-OSB-Merged-Logo-white.png`, if you deploy to IIS or SharePoint. |
| 5 | **The footer comes from a personal GitHub Pages site** (`liiwaa-osb.github.io/…/footer-load-V.js`). If that repo is renamed, made private, or GitHub is unreachable, every page loses its footer. It also runs third-party script with full page access. | Host the footer on an AUB domain, or copy it into the project. |
| 6 | **Renamed URL:** `AACSB.html` is now `aacsb.html`. | If anything outside this project already links to `AACSB.html`, add a redirect. |
| 7 | **Logo links to the OSB home page.** No `index.html` exists in this folder. | Fine for a sub-section. If this folder is the site root, add an `index.html` or redirect to `about-osb.html`. |
| 8 | Google Fonts (Roboto) load from Google. | Works. Some regions or privacy policies require self-hosting. |
| 9 | Pages use relative paths (`css/…`, `images/…`). | Works in any folder or sub-path. |
| 10 | Open Graph / social preview tags are absent. | Optional: add `og:title`, `og:description` and `og:image` before launch. |

---

## 5. Image files the pages expect (upload with these exact names)
```
images/logos/favicon.ico
images/logos/AUB+OSB-Merged-Logo-white.png
images/profile.png
images/AUB-OSB-Inner-View-banner.jpg
images/AUB-OSB-Independent-School-banner.png
images/AUB-OSB-Mission.jpg            images/AUB-OSB-Vision.jpg
images/AUB-OSB-Dean-YUSUF SIDANI.png  images/AUB-OSB-Sulaiman-Olayan.jpg
images/AUB-OSB-Beirut-Campus.jpg      images/AUB-OSB-Mediterraneo-Campus.jpg
images/AUB-OSB-Zaher-Dawy.jpg         images/AUB-OSB-Yusuf-Sidani.jpg
images/AUB-OSB-Alain-Daou.jpg         images/AUB-OSB-Abir-Sinno.jpg
images/AUB-OSB-Learning.png  images/AUB-OSB-Global.png  images/AUB-OSB-Research.png
images/AUB-OSB-Stakeholders.png  images/AUB-OSB-Culture.png
images/logos/external/logo-aacsb.png   logo-aacsb-white.png   logo-equis.png   logo-equis-white.png
images/logos/external/logo-bsis.png  logo-acca.png  logo-shrm.png  logo-efmd.png  logo-rrbm.png
images/logos/external/logo-gmac.png  logo-prme.png  logo-cfa.png  logo-gbsn.png  logo-bga.png  logo-mebas.png
images/logos/external/SDG_GenderEquality.png  SDG_DecentWork.png  SDG_Industry.png
images/logos/external/SDG_ResponsibleConsumption.png  SDG_PeaceJusticeInstitutions.png
images/logos/rankings/logo-qs.png  logo-eduniversal.png  logo-palm-eduniversal.png
```

---

## 6. External links to click through once
```
https://aub.edu.lb/osb/UndergradProgram/Pages/default.aspx
https://aubmed.ac.cy/
https://dubaihub.aub.edu.lb/
https://forms.gle/5uvzFwJk8WGzUP3a8
https://issuu.com/aub-osb/docs/strategic_plan_24-29_
https://online.aub.edu.lb/Pages/index.html
https://www.aacsb.edu/about-us/advocacy/member-spotlight/influential-leaders/2019/karim-baalbaki
https://www.aacsb.edu/about-us/advocacy/member-spotlight/innovations-that-inspire/2020/american-university-of-beirut
https://www.aacsb.edu/about-us/advocacy/member-spotlight/innovations-that-inspire/2021/american-university-of-beirut
https://www.aacsb.edu/about-us/advocacy/member-spotlight/innovations-that-inspire/2024/american-university-of-beirut
https://www.aacsb.edu/educators/aacsb-global-standards
https://www.accaglobal.com/
https://www.aub.edu.lb/communications/media/Documents/June-26/EQUIS-EN.pdf
https://www.aub.edu.lb/employment/
https://www.aub.edu.lb/osb/CMS/Pages/default.aspx
https://www.aub.edu.lb/osb/Masters/MBA/index.html
https://www.aub.edu.lb/osb/OMBA/Pages/default.aspx
https://www.aub.edu.lb/osb/Pages/CorporateEngagement.aspx
https://www.aub.edu.lb/osb/Pages/SpecializedMasters.aspx
https://www.aub.edu.lb/osb/Pages/default.aspx
https://www.aub.edu.lb/osb/Pages/sdgdashboard.aspx
https://www.aub.edu.lb/osb/about/Documents/BIDS%20Final%20extended.pdf
https://www.aub.edu.lb/osb/about/Documents/FAME%20FInal%20extended.pdf
https://www.aub.edu.lb/osb/about/Documents/Job%20description%20-%20Reseach%20Assistant.pdf
https://www.aub.edu.lb/osb/about/Documents/MME%20Final%20extended.pdf
https://www.aub.edu.lb/osb/about/Documents/OSB-General-Web.pdf
https://www.aub.edu.lb/osb/about/Pages/OSB-PartMem.aspx
https://www.aub.edu.lb/osb/executive_mba/index.html
https://www.aub.edu.lb/osb/executiveeducation/Site/index.html
https://www.aub.edu.lb/osb/facultyresearch/Pages/default.aspx
https://www.aub.edu.lb/osb/impact/Pages/default.aspx
https://www.aub.edu.lb/osb/lifelong_learning_institute/programs/Aviation-Certificate.html
https://www.aub.edu.lb/osb/news/Pages/OSB-Receives-BSIS-Label.aspx
https://www.aub.edu.lb/osb/phd/index.html
https://www.aub.edu.lb/osb/research/Darwazah/Pages/default.aspx
https://www.efmdglobal.org/accreditations/business-schools/equis/
https://www.shrm.org/
```

---

## 7. How it was checked
- Every internal `href` and `src` resolves to a real file (case-sensitive), and no IDs are duplicated.
- No class in any CSS file is unused.
- All 13 pages render at 320, 390, 768, 1024 and 1440px without horizontal scrolling.
- No JavaScript errors on any page.
- Tested and working:
  - Values tabs and previous/next
  - AACSB accordion (one open at a time)
  - Rankings tabs
  - Faculty/Admin filters (no duplicate headings, no nested links)
  - Mobile menu and submenus
  - Active-page highlighting in the nav

## 8. Project structure
```
about-osb.html  governance.html  meet-the-dean.html  faculty.html  administration.html
history.html  olayan-legacy.html  global-recognitions.html  aacsb.html  equis.html
rankings.html  strategic-plan.html  work-at-osb.html
css/  main.css (shared) + about-osb, strategic-plan, history, people, work-at-osb,
      rankings, global-recognitions, equis (page-only)
js/   main.js (every page) · people-data.js + people-render.js (Faculty, Administration)
images/  (add your image files, see section 5)
```
