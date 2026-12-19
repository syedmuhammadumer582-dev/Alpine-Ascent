// =====================================================================
//  ALPINE ASCENTS - AI CHAT BOX (Google Gemini)
//
//  >>> PASTE YOUR GOOGLE AI STUDIO API KEY ON THE LINE BELOW <<<
// =====================================================================
const GEMINI_API_KEY = "AQ.Ab8RN6INEgrjk_AzBA9-XE_0TeZG0slz1tEJwiaIk1Zy2OoZow";

// Main model: a Flash-Lite model, because Google's FREE plan gives it a much bigger daily limit.
// (If Google retires a model name, the chat finds a working Flash model by itself.)
const GEMINI_MODEL = "gemini-3.5-flash-lite";

// If the main model is slow/busy/out of quota, the chat automatically tries this one.
const BACKUP_MODEL = "gemini-3.8-flash";

// How long to wait for the FIRST piece of a reply (milliseconds).
// Google's free servers can be busy, so the main model gets a generous 35 seconds.
const MAIN_WAIT_MS = 35000;
const BACKUP_WAIT_MS = 20000;
const SEARCH_WAIT_MS = 40000;

// Only used if you keep the key on Netlify instead (see netlify/functions/chat.js)
const PROXY_URL = "/.netlify/functions/chat";

const BASE_PROMPT =
    "You are the friendly AI assistant on the Alpine Ascents website, a mountaineering and climbing portal. " +
    "You can answer ANY question the visitor asks: general knowledge, current time and date, news, weather, studies, " +
    "daily life, coding, maths, anything. Never refuse a normal question. " +
    "You are especially good at mountaineering: history, climbing styles, techniques, sheltering, hazards, safety, " +
    "famous peaks, records, clubs and the pages of this website. " +
    "LANGUAGE RULE: always reply in the same language AND the same script the user wrote in. " +
    "If the user writes Roman Urdu / Roman Hindi (Urdu written in English letters), reply in Roman Urdu. " +
    "If they write English, reply in English. If they write in Urdu script, reply in Urdu script. " +
    "Never insert words from any other language or script (for example Chinese or Japanese characters) unless the user wrote them. " +
    "Write ONLY in that language and script; never insert words in any other script (for example Chinese, Japanese or Arabic letters inside a Roman Urdu or English answer). " +
    "FORMAT RULE: write plain, friendly text. Do not use markdown symbols like #, ** or backticks. " +
    "For lists, put each item on its own line starting with a dash. " +
    "TIME RULE: you are given the visitor's real current date and time below. Use it to answer time/date questions. " +
    "For another city or country, convert from the UTC time given below (for example Karachi is UTC+5). " +
    "Keep answers clear and reasonably short. For risky mountain activities, remind them to train and climb with qualified guides.";


