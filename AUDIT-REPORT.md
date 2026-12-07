# OSB About Section: Refactor and Audit Report

## Round 2 updates
- **Text width:** no max-width on text that spans a full row. Section headers, intro/lead paragraphs, prose, hero subtitles, value descriptions and CTA-band copy now fill their row. The `--measure` tokens are removed.
- **Program links** (the six official URLs) used on Rankings (cards and table) and on About (Executive MBA tile):

  | Program | URL |
  |---|---|
  | MSc in Business Analytics | https://www.aub.edu.lb/osb/MSBA/Pages/default.aspx |
  | Master's in HR Management | https://www.aub.edu.lb/osb/MHRM/Pages/default.aspx |
  | Master's in Finance | https://www.aub.edu.lb/osb/MFIN/Pages/default.aspx |
  | Online MBA | https://www.aub.edu.lb/osb/OMBA/Pages/default.aspx |
  | MBA | https://www.aub.edu.lb/osb/Masters/MBA/index.html |
  | Executive MBA | https://www.aub.edu.lb/osb/Pages/embaprograms.aspx |

- **Rankings "All" tab:** now a compact summary table. Each row shows the program with a program-page link, its best listed position, region and ranking, and a "+N more rankings" button that opens that program's tab. Below 860px each row becomes a small card.
- **AACSB file name:** back to **`AACSB.html`**, your original name, with every link pointing to exactly that. See section 4, row 1 for why lowercase caused trouble.
- **EQUIS "In Their Words":** the President (Dr. Fadlo Khuri, with "Read the full message ↗") is full width, and the Provost, both Deans and the Director sit in a 2 × 2 grid, so no card stands alone. Quotes are the text you supplied. New portrait expected: `images/AUB-OSB-Fadlo-Khuri.jpg`.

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
| **AACSB** | Whole page | `css/aacsb.css` vs file `AACSB.css`: **page loads unstyled on any Linux host** | Styles moved to `main.css`; page keeps the name `AACSB.html` and every link matches it exactly |
| Global Recognitions | Menu → "Equis" | `Equis.html` (file is `equis.html`): **404 on Linux hosts** | `equis.html` |
| Rankings | 12 × "Explore the … program" | `/programs/mba` etc.: **these pages don't exist (404)** | The six official program URLs (see Round 2) |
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
3. **About → "Lifelong Learning Institute"** points to one LLI program (Aviation Certificate), not an LLI home page. This was already marked "once it's ready" in your comments.
4. **About → "OSB Online Programs"** was marked "once it is ready" in your comments.
5. **Strategic Plan → "Read the Plan"** points to Issuu ("lii - change link" in your comments).

These spots are marked with `<!-- CONFIRM: … -->` comments in the HTML.

---

