/* L.E.A.D.E.R.S interactive values: tabs + previous/next.
   Load with <script defer src="js/leaders-values.js">. */
(function () {
    var root = document.querySelector("[data-leaders]");
    if (!root) return;

    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    // Bind each tab to its panel via aria-controls (robust to DOM reordering).
    var panels = tabs.map(function (tab) {
        var id = tab.getAttribute("aria-controls");
        return id ? root.querySelector("#" + id) : null;
    });

    var current = 0;

    function select(index, focusTab) {
        current = (index + tabs.length) % tabs.length;
        tabs.forEach(function (tab, i) {
            var active = i === current;
            tab.setAttribute("aria-selected", active ? "true" : "false");
            tab.tabIndex = active ? 0 : -1;
            if (panels[i]) panels[i].hidden = !active;
        });
        if (focusTab) {
            tabs[current].focus();
            tabs[current].scrollIntoView({ block: "nearest", inline: "nearest" });
        }
    }

    tabs.forEach(function (tab, i) {
        tab.addEventListener("click", function () { select(i); });
        tab.addEventListener("keydown", function (e) {
            var next = null;
            if (e.key === "ArrowRight") next = i + 1;
            else if (e.key === "ArrowLeft") next = i - 1;
            else if (e.key === "Home") next = 0;
            else if (e.key === "End") next = tabs.length - 1;
            if (next !== null) {
                e.preventDefault();
                select(next, true);
            }
        });
    });

    var prev = root.querySelector("[data-leaders-prev]");
    var next = root.querySelector("[data-leaders-next]");
    if (prev) prev.addEventListener("click", function () { select(current - 1); });
    if (next) next.addEventListener("click", function () { select(current + 1); });

    root.classList.add("is-ready");
    select(0);
})();