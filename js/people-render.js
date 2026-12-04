/* ==========================================================
   People directories — renders js/people-data.js into
   #admin-container (administration.html) or
   #faculty-container (faculty.html). Styles: css/people.css

   Heading levels: the page's section title is the <h2>, so
   groups are <h3>, sub-groups <h4> and person names <h4>.
   ========================================================== */

const ADMIN_GROUP_ORDER = [
  "Academic Administration",
  "Administrators",
  "Executive Programs",
  "Graduate Programs",
  "Research Associates and Post-Doc",
  "Research Initiatives and Centers",
  "Undergraduate Program"
];

// Person always pinned first within their admin group (matched by email)
const FEATURED_ADMIN_EMAIL = "ys01@aub.edu.lb"; // Dean Yusuf Sidani

const FACULTY_DEPTS = [
  "Business Information & Decision Systems",
  "Finance, Accounting & Managerial Economics",
  "Management, Marketing & Entrepreneurship"
];

const DEFAULT_PROFILE_IMAGE = "images/profile.png";

/* ---------- Helpers ---------- */
const escapeHTML = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const adminGroupsOf = (p) => (!p.admin ? [] : Array.isArray(p.admin.group) ? p.admin.group : [p.admin.group]);

const imageOf = (p) => (p.image && p.image.trim() ? p.image : DEFAULT_PROFILE_IMAGE);

const hasProfile = (p) => !!(p.profileUrl && p.profileUrl.trim());

const featuredFirst = (members) =>
  [...members].sort((a, b) => (b.email === FEATURED_ADMIN_EMAIL) - (a.email === FEATURED_ADMIN_EMAIL));

/* ---------- Filter UI: pills on desktop, a native select on phones ---------- */
function buildFilterUI(options, onChange) {
  const wrapper = document.createElement("div");
  wrapper.className = "people-filter";

  const label = document.createElement("span");
  label.className = "people-filter__label";
  label.id = "people-filter-label";
  label.textContent = "Explore by:";

  const pills = document.createElement("div");
  pills.className = "people-filter__pills";
  pills.setAttribute("role", "group");
  pills.setAttribute("aria-labelledby", label.id);

  const select = document.createElement("select");
  select.className = "people-filter__select";
  select.setAttribute("aria-labelledby", label.id);

  const setActive = (value) => {
    pills.querySelectorAll(".pill").forEach((b) => {
      const on = b.dataset.value === value;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    select.value = value;
    onChange(value);
  };

  options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pill" + (index === 0 ? " is-active" : "");
    btn.textContent = opt.label;
    btn.dataset.value = opt.value;
    btn.setAttribute("aria-pressed", String(index === 0));
    btn.addEventListener("click", () => setActive(opt.value));
    pills.appendChild(btn);

    const option = document.createElement("option");
    option.value = opt.value;
    option.textContent = opt.label;
    select.appendChild(option);
  });

  select.addEventListener("change", (e) => setActive(e.target.value));

  wrapper.append(label, pills, select);
  return wrapper;
}

/* ---------- One person card ----------
   Admin and faculty cards share one markup. The name and photo link to
   the profile when there is one; the email stays a separate link (no
   links nested inside links). */
function personCard(p, title) {
  const card = document.createElement("article");
  const clickable = hasProfile(p);
  card.className = "person-card " + (clickable ? "person-card--clickable" : "person-card--static");

  const identity = `
    <img src="${escapeHTML(imageOf(p))}" alt="" loading="lazy"
      onerror="this.onerror=null;this.src='${DEFAULT_PROFILE_IMAGE}'">
    <h4>${escapeHTML(p.displayName)}</h4>`;

  card.innerHTML = `
    ${clickable
      ? `<a class="person-card__link" href="${escapeHTML(p.profileUrl)}" target="_blank" rel="noopener noreferrer"
           aria-label="${escapeHTML(p.displayName)}, profile (opens in a new tab)">${identity}</a>`
      : `<div class="person-card__link">${identity}</div>`}
    <p class="person-card__title">${escapeHTML(title)}</p>
    ${p.research ? `<p class="person-card__research">${escapeHTML(p.research)}</p>` : ""}
    ${p.email ? `<a class="person-card__email" href="mailto:${escapeHTML(p.email)}">${escapeHTML(p.email)}</a>` : ""}`;
  return card;
}

function grid(members, titleOf) {
  const el = document.createElement("div");
  el.className = "people-grid";
  members.forEach((p) => el.appendChild(personCard(p, titleOf(p))));
  return el;
}

function group(title) {
  const el = document.createElement("div");
  el.className = "people-group";
  const h = document.createElement("h3");
  h.textContent = title;
  el.appendChild(h);
  return el;
}

/* ---------- Administration page ---------- */
function renderAdminPage(container) {
  const list = people.filter((p) => p.pages.includes("admin"));
  const groups = ADMIN_GROUP_ORDER.filter((g) => list.some((p) => adminGroupsOf(p).includes(g)));

  const content = document.createElement("div");
  content.setAttribute("aria-live", "polite");

  function draw(active) {
    content.innerHTML = "";
    groups.forEach((name) => {
      if (active !== "all" && active !== name) return;
      const members = featuredFirst(list.filter((p) => adminGroupsOf(p).includes(name)));
      const g = group(name);
      g.appendChild(grid(members, (p) => p.admin.title));
      content.appendChild(g);
    });
  }

  const options = [{ label: "All", value: "all" }, ...groups.map((g) => ({ label: g, value: g }))];
  container.replaceChildren(buildFilterUI(options, draw), content);
  draw("all");
}

/* ---------- Faculty page ---------- */
function renderFacultyPage(container) {
  const list = people.filter((p) => p.pages.includes("faculty"));

  const content = document.createElement("div");
  content.setAttribute("aria-live", "polite");

  function draw(active) {
    content.innerHTML = "";
    FACULTY_DEPTS.forEach((dept) => {
      if (active !== "all" && active !== dept) return;

      // One heading per track, then full-time / part-time sub-groups
      const g = group(dept);
      ["full-time", "part-time"].forEach((type) => {
        const members = list.filter((p) => p.faculty.department === dept && p.faculty.type === type);
        if (!members.length) return;

        const sub = document.createElement("div");
        sub.className = "people-subgroup";
        const h = document.createElement("h4");
        h.textContent = type === "full-time" ? "Full-Time" : "Part-Time";
        sub.append(h, grid(members, (p) => p.faculty.title));
        g.appendChild(sub);
      });
      if (g.children.length > 1) content.appendChild(g);
    });
  }

  const options = [{ label: "All Tracks", value: "all" }, ...FACULTY_DEPTS.map((d) => ({ label: d, value: d }))];
  container.replaceChildren(buildFilterUI(options, draw), content);
  draw("all");
}

/* ---------- Init (scripts load with `defer`: DOM and people-data.js are ready) ---------- */
(function initPeopleDirectory() {
  if (typeof people === "undefined") return;

  const adminContainer = document.getElementById("admin-container");
  if (adminContainer) renderAdminPage(adminContainer);

  const facultyContainer = document.getElementById("faculty-container");
  if (facultyContainer) renderFacultyPage(facultyContainer);
})();