## 3. Sections with odd or incoherent design: decisions taken
| # | Point | Decision |
|---|---|---|
| 1 | Three timeline designs | **Kept, by role.** Horizontal dots for short milestone lists (AACSB, Global Recognitions); the vertical photo timeline for History's long narrative; numbered steps for the Work application process, which is a process, not a timeline. The History years now use the same type size as the dot timelines. |
| 2 | Two campuses looked different on AACSB and EQUIS | **Unified.** Both pages now use the same photo card: campus photo, location tag, title, one line of text, and the AUB Mediterraneo link on the Paphos card. |
| 3 | BSIS alone in its own section | **Merged** into "Institutional Accreditation and Impact" as the third card after AACSB and EQUIS. |
| 4 | Two bands back to back on Global Recognitions | **Fixed.** "Where OSB Stands" is now a normal section placed after Program Accreditations, with a burgundy facts box (regional #1 positions). The page ends with a single closing band. |
| 5 | Three different closing bands | **Kept.** A closing CTA that fits the page's topic is good practice, and all three share the same layout (title, one line, actions). |
| 6 | Rankings colours outside the brand | **Kept** (matches the external ranking logos), as agreed. |
| 7 | Rankings "All" tab too long | **Replaced** by the summary table (see Round 2). |
| 8 | About hero differs | **Kept** (intentional landing hero), as agreed. |
| 9 | Duplicated content (Mission/Values, Dean bio) | **Kept** as agreed. Mission/Values come from one shared block in the code, so they can't drift apart. Worth revisiting if a page feels long. |
| 10 | Strategic Plan hero button | **Redesigned.** The plan now appears as a document card in the hero's glass panel ("Strategic Plan · 2024–2029 · Read the Plan ↗"), the same right-hand panel AACSB/EQUIS use for their logos. The hero now uses the same layout as the accreditation heroes, and the closing button at the end of the page stays. |
| 11 | Work "Why work with us" joined grid | **Made coherent.** It now uses the same 4-column accent cards as the "Why it matters" sections. The one-off `.features` CSS is removed. |
| 12 | EQUIS voices unbalanced | **Fixed:** President full width, then a 2 × 2 grid. |
| 13 | "Nov 2024" among bare years | **Fixed:** the year reads 2024, and "(November)" moved into the description. |
| 14 | L.E.A.D.E.R.S letters too big on desktop | **Reduced** (max 8rem instead of 10rem), and they still fit at 320px. |
| 15 | Highlights strips differ slightly | **Kept.** It's the same component; only the content differs (a figure or a logo). |

---

## 4. Deployment checklist (things that can go wrong)

| # | Risk | Status |
|---|---|---|
| 1 | **Case-sensitive file names.** Linux hosts (GitHub Pages, Netlify, Apache, Nginx) treat `AACSB.css` ≠ `aacsb.css` and `Equis.html` ≠ `equis.html`. Windows and macOS do **not**, which caused the lowercase `aacsb.html` problem: extracting or copying `aacsb.html` over an existing `AACSB.html`, or committing the rename with Git, keeps the old uppercase name on disk/in the repo, while every link pointed to lowercase. The result was a 404 once deployed. | **Fixed.** The page is `AACSB.html` again (the name you already have) and every link matches it exactly. If you ever rename by case only, use `git mv AACSB.html tmp.html && git mv tmp.html aacsb.html`. |
| 2 | **The zip had no images.** `images/` and its subfolders were empty, so 60+ image references are currently missing, including the favicon, logo, banners, portraits, partner logos and `images/profile.png` (the directory fallback photo). | Upload the full `images/` folder with **exactly** these names; the list is in section 5. |
| 3 | **File name with a space:** `AUB-OSB-Dean-YUSUF SIDANI.png`. | Now referenced as `YUSUF%20SIDANI.png`, which works. Renaming the file to `AUB-OSB-Dean-Yusuf-Sidani.png` is safer. |
| 4 | **File name with `+`:** `AUB+OSB-Merged-Logo-white.png`. IIS/SharePoint servers block `+` in URLs by default ("double escaping"). | Rename it, e.g. `AUB-OSB-Merged-Logo-white.png`, if you deploy to IIS or SharePoint. |
| 5 | **The footer comes from a personal GitHub Pages site** (`liiwaa-osb.github.io/…/footer-load-V.js`). If that repo is renamed, made private, or GitHub is unreachable, every page loses its footer. It also runs third-party script with full page access. | Host the footer on an AUB domain, or copy it into the project. |
| 6 | **No renamed URLs.** All page names are as they were. | Nothing to redirect. |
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
images/AUB-OSB-Fadlo-Khuri.jpg        images/AUB-OSB-Zaher-Dawy.jpg         images/AUB-OSB-Yusuf-Sidani.jpg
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
https://www.aub.edu.lb/President/Documents/Messages/2026/EQUIS-2026.pdf
https://www.aub.edu.lb/communications/media/Documents/June-26/EQUIS-EN.pdf
https://www.aub.edu.lb/employment/
https://www.aub.edu.lb/osb/CMS/Pages/default.aspx
https://www.aub.edu.lb/osb/MFIN/Pages/default.aspx
https://www.aub.edu.lb/osb/MHRM/Pages/default.aspx
https://www.aub.edu.lb/osb/MSBA/Pages/default.aspx
https://www.aub.edu.lb/osb/Masters/MBA/index.html
https://www.aub.edu.lb/osb/OMBA/Pages/default.aspx
https://www.aub.edu.lb/osb/Pages/CorporateEngagement.aspx
https://www.aub.edu.lb/osb/Pages/SpecializedMasters.aspx
https://www.aub.edu.lb/osb/Pages/default.aspx
https://www.aub.edu.lb/osb/Pages/embaprograms.aspx
https://www.aub.edu.lb/osb/Pages/sdgdashboard.aspx
https://www.aub.edu.lb/osb/about/Documents/BIDS%20Final%20extended.pdf
https://www.aub.edu.lb/osb/about/Documents/FAME%20FInal%20extended.pdf
https://www.aub.edu.lb/osb/about/Documents/Job%20description%20-%20Reseach%20Assistant.pdf
https://www.aub.edu.lb/osb/about/Documents/MME%20Final%20extended.pdf
https://www.aub.edu.lb/osb/about/Documents/OSB-General-Web.pdf
https://www.aub.edu.lb/osb/about/Pages/OSB-PartMem.aspx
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
history.html  olayan-legacy.html  global-recognitions.html  AACSB.html  equis.html
rankings.html  strategic-plan.html  work-at-osb.html
css/  main.css (shared) + about-osb, strategic-plan, history, people, work-at-osb,
      rankings, global-recognitions, equis (page-only)
js/   main.js (every page) · people-data.js + people-render.js (Faculty, Administration)
images/  (add your image files, see section 5)
```
