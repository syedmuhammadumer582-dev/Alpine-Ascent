// Single Page Application router: hash based, with fade in/out between sections.
(function () {
    var pages = {}, list = document.querySelectorAll(".spa-page"), current = null;
    list.forEach(function (p) { pages[p.getAttribute("data-page")] = p; });

    function setActive(name) {
        document.querySelectorAll(".nav-links a").forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + name);
        });
    }
    function show(name) {
        if (current === name) return;
        list.forEach(function (p) { p.classList.remove("is-active"); });
        pages[name].classList.add("is-active");
        document.title = pages[name].getAttribute("data-title");
        setActive(name);
        current = name;
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    function route() {
        var h = decodeURIComponent((location.hash || "").slice(1)), target = null, name = "home";
        if (h && pages[h]) name = h;
        else if (h) {
            var el = document.getElementById(h);
            var pg = el && el.closest ? el.closest(".spa-page") : null;
            if (pg) { name = pg.getAttribute("data-page"); target = el; }
        }
        show(name);
        // browsers may also jump to an element whose id equals the page name: always start pages at the top
        if (!target) setTimeout(function () { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, 40);
        if (target) setTimeout(function () { target.scrollIntoView({ behavior: "smooth", block: "start" }); }, 80);
    }
    window.addEventListener("hashchange", route);
    route();
})();
