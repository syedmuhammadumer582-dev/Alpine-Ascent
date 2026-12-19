// Site search: floating button -> panel. Works offline (uses js/search-index.js).
(function () {
    var data = window.ALPINE_INDEX || [];
    var btn = document.createElement("button");
    btn.className = "sx-btn"; btn.type = "button"; btn.setAttribute("aria-label", "Search");
    btn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i>';
    var box = document.createElement("div");
    box.className = "sx-box"; box.hidden = true;
    box.innerHTML = '<div class="sx-head"><input id="sxInput" type="search" placeholder="Search peaks, safety, clubs..." autocomplete="off">' +
        '<button type="button" id="sxClose" aria-label="Close"><i class="fa-solid fa-xmark"></i></button></div><div class="sx-res" id="sxRes"></div>';
    document.body.appendChild(btn); document.body.appendChild(box);
    var input = box.querySelector("#sxInput"), res = box.querySelector("#sxRes");

    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
    function open() { box.hidden = false; input.focus(); render(); }
    function close() { box.hidden = true; }
    function render() {
        var q = input.value.trim().toLowerCase();
        if (!q) { res.innerHTML = '<div class="sx-empty">Type to search the whole site.</div>'; return; }
        var terms = q.split(/\s+/), list = [];
        data.forEach(function (d) {
            var t = d.t.toLowerCase(), all = t + " " + d.x.toLowerCase() + " " + d.p.toLowerCase(), score = 0;
            for (var i = 0; i < terms.length; i++) {
                if (all.indexOf(terms[i]) < 0) return;
                score += t.indexOf(terms[i]) >= 0 ? 3 : 1;
            }
            list.push({ d: d, s: score });
        });
        list.sort(function (a, b) { return b.s - a.s; });
        list = list.slice(0, 12);
        res.innerHTML = list.length ? list.map(function (r) {
            return '<a class="sx-item" href="' + esc(r.d.u) + '"><b>' + esc(r.d.t) + '</b><small>' + esc(r.d.p) + '</small>' +
                (r.d.x ? '<span>' + esc(r.d.x.slice(0, 110)) + '...</span>' : '') + '</a>';
        }).join("") : '<div class="sx-empty">No result found.</div>';
    }
    btn.addEventListener("click", open);
    box.querySelector("#sxClose").addEventListener("click", close);
    input.addEventListener("input", render);
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") close();
        if (e.key === "/" && box.hidden && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
    });
})();