// Built-in facts about mountains, so the assistant answers them accurately.
const MOUNTAIN_FACTS =
    "MOUNTAIN FACTS (use these when relevant; for anything else use your own knowledge): " +
    "Mount Everest: 8,848.86 m, highest on Earth, Himalayas on the Nepal-China border. First ascent 29 May 1953 by Edmund Hillary and Tenzing Norgay (British expedition led by John Hunt). First ascent without bottled oxygen 1978 by Reinhold Messner and Peter Habeler. " +
    "K2: 8,611 m, second highest, Karakoram on the Pakistan-China border, called the Savage Mountain. First ascent 31 July 1954 by Lino Lacedelli and Achille Compagnoni (Italian expedition led by Ardito Desio). Steep, technical and much harder than Everest; it has never been climbed in winter without a very strong team. " +
    "Kangchenjunga: 8,586 m, third highest, Nepal-India border, first ascent 1955 by Joe Brown and George Band. " +
    "Lhotse: 8,516 m, fourth highest, Nepal-China border, connected to Everest by the South Col, first ascent 1956 by Ernst Reiss and Fritz Luchsinger. " +
    "Makalu: 8,485 m, fifth highest, Nepal-China border, first ascent 1955 by Jean Couzy and Lionel Terray. " +
    "Cho Oyu: 8,188 m, first ascent 1954 by Herbert Tichy, Sepp Joechler and Pasang Dawa Lama; often seen as the easiest eight-thousander. " +
    "Dhaulagiri: 8,167 m, Nepal, first ascent 1960. Manaslu: 8,163 m, Nepal, first ascent 1956 by Toshio Imanishi and Gyalzen Norbu. " +
    "Nanga Parbat: 8,126 m, ninth highest, Pakistan (Gilgit-Baltistan), nicknamed the Killer Mountain; first ascent 3 July 1953 by Hermann Buhl, solo and without oxygen. " +
    "Annapurna I: 8,091 m, Nepal, first eight-thousander ever climbed (1950, Maurice Herzog and Louis Lachenal), but one of the deadliest. " +
    "Gasherbrum I: 8,080 m, Gasherbrum II: 8,034 m, Broad Peak: 8,051 m (all Pakistan, Karakoram); Shishapangma: 8,027 m, Tibet, the lowest of the fourteen eight-thousanders. " +
    "There are 14 peaks above 8,000 m; Reinhold Messner was the first to climb all of them (1986). " +
    "Matterhorn: 4,478 m, Swiss-Italian border, first ascent 14 July 1865 by Edward Whymper's party; four of the seven climbers died on the descent. " +
    "Mont Blanc: about 4,806 m, highest in the Alps, France-Italy border, first ascent 1786 by Jacques Balmat and Michel-Gabriel Paccard. " +
    "Denali (Mount McKinley): 6,190 m, Alaska, highest in North America, first ascent 1913 by Hudson Stuck, Harry Karstens, Walter Harper and Robert Tatum; famous for extreme cold. " +
    "Kilimanjaro: 5,895 m, Tanzania, highest in Africa, a walkable volcano. Aconcagua: 6,961 m, Argentina, highest outside Asia. Elbrus: 5,642 m, Russia, highest in Europe. " +
    "Tirich Mir: 7,708 m, Pakistan, highest in the Hindu Kush. Rakaposhi: 7,788 m, Pakistan. " +
    "Climbing styles: expedition style (fixed camps and ropes), alpine style (light and fast, no fixed camps), bouldering, sport climbing, trad climbing, ice climbing. " +
    "Hazards: altitude sickness (AMS, HAPE, HACE), avalanches, crevasses, rockfall, hypothermia, frostbite, storms and the death zone above 8,000 m. ";

// Real clock + location of the visitor, sent with every question
function liveContext() {
    var now = new Date(), tz = "unknown";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || tz; } catch (e) {}
    var local = now.toLocaleString("en-GB", { dateStyle: "full", timeStyle: "medium" });
    var place = "";
    var el = document.querySelector(".tk-loc");
    if (el && el.textContent && !/Detecting|blocked|Unavailable/i.test(el.textContent)) place = el.textContent;
    return "\n\nLIVE INFO FROM THE VISITOR'S DEVICE:\n" +
        "- Local date and time: " + local + "\n" +
        "- Time zone: " + tz + "\n" +
        "- Current UTC time: " + now.toISOString() + "\n" +
        (place ? "- Detected location: " + place + "\n" : "");
}

