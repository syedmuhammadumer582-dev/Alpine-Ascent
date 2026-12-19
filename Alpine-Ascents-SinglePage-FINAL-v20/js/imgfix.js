// ================= IMAGE FALLBACK =================
// If any online image fails to load (dead link, no internet, blocked),
// a local mountain picture is shown instead of a broken-image icon.
(function () {
    var FALLBACKS = [
        "images/fb-alps.jpg", "images/fb-everest.jpg", "images/fb-himalaya.jpg",
        "images/fb-k2.jpg", "images/fb-team.jpg"
    ];

    function pick(url, alt) {
        var a = (alt || "").toLowerCase();
        if (/hik|climb|trek|team|group|camp/.test(a)) return "images/fb-team.jpg";
        var h = 0;
        for (var i = 0; i < url.length; i++) h = (h * 31 + url.charCodeAt(i)) >>> 0;
        return FALLBACKS[h % FALLBACKS.length];
    }

    function fix(img) {
        if (!img || img.dataset.fbDone) return;
        // slow/unstable local servers sometimes drop a request: retry once before using the fallback
        if (!img.dataset.retried && img.src && img.src.indexOf("images/") > -1) {
            img.dataset.retried = "1";
            var u = img.src.split("?")[0];
            setTimeout(function () { img.src = u + "?r=" + Date.now(); }, 700);
            return;
        }
        img.dataset.fbDone = "1";
        var fb = pick(img.currentSrc || img.src || "", img.alt);
        img.removeAttribute("srcset");
        img.src = fb;
    }

    // images that fail later (also images created by JavaScript, e.g. modals)
    document.addEventListener("error", function (e) {
        if (e.target && e.target.tagName === "IMG") fix(e.target);
    }, true);

    // images that already failed before this script ran
    function scan() {
        document.querySelectorAll("img").forEach(function (img) {
            if (img.complete && img.naturalWidth === 0 && img.src) fix(img);
        });
    }
    document.addEventListener("DOMContentLoaded", scan);
    window.addEventListener("load", scan);
})();