(function () {
    var keyMissing = !GEMINI_API_KEY || GEMINI_API_KEY.indexOf("PASTE_YOUR") === 0;
    var history = []; // {role: 'user'|'model', parts:[{text}]}

    // ---------- UI ----------
    var btn = document.createElement("button");
    btn.className = "cb-toggle";
    btn.setAttribute("aria-label", "Open AI chat");
    btn.innerHTML = '<i class="fa-solid fa-comments"></i>';

    var box = document.createElement("div");
    box.className = "cb-box";
    box.innerHTML =
        '<div class="cb-head"><span><i class="fa-solid fa-mountain-sun"></i> Alpine Assistant</span>' +
        '<button class="cb-close" aria-label="Close chat"><i class="fa-solid fa-xmark"></i></button></div>' +
        '<div class="cb-msgs" id="cbMsgs"></div>' +
        '<div class="cb-form"><button id="cbNew" class="cb-plus" type="button" aria-label="New chat" title="New chat"><i class="fa-solid fa-plus"></i></button>' +
        '<input id="cbInput" type="text" placeholder="Ask Alpine Assistant" autocomplete="off">' +
        '<button id="cbSend" class="cb-send" aria-label="Send"><i class="fa-solid fa-arrow-up"></i></button></div>';

    document.body.appendChild(btn);
    document.body.appendChild(box);

    var msgs = box.querySelector("#cbMsgs");
    var input = box.querySelector("#cbInput");
    var send = box.querySelector("#cbSend");

    // Turns the model's reply into clean text: removes markdown symbols, keeps lists readable.
    function clean(t) {
        return String(t)
            .replace(/```[a-z]*\n?/gi, "").replace(/```/g, "")
            .replace(/^\s{0,3}#{1,6}\s*/gm, "")
            .replace(/\*\*(.+?)\*\*/gs, "$1")
            .replace(/__(.+?)__/gs, "$1")
            .replace(/`([^`]+)`/g, "$1")
            .replace(/^\s*[*•]\s+/gm, "- ")
            .replace(/(^|[\s(])\*(?!\s)([^*\n]+?)\*(?=[\s).,!?]|$)/g, "$1$2")
            .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, "$1 ($2)")
            .replace(/\n{3,}/g, "\n\n")
            .trim();
    }

    function add(text, who) {
        var d = document.createElement("div");
        d.className = "cb-msg " + who;
        d.textContent = text;
        msgs.appendChild(d);
        msgs.scrollTop = msgs.scrollHeight;
        return d;
    }

    // ---------- Copy button under every answer ----------
    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
        return new Promise(function (resolve, reject) {
            try {
                var ta = document.createElement("textarea");
                ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
                document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
                var ok = document.execCommand("copy");
                document.body.removeChild(ta);
                ok ? resolve() : reject();
            } catch (e) { reject(e); }
        });
    }

    // ---------- Read aloud (browser voice, free) ----------
    var speakingBtn = null;
    function stopSpeaking() {
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        if (speakingBtn) { speakingBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>'; speakingBtn.classList.remove("active"); }
        speakingBtn = null;
    }
    function langFor(text) {
        if (/[\u0600-\u06FF]/.test(text)) return "ur-PK";   // Urdu script
        if (/[\u0900-\u097F]/.test(text)) return "hi-IN";   // Hindi script
        return "en-IN";                                      // English and Roman Urdu/Hindi
    }
    function toggleSpeak(btn, text) {
        if (!("speechSynthesis" in window)) { btn.title = "Is browser mein awaaz nahi chalti"; return; }
        if (speakingBtn === btn) { stopSpeaking(); return; }
        stopSpeaking();
        var u = new SpeechSynthesisUtterance(text);
        u.lang = langFor(text);
        var v = window.speechSynthesis.getVoices().filter(function (x) { return x.lang === u.lang || x.lang.replace("_", "-") === u.lang; })[0];
        if (v) u.voice = v;
        u.onend = u.onerror = function () { if (speakingBtn === btn) stopSpeaking(); };
        speakingBtn = btn;
        btn.innerHTML = '<i class="fa-solid fa-circle-stop"></i>';
        btn.classList.add("active");
        window.speechSynthesis.speak(u);
    }

    // ---------- Buttons under every answer: copy, like, dislike, listen ----------
    function attachActions(el, text) {
        var bar = document.createElement("div");
        bar.className = "cb-actions";

        function mk(icon, title, onClick) {
            var b = document.createElement("button");
            b.type = "button"; b.className = "cb-act"; b.title = title; b.setAttribute("aria-label", title);
            b.innerHTML = '<i class="' + icon + '"></i>';
            b.addEventListener("click", function () { onClick(b); });
            bar.appendChild(b); return b;
        }

        mk("fa-regular fa-copy", "Copy", function (b) {
            copyText(text).then(function () { b.innerHTML = '<i class="fa-solid fa-check"></i>'; })
                .catch(function () { b.innerHTML = '<i class="fa-solid fa-xmark"></i>'; })
                .then(function () { setTimeout(function () { b.innerHTML = '<i class="fa-regular fa-copy"></i>'; }, 1500); });
        });

        var like, dislike;
        like = mk("fa-regular fa-thumbs-up", "Achha jawab", function (b) {
            var on = !b.classList.contains("active");
            b.classList.toggle("active", on);
            b.innerHTML = '<i class="' + (on ? "fa-solid" : "fa-regular") + ' fa-thumbs-up"></i>';
            dislike.classList.remove("active"); dislike.innerHTML = '<i class="fa-regular fa-thumbs-down"></i>';
        });
        dislike = mk("fa-regular fa-thumbs-down", "Theek nahi", function (b) {
            var on = !b.classList.contains("active");
            b.classList.toggle("active", on);
            b.innerHTML = '<i class="' + (on ? "fa-solid" : "fa-regular") + ' fa-thumbs-down"></i>';
            like.classList.remove("active"); like.innerHTML = '<i class="fa-regular fa-thumbs-up"></i>';
        });

        mk("fa-solid fa-volume-high", "Sunao (awaaz)", function (b) { toggleSpeak(b, text); });

        el.appendChild(bar);
    }

    add("Hi! I'm the Alpine Ascents assistant. Ask me anything - mountains, safety, time, studies, or just chat.", "bot");

    btn.addEventListener("click", function () {
        box.classList.toggle("open");
        if (box.classList.contains("open")) input.focus();
    });
    box.querySelector(".cb-close").addEventListener("click", function () {
        stopSpeaking();
        box.classList.remove("open");
    });

    // ---------- Gemini call ----------
    var NOKEY = "API key abhi set nahi hai. js/chatbot.js mein GEMINI_API_KEY ki jagah apni key paste karo.";

    // Gemini 3.x uses thinkingLevel, older 2.x models use thinkingBudget
    function thinkCfg(model) {
        var m = /gemini-(\d+)/.exec(model);
        return (m && parseInt(m[1], 10) >= 3) ? { thinkingLevel: "low" } : { thinkingBudget: 0 };
    }

    // asks Google which models this key can really use (only if the named ones fail)
    async function discover() {
        try {
            var r = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200",
                { headers: { "x-goog-api-key": GEMINI_API_KEY } });
            var d = await r.json();
            return (d.models || [])
                .filter(function (x) {
                    return (x.supportedGenerationMethods || []).indexOf("generateContent") > -1 &&
                        /flash/.test(x.name) && !/lite|image|tts|live|audio|embed|robotics|computer|exp/.test(x.name);
                })
                .map(function (x) { return x.name.replace("models/", ""); })
                .sort(function (a, b) {
                    var va = parseFloat((/gemini-([\d.]+)/.exec(a) || [0, 0])[1]);
                    var vb = parseFloat((/gemini-([\d.]+)/.exec(b) || [0, 0])[1]);
                    return vb - va;
                });
        } catch (e) { return []; }
    }

    // does this question need live internet info? (only then the slower Google Search is used)
    function needsSearch(t) {
        return /\b(news|khabar|khabrain|headlines?|latest|score|scores|match|weather|mausam|price|rate|exchange|breaking|trending|live|result|results|election|stock|bitcoin)\b/i.test(t);
    }

    function friendly(err) {
        if (err.name === "AbortError") { var t = new Error("timeout"); t.isTimeout = true; return t; }
        return err;
    }

    // Asks the model and shows the answer AS IT ARRIVES (streaming).
    // mode 0 = fast + Google Search, 1 = fast, 2 = plain.
    async function callStream(model, mode, onText, waitMs) {
        var payload = {
            systemInstruction: { parts: [{ text: BASE_PROMPT + MOUNTAIN_FACTS + liveContext() }] },
            contents: history
        };
        if (mode <= 1) payload.generationConfig = { thinkingConfig: thinkCfg(model) };
        if (mode === 0) payload.tools = [{ google_search: {} }];

        var ctrl = new AbortController();
        var timer = setTimeout(function () { ctrl.abort(); }, waitMs);
        var got = "";
        try {
            var res = await fetch(
                "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":streamGenerateContent?alt=sse",
                {
                    method: "POST", signal: ctrl.signal,
                    headers: { "Content-Type": "application/json", "x-goog-api-key": GEMINI_API_KEY },
                    body: JSON.stringify(payload)
                }
            );
            if (!res.ok) {
                var data = await res.json().catch(function () { return {}; });
                var e = new Error((data.error && data.error.message) || "Request failed (" + res.status + ")");
                e.status = res.status;
                throw e;
            }
            var reader = res.body.getReader(), dec = new TextDecoder(), buf = "";
            while (true) {
                var chunk = await reader.read();
                if (chunk.done) break;
                clearTimeout(timer);
                timer = setTimeout(function () { ctrl.abort(); }, 20000); // max silence between pieces
                buf += dec.decode(chunk.value, { stream: true });
                var lines = buf.split("\n"); buf = lines.pop();
                for (var i = 0; i < lines.length; i++) {
                    var ln = lines[i].trim();
                    if (ln.indexOf("data:") !== 0) continue;
                    try {
                        var j = JSON.parse(ln.slice(5));
                        var parts = j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts;
                        if (parts) parts.forEach(function (pt) { if (pt.text && !pt.thought) got += pt.text; });
                    } catch (x) { /* ignore half-lines */ }
                }
                if (got) onText(got);
            }
            if (!got.trim()) throw new Error("Empty answer, retrying.");
            return got;
        } catch (err) {
            if (got.trim().length > 20) return got;   // keep what already arrived
            throw friendly(err);
        } finally {
            clearTimeout(timer);
        }
    }

    // Netlify-function mode (no key in this file): one normal request
    async function callProxy() {
        var ctrl = new AbortController();
        var timer = setTimeout(function () { ctrl.abort(); }, 25000);
        try {
            var res = await fetch(PROXY_URL, {
                method: "POST", signal: ctrl.signal,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    systemInstruction: { parts: [{ text: BASE_PROMPT + MOUNTAIN_FACTS + liveContext() }] },
                    contents: history,
                    generationConfig: { thinkingConfig: thinkCfg(GEMINI_MODEL) }
                })
            });
            var data = await res.json().catch(function () { return {}; });
            if (res.status === 404) throw new Error(NOKEY);
            if (!res.ok) throw new Error((data.error && data.error.message) || "Request failed (" + res.status + ")");
            var parts = data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts;
            if (!parts) throw new Error("No answer returned (the reply may have been blocked).");
            return parts.map(function (p) { return p.text || ""; }).join("");
        } catch (err) { throw friendly(err); } finally { clearTimeout(timer); }
    }

    async function ask(onText) {
        if (keyMissing && (location.protocol === "file:" || /^(localhost|127\.|192\.168\.)/.test(location.hostname))) {
            throw new Error(NOKEY);
        }
        if (keyMissing) return callProxy();

        var q = history[history.length - 1].parts[0].text;
        var search = needsSearch(q);
        // 1) main model (with Google Search only for news/weather type questions)
        // 2) if that was slow/failed: backup model, plain
        // A wrong/expired key stops at once (retrying cannot help).
        var tries = [
            [GEMINI_MODEL, search ? 0 : 1, search ? SEARCH_WAIT_MS : MAIN_WAIT_MS],
            [BACKUP_MODEL, 1, BACKUP_WAIT_MS]
        ];
        var report = [], discovered = false;
        for (var i = 0; i < tries.length; i++) {
            var t0 = Date.now();
            try {
                return await callStream(tries[i][0], tries[i][1], onText, tries[i][2]);
            } catch (err) {
                var secs = Math.round((Date.now() - t0) / 1000);
                console.warn("[chat]", tries[i][0], err.isTimeout ? "timeout after " + secs + "s" : err.message);
                if (err.status === 401 || err.status === 403 || /not valid|expired/i.test(err.message)) throw err;
                report.push(tries[i][0] + ": " + (err.isTimeout ? "koi jawab nahi aaya (" + secs + " second)" : err.message));
                // model name retired/unknown -> ask Google which models exist and try those
                if ((err.status === 404 || /no longer available|not found/i.test(err.message)) && !discovered) {
                    discovered = true;
                    var found = await discover();
                    for (var j = 0; j < found.length && j < 2; j++) tries.push([found[j], 1, BACKUP_WAIT_MS]);
                }
            }
        }
        var e = new Error("Gemini se jawab nahi mila.\n- " + report.join("\n- ") +
            "\nWajah: Google ka server busy ho sakta hai, ya internet/VPN slow hai, ya key ka free quota khatam hai. Thodi der baad dobara try karo.");
        throw e;
    }

    async function onSend() {
        var text = input.value.trim();
        if (!text) return;
        input.value = "";
        add(text, "user");
        history.push({ role: "user", parts: [{ text: text }] });

        send.disabled = true;
        var typing = add("Typing...", "bot typing");
        var bubble = null, waited = 0;
        var tick = setInterval(function () {
            waited++;
            if (typing.parentNode && waited >= 3) typing.textContent = "Soch raha hoon... " + waited + "s";
        }, 1000);
        try {
            var answer = clean(await ask(function (partial) {
                // first piece arrives -> replace "Typing..." with the live answer
                if (!bubble) { typing.remove(); bubble = add("", "bot"); }
                bubble.textContent = clean(partial);
                msgs.scrollTop = msgs.scrollHeight;
            }));
            if (bubble) bubble.textContent = answer; else { typing.remove(); bubble = add(answer, "bot"); }
            attachActions(bubble, answer);
            history.push({ role: "model", parts: [{ text: answer }] });
            if (history.length > 20) history = history.slice(-20);
        } catch (err) {
            typing.remove();
            if (bubble) bubble.remove();
            history.pop(); // drop the failed question
            var m = err.message === "Failed to fetch"
                ? "Internet ya API key check karo (key sahi honi chahiye aur net on hona chahiye)."
                : err.message;
            add("Sorry, something went wrong: " + m, "bot error");
        }
        clearInterval(tick);
        send.disabled = false;
        input.focus();
    }

    // "+" button = start a new chat
    box.querySelector("#cbNew").addEventListener("click", function () {
        stopSpeaking();
        history = [];
        msgs.innerHTML = "";
        add("New chat started. What would you like to know?", "bot");
        input.focus();
    });

    send.addEventListener("click", onSend);
    input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") onSend();
    });
})();
