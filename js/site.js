/* scoped document: page scripts only see elements inside their own section */
window.__scopedDoc = function (pageId) {
    var root = document.getElementById(pageId);
    return new Proxy(document, {
        get: function (t, p) {
            if (p === "querySelector" || p === "querySelectorAll") return root[p].bind(root);
            var v = t[p];
            return typeof v === "function" ? v.bind(t) : v;
        }
    });
};
/* ===== script.js ===== */
;(function(){
// ================= MOBILE NAVBAR =================

let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show");
        let isOpen = navLinks.classList.contains("show");
        menuBtn.setAttribute("aria-expanded", isOpen);
        menuBtn.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });

    // Close menu after clicking a link
    let navItems = document.querySelectorAll(".nav-links a");
    navItems.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
    });
}


// ================= SCROLL REVEAL ANIMATION =================

let revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    let observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(function (element) {
        observer.observe(element);
    });
} else {
    revealElements.forEach(function (element) {
        element.classList.add("show");
    });
}

// ================= MENU: colour stays after click =================
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        document.querySelectorAll(".nav-links a").forEach(function (a) { a.classList.remove("clicked"); });
        link.classList.add("clicked");
    });
});

})();
/* ===== clubs.js ===== */
;(function(document){
/* =========================================
   CLUB MEMBERSHIP FORM
========================================= */

const membershipForm = document.getElementById("membershipForm");
const formMessage = document.getElementById("clubFormMessage");

if (membershipForm && formMessage) {

    membershipForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const memberName = document.getElementById("memberName").value.trim();
        const memberEmail = document.getElementById("memberEmail").value.trim();
        const memberClub = document.getElementById("memberClub").value;

        if (!memberName || !memberEmail || !memberClub) {
            formMessage.textContent = "Please complete all required fields.";
            return;
        }

        formMessage.textContent =
            `Thank you, ${memberName}! Your interest in the ${memberClub} has been recorded on this demo page.`;

        membershipForm.reset();

    });

}


/* =========================================
   CLUB DETAILS DATA
========================================= */

const clubDetails = {

    hiking: {
        name: "Hiking Club",
        category: "OUTDOOR EXPLORATION",
        image: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1100&q=85",
        description: "Discover beautiful trails, mountain landscapes and the joy of exploring nature with a community of hiking enthusiasts.",
        location: "Mountain trails and designated hiking routes",
        rating: "Not rated yet",
        activities: "Trail exploration, nature walks and group meetups",
        level: "Beginner to experienced"
    },

    climbing: {
        name: "Climbing Club",
        category: "CLIMBING COMMUNITY",
        image: "https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1100&q=85",
        description: "Connect with people interested in climbing culture, learning about mountains and sharing outdoor experiences.",
        location: "Climbing centres and approved climbing areas",
        rating: "Not rated yet",
        activities: "Climbing discussions, learning sessions and meetups",
        level: "Beginner to experienced"
    },

    camping: {
        name: "Camping Club",
        category: "NATURE & CAMPING",
        image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1100&q=85",
        description: "Enjoy outdoor living, peaceful landscapes and the experience of spending time surrounded by nature.",
        location: "Designated campsites and outdoor locations",
        rating: "Not rated yet",
        activities: "Camping events, outdoor learning and group gatherings",
        level: "All experience levels"
    },

    photography: {
        name: "Photography Club",
        category: "CREATIVE COMMUNITY",
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1100&q=85",
        description: "Explore the art of capturing mountain scenery, wildlife and beautiful natural moments through photography.",
        location: "Mountain viewpoints and nature locations",
        rating: "Not rated yet",
        activities: "Photo walks, exhibitions and photography discussions",
        level: "Beginner to experienced"
    },

    nature: {
        name: "Nature Club",
        category: "NATURE APPRECIATION",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1100&q=85",
        description: "Connect with nature lovers and explore forests, wildlife, mountain ecosystems and environmental awareness.",
        location: "Forests, parks and natural areas",
        rating: "Not rated yet",
        activities: "Nature appreciation, awareness and community meetups",
        level: "All experience levels"
    },

    adventure: {
        name: "Adventure Club",
        category: "ADVENTURE COMMUNITY",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85",
        description: "Meet adventure enthusiasts who enjoy discovering new destinations, learning about the outdoors and sharing memorable experiences.",
        location: "Member-selected adventure destinations",
        rating: "Not rated yet",
        activities: "Community events, outdoor discussions and exploration",
        level: "All experience levels"
    }

};


/* =========================================
   CLUB DETAILS MODAL
========================================= */

const clubModal = document.getElementById("clubModal");
const modalClose = document.getElementById("modalClose");
const clubButtons = document.querySelectorAll(".club-details-btn");
const modalJoinBtn = document.getElementById("modalJoinBtn");

const modalClubImage = document.getElementById("modalClubImage");
const modalClubCategory = document.getElementById("modalClubCategory");
const modalClubName = document.getElementById("modalClubName");
const modalClubDescription = document.getElementById("modalClubDescription");
const modalClubLocation = document.getElementById("modalClubLocation");
const modalClubRating = document.getElementById("modalClubRating");
const modalClubActivities = document.getElementById("modalClubActivities");
const modalClubLevel = document.getElementById("modalClubLevel");

let previousActiveElement = null;


/* OPEN MODAL */

function openClubModal(clubKey) {

    const club = clubDetails[clubKey];

    if (!club || !clubModal) {
        return;
    }

    previousActiveElement = document.activeElement;

    modalClubImage.src = club.image;
    modalClubImage.alt = club.name;

    modalClubCategory.textContent = club.category;
    modalClubName.textContent = club.name;
    modalClubDescription.textContent = club.description;
    modalClubLocation.textContent = club.location;
    modalClubRating.textContent = club.rating;
    modalClubActivities.textContent = club.activities;
    modalClubLevel.textContent = club.level;

    clubModal.classList.add("active");
    clubModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    modalClose.focus();

}


/* CLOSE MODAL */

function closeClubModal() {

    if (!clubModal) {
        return;
    }

    clubModal.classList.remove("active");
    clubModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (previousActiveElement) {
        previousActiveElement.focus();
    }

}


/* OPEN MODAL FROM CLUB CARDS */

clubButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const clubKey = button.dataset.club;

        openClubModal(clubKey);

    });

});


/* CLOSE USING CLOSE BUTTON */

if (modalClose) {

    modalClose.addEventListener("click", closeClubModal);

}


/* CLOSE BY CLICKING OUTSIDE MODAL */

if (clubModal) {

    clubModal.addEventListener("click", function (event) {

        if (event.target === clubModal) {
            closeClubModal();
        }

    });

}


/* CLOSE USING ESCAPE KEY */

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        clubModal &&
        clubModal.classList.contains("active")
    ) {
        closeClubModal();
    }

});


/* JOIN BUTTON */

if (modalJoinBtn) {

    modalJoinBtn.addEventListener("click", function () {

        closeClubModal();

    });

}
})(window.__scopedDoc("page-clubs"));
/* ===== gallery.js ===== */
;(function(document){
// ================= IMAGE MODAL =================

const modal = document.getElementById("imageModal");

const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalLocation = document.getElementById("modalLocation");
const modalHeight = document.getElementById("modalHeight");
const modalDescription = document.getElementById("modalDescription");

const closeModal = document.getElementById("closeModal");

const mountainCards = document.querySelectorAll(".mountain-card");


// Open modal

mountainCards.forEach(card => {

    const imageButton = card.querySelector(".view-btn");
    const image = card.querySelector(".gallery-image img");
    const info = card.querySelector(".mountain-info");

    function openMountainModal() {

        modalImage.src = card.dataset.image;
        modalImage.alt = card.dataset.title;

        modalTitle.textContent = card.dataset.title;

        modalLocation.textContent = card.dataset.location;

        modalHeight.textContent = card.dataset.height;

        modalDescription.textContent = card.dataset.description;

        modal.classList.add("active");

        document.body.style.overflow = "hidden";

        closeModal.focus();

    }

    imageButton.addEventListener("click", openMountainModal);

    image.addEventListener("click", openMountainModal);

    info.addEventListener("click", openMountainModal);

    info.style.cursor = "pointer";

});


// Close modal

function closeMountainModal() {

    modal.classList.remove("active");

    document.body.style.overflow = "";

}

closeModal.addEventListener("click", closeMountainModal);


// Close when clicking outside

modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        closeMountainModal();
    }

});


// Close using Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeMountainModal();
    }

});


// ================= SCROLL REVEAL =================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {

    observer.observe(element);

});


// HERO BACKGROUND IMAGE SLIDESHOW

const heroSlides = document.querySelectorAll(".hero-slide");

let currentSlide = 0;

function changeHeroBackground() {

    heroSlides[currentSlide].classList.remove("active");

    currentSlide = (currentSlide + 1) % heroSlides.length;

    heroSlides[currentSlide].classList.add("active");
}

// Change background every 3 seconds

if (heroSlides.length > 1) {
    setInterval(changeHeroBackground, 3000);
}
})(window.__scopedDoc("page-gallery"));
/* ===== news.js ===== */
;(function(document){
// ================= CURRENT DATE =================

const todayDate = document.getElementById("todayDate");

if (todayDate) {
    todayDate.textContent = new Intl.DateTimeFormat("en", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    }).format(new Date());
}


// ================= NEWS ELEMENTS =================

const grid = document.getElementById("newsGrid");
const statusEl = document.getElementById("feedStatus");
const refreshBtn = document.getElementById("refreshNews");

const filterButtons = [
    ...document.querySelectorAll(".filter-btn")
];

let allStories = [];
let activeFilter = "all";


// ================= MOUNTAIN NEWS QUERIES =================

const queries = {
    all: '"mountain" OR "mountaineering" OR Himalaya OR Karakoram OR Everest OR K2',

    climbing: 'mountaineering OR "mountain climbing" OR Everest OR K2 expedition',

    climate: 'mountain glacier OR glacier retreat OR alpine climate',

    conservation: 'mountain conservation OR alpine biodiversity OR mountain environment',

    pakistan: 'Karakoram OR K2 OR "Pakistan mountains" OR Gilgit-Baltistan'
};


// ================= MOUNTAIN IMAGES =================

const images = [

    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=85",

    "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=900&q=85",

    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=900&q=85",

    "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=85",

    "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=900&q=85",

    "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900&q=85"

];


// ================= CLASSIFY NEWS =================

function classify(story) {

    const text = (
        story.title + " " + story.description
    ).toLowerCase();

    if (/karakoram|pakistan|gilgit|hunza|k2\b/.test(text)) {
        return "pakistan";
    }

    if (/glacier|climate|ice melt|warming|snowpack/.test(text)) {
        return "climate";
    }

    if (/conservation|wildlife|biodiversity|ecosystem|protected area/.test(text)) {
        return "conservation";
    }

    return "climbing";
}


// ================= CLEAN NEWS TEXT =================

function cleanText(value) {

    const element = document.createElement("div");

    element.innerHTML = value || "";

    return (element.textContent || "")
        .replace(/\s+/g, " ")
        .trim();
}


// ================= SECURITY: ESCAPE HTML =================

function escapeHtml(str) {

    return String(str || "").replace(/[&<>"']/g, character => {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];

    });
}


// ================= CATEGORY LABELS =================

function labelFor(category) {

    return {
        climbing: "CLIMBING & EXPEDITIONS",
        climate: "GLACIERS & CLIMATE",
        conservation: "CONSERVATION",
        pakistan: "PAKISTAN & KARAKORAM"
    }[category];

}


// ================= MOUNTAIN STORIES (written by us, each matches its picture) =================

const WIKI = "https://en.wikipedia.org/wiki/";

const STORIES = [
    {
        id: "everest", category: "climbing", mountain: "Mount Everest",
        image: "images/mountains/everest.jpg", wiki: "Mount_Everest",
        title: "Mount Everest: How the Roof of the World Was Measured and Climbed",
        short: "From a survey number called Peak XV to the first summit in 1953.",
        height: "8,849 m", first: "First ascent: 29 May 1953", place: "Nepal / China",
        text: [
            "Mount Everest stands on the border of Nepal and China. In the 1850s British surveyors in India recorded it as Peak XV and found that it was the highest mountain on Earth. In 1865 it was named after Sir George Everest, a former Surveyor General of India. Its local names are Sagarmatha in Nepal and Chomolungma in Tibet.",
            "On 29 May 1953 Edmund Hillary of New Zealand and Tenzing Norgay, a Sherpa, reached the summit as part of a British expedition led by John Hunt. In 1978 Reinhold Messner and Peter Habeler climbed it without bottled oxygen, and in 1980 Messner climbed it alone.",
            "In December 2020 Nepal and China announced the official height of 8,848.86 m, which is rounded to 8,849 m on this website. Everest is climbed every spring, so crowd control and rubbish clean-ups are now an important part of its story."
        ]
    },
    {
        id: "k2", category: "pakistan", mountain: "K2",
        image: "images/mountains/k2.jpg", wiki: "K2",
        title: "K2: The Savage Mountain of the Karakoram",
        short: "The world's second-highest peak, first climbed by an Italian team in 1954.",
        height: "8,611 m", first: "First ascent: 31 July 1954", place: "Pakistan / China",
        text: [
            "K2 is the second-highest mountain in the world and the highest in Pakistan. It rises in the Karakoram range on the border with China. Its name comes from a 19th-century survey, which labelled it K2 because it was the second peak measured in the Karakoram.",
            "An Italian expedition led by Ardito Desio made the first ascent on 31 July 1954, when Lino Lacedelli and Achille Compagnoni reached the summit. K2 is steeper and more exposed than Everest, and climbers call it the Savage Mountain.",
            "For many years winter was the one season nobody had completed. On 16 January 2021 a team of ten Nepali climbers reached the summit together and made the first winter ascent of K2."
        ]
    },
    {
        id: "kangchenjunga", category: "climbing", mountain: "Kangchenjunga",
        image: "images/mountains/kangchenjunga.jpg", wiki: "Kangchenjunga",
        title: "Kangchenjunga: The Five Treasures of the Snow",
        short: "The third-highest mountain, once believed to be the highest on Earth.",
        height: "8,586 m", first: "First ascent: 25 May 1955", place: "Nepal / India",
        text: [
            "Kangchenjunga is the third-highest mountain in the world. It stands on the border of Nepal and the Indian state of Sikkim. Its name is often translated as Five Treasures of the Snow, after its five peaks. Until the 1850s it was believed to be the highest mountain on Earth.",
            "A British expedition led by Charles Evans made the first ascent on 25 May 1955. Joe Brown and George Band reached the top, but they stopped a few steps below the very summit to respect the local belief that the summit is sacred.",
            "Many climbers still stop just below the summit out of respect, which makes Kangchenjunga a good example of how mountaineering and local culture can go together."
        ]
    },
    {
        id: "lhotse", category: "climbing", mountain: "Lhotse",
        image: "images/mountains/lhotse.jpg", wiki: "Lhotse",
        title: "Lhotse: The South Peak Beside Everest",
        short: "Joined to Everest by the South Col and first climbed by a Swiss team in 1956.",
        height: "8,516 m", first: "First ascent: 18 May 1956", place: "Nepal / China",
        text: [
            "Lhotse is the fourth-highest mountain in the world. Its name means South Peak in Tibetan, because it lies just south of Mount Everest and is joined to it by a high ridge called the South Col.",
            "A Swiss expedition made the first ascent on 18 May 1956, when Ernst Reiss and Fritz Luchsinger reached the summit.",
            "Many climbers meet Lhotse without knowing it: the steep Lhotse Face is the icy wall that climbers cross on the usual South Col route up Everest."
        ]
    },
    {
        id: "makalu", category: "climbing", mountain: "Makalu",
        image: "images/mountains/makalu.jpg", wiki: "Makalu",
        title: "Makalu: The Black Pyramid of the Himalaya",
        short: "A sharp four-sided pyramid first climbed by a French expedition in 1955.",
        height: "8,485 m", first: "First ascent: 15 May 1955", place: "Nepal / China",
        text: [
            "Makalu is the fifth-highest mountain in the world and stands about 19 km south-east of Mount Everest. It is easy to recognise because it has the shape of a sharp four-sided pyramid.",
            "A French expedition led by Jean Franco made the first ascent in May 1955. Lionel Terray and Jean Couzy reached the summit on 15 May, and other members of the team followed in the next days.",
            "The mountain is known for its steep faces and narrow ridges, so it is mostly climbed by very experienced mountaineers."
        ]
    },
    {
        id: "nangaparbat", category: "pakistan", mountain: "Nanga Parbat",
        image: "images/mountains/nanga-parbat.jpg", wiki: "Nanga_Parbat",
        title: "Nanga Parbat: The Killer Mountain",
        short: "Home of the Rupal Face, one of the tallest mountain faces on Earth.",
        height: "8,126 m", first: "First ascent: 3 July 1953", place: "Pakistan (Gilgit-Baltistan)",
        text: [
            "Nanga Parbat is the ninth-highest mountain in the world and the second-highest in Pakistan. Its Rupal Face rises about 4,600 m from base to summit and is one of the tallest mountain faces on Earth.",
            "Early attempts in the 1800s and 1930s ended in tragedy, and the mountain earned the nickname Killer Mountain. On 3 July 1953 Hermann Buhl of Austria reached the summit alone as a member of a German-Austrian expedition.",
            "The first winter ascent was made on 26 February 2016 by Simone Moro, Alex Txikon and Muhammad Ali Sadpara, a Pakistani climber from the Skardu region."
        ]
    },
    {
        id: "denali", category: "conservation", mountain: "Denali",
        image: "images/mountains/denali.jpg", wiki: "Denali",
        title: "Denali: The High One of Alaska",
        short: "North America's highest peak, protected inside Denali National Park.",
        height: "6,190 m", first: "First ascent: 7 June 1913", place: "Alaska, USA",
        text: [
            "Denali, in Alaska, is the highest mountain in North America. The name comes from a Koyukon Athabaskan word that means the high one. In 2015 the United States government officially changed the name from Mount McKinley back to Denali.",
            "The first ascent was made on 7 June 1913 by a party that included Hudson Stuck, Harry Karstens, Walter Harper and Robert Tatum. Walter Harper, who was Alaska Native, was the first person to stand on the summit.",
            "The mountain is protected inside Denali National Park and Preserve, which was first created in 1917. The park shows how a wild mountain landscape can be protected so that wildlife and climbers can share it."
        ]
    },
    {
        id: "matterhorn", category: "climbing", mountain: "Matterhorn",
        image: "images/mountains/matterhorn.jpg", wiki: "Matterhorn",
        title: "The Matterhorn: The Peak That Changed Alpine Climbing",
        short: "A famous pyramid on the Swiss-Italian border, first climbed in 1865.",
        height: "4,478 m", first: "First ascent: 14 July 1865", place: "Switzerland / Italy",
        text: [
            "The Matterhorn is one of the most famous mountains in the Alps. Its sharp pyramid shape rises on the border between Switzerland and Italy and is 4,478 m high.",
            "The first ascent was made on 14 July 1865 by a party led by the English climber Edward Whymper. It was a great success, but four of the seven climbers fell to their deaths during the descent. The accident shocked Europe and changed how people thought about mountain safety.",
            "Today the Matterhorn is climbed by guided teams every summer, and the mountain has become a symbol of the Swiss Alps."
        ]
    },
    {
        id: "montblanc", category: "climate", mountain: "Mont Blanc",
        image: "images/mountains/mont-blanc.jpg", wiki: "Mont_Blanc",
        title: "Mont Blanc: Where Modern Mountaineering Began",
        short: "The highest peak in the Alps, first climbed in 1786, with glaciers now retreating.",
        height: "4,806 m", first: "First ascent: 8 August 1786", place: "France / Italy",
        text: [
            "Mont Blanc is the highest mountain in the Alps and in western Europe. It stands on the border between France and Italy and is about 4,806 m high. Its height changes slightly from year to year because the snow and ice on the summit move.",
            "Jacques Balmat and Michel-Gabriel Paccard made the first ascent on 8 August 1786. Many historians see this climb as the beginning of modern mountaineering.",
            "Glaciers around Mont Blanc, such as the Mer de Glace, have become thinner as temperatures have risen. This is one reason why scientists and mountain guides watch the area closely."
        ]
    }
];

// ================= DISPLAY MOUNTAIN STORIES =================

function renderStories() {

    const stories = activeFilter === "all"
        ? STORIES
        : STORIES.filter(story => story.category === activeFilter);

    if (!stories.length) {
        grid.innerHTML = `
            <div class="empty-news">
                No stories in this topic yet.
                <br>
                Choose another topic above.
            </div>
        `;
        return;
    }

    grid.innerHTML = stories.map(story => `
        <article class="news-card" style="cursor: pointer;"
            data-title="${escapeHtml(story.title)}"
            data-image="${escapeHtml(story.image)}"
            data-category="${escapeHtml(labelFor(story.category))}"
            data-date="${escapeHtml(story.first)}"
            data-location="${escapeHtml(story.place)}"
            data-subtitle="${escapeHtml(story.mountain + " · " + story.height + " · " + story.place)}"
            data-description="${escapeHtml(story.text.join("\n\n"))}"
            data-image-info="${escapeHtml("This picture shows " + story.mountain + " (" + story.height + ").")}"
            data-link="${escapeHtml(WIKI + story.wiki)}"
        >
            <div class="news-photo">
                <img src="${escapeHtml(story.image)}"
                    alt="${escapeHtml(story.mountain)}"
                    loading="lazy">
                <span class="news-category">${escapeHtml(labelFor(story.category))}</span>
            </div>

            <div class="news-body">
                <div class="news-meta">
                    <span>${escapeHtml(story.first)}</span>
                    <span>${escapeHtml(story.height)}</span>
                </div>

                <h3>${escapeHtml(story.title)}</h3>

                <p>${escapeHtml(story.short)}</p>

                <span class="news-source news-open" role="button" tabindex="0">
                    <span>READ FULL STORY</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </span>
            </div>
        </article>
    `).join("");
}

// ================= LIVE HEADLINES (mountain topics only) =================

const headlineList = document.getElementById("headlineList");

// a headline must talk about mountains ...
const MOUNTAIN_WORDS = /\b(mountaineer\w*|alpinist\w*|climber\w*|climbing|summit(?:ed|s)?|expedition\w*|everest|k2|himalaya\w*|karakoram|glacier\w*|avalanche\w*|sherpa\w*|base camp|nanga parbat|kangchenjunga|matterhorn|denali|mont blanc|lhotse|makalu|alps|alpine)\b/i;

// ... and must not be about sports, politics or money
const OFF_TOPIC = /\b(baseball|volleyball|basketball|football|soccer|cricket|rugby|hockey|tennis|golf|nfl|nba|mlb|nhl|league|playoffs?|tournament|quarterback|coach|touchdown|fixture|mountain west|rocky mountain|mountain dew|president|prime minister|minister|senate|congress|election|trade talks|g20|stocks?|shares|inflation|prices|market)\b/i;

function isMountainHeadline(text) {
    return MOUNTAIN_WORDS.test(text) && !OFF_TOPIC.test(text);
}

function renderHeadlines(items) {

    if (!items.length) {
        headlineList.innerHTML = `
            <li class="headline-empty">
                No fresh mountain headlines right now. Try Refresh later.
            </li>`;
        return;
    }

    headlineList.innerHTML = items.map(item => `
        <li>
            <a href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">
                ${escapeHtml(item.title)}
            </a>
            <span>${escapeHtml(item.source)} · ${escapeHtml(item.date)}</span>
        </li>
    `).join("");
}

async function loadNews() {

    statusEl.classList.remove("error");

    statusEl.innerHTML = `
        <i class="fa-solid fa-circle-notch fa-spin"></i>
        UPDATING HEADLINES
    `;

    refreshBtn.disabled = true;

    try {

        const rssUrl =
            "https://news.google.com/rss/search?q=" +
            encodeURIComponent(queries.all + " when:14d") +
            "&hl=en-US&gl=US&ceid=US:en";

        const apiUrl =
            "https://api.rss2json.com/v1/api.json?rss_url=" +
            encodeURIComponent(rssUrl);

        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("News feed request failed");
        }

        const data = await response.json();

        if (data.status !== "ok" || !Array.isArray(data.items)) {
            throw new Error("News feed returned no stories");
        }

        const seen = new Set();

        const headlines = data.items.map(item => {

            const title = cleanText(item.title);
            const description = cleanText(item.description);

            if (!title || seen.has(title)) { return null; }
            if (!isMountainHeadline(title + " " + description)) { return null; }

            seen.add(title);

            let source = "NEWS";
            try {
                source = new URL(item.link).hostname.replace(/^www\./, "").toUpperCase();
            } catch (error) { }

            return {
                title: title,
                link: item.link,
                source: source,
                date: item.pubDate
                    ? new Date(item.pubDate).toLocaleDateString("en", { day: "numeric", month: "short", year: "numeric" })
                    : "LATEST"
            };

        }).filter(Boolean).slice(0, 6);

        renderHeadlines(headlines);

        statusEl.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            LIVE HEADLINES · ${headlines.length}
        `;

    } catch (error) {

        console.error("Mountain news error:", error);

        statusEl.classList.add("error");

        statusEl.innerHTML = `
            <i class="fa-solid fa-triangle-exclamation"></i>
            LIVE HEADLINES UNAVAILABLE
        `;

        headlineList.innerHTML = `
            <li class="headline-empty">
                Live headlines could not be loaded. The mountain stories above still work.
            </li>`;

    } finally {

        refreshBtn.disabled = false;

    }
}


// ================= FILTER BUTTONS =================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });


        button.classList.add("active");


        activeFilter = button.dataset.filter;


        renderStories();

    });

});


// ================= TOPIC CARD FILTERS =================

document.querySelectorAll("[data-topic]").forEach(card => {

    card.addEventListener("click", () => {

        const topic = card.dataset.topic;

        const filterButton = filterButtons.find(
            button => button.dataset.filter === topic
        );

        filterButton?.click();

    });

});


// ================= REFRESH NEWS =================

refreshBtn.addEventListener("click", loadNews);


// ================= SCROLL ANIMATION =================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});


// ================= START WEBSITE =================

renderStories();
loadNews();


/* ================= MOUNTAIN VIDEO PLAYER ================= */

const mountainVideo = document.getElementById("mountainVideo");

const cinemaItems = document.querySelectorAll(".cinema-item");

cinemaItems.forEach(item => {

    item.addEventListener("click", () => {

        const videoUrl = item.dataset.src;

        // Stop current video
        mountainVideo.pause();

        // Change video
        mountainVideo.src = videoUrl;

        mountainVideo.poster = item.dataset.poster;

        mountainVideo.load();

        // Update information
        document.getElementById("cinemaTitle").textContent =
            item.dataset.title;

        document.getElementById("cinemaCategory").textContent =
            item.dataset.category;

        document.getElementById("cinemaDescription").textContent =
            item.dataset.description;

        // Active playlist selection
        cinemaItems.forEach(button => {
            button.classList.remove("active");
        });

        item.classList.add("active");

        // Play selected video
        mountainVideo.play().catch(() => {
            console.log("Press the play button to start the video.");
        });

    });

});

// online video failed (slow or blocked link)? use the downloaded copy instead
if (mountainVideo) {
    let usedBackup = false;
    const useBackup = () => {
        const active = document.querySelector(".cinema-item.active");
        const backup = (active && active.dataset.fallback) || mountainVideo.dataset.fallback;
        if (!backup || mountainVideo.currentSrc.indexOf(backup) > -1 || usedBackup) { usedBackup = false; return; }
        usedBackup = true;
        mountainVideo.src = backup;
        mountainVideo.load();
        setTimeout(() => { usedBackup = false; }, 500);
    };
    mountainVideo.addEventListener("error", useBackup);
    const firstSource = mountainVideo.querySelector("source");
    if (firstSource) firstSource.addEventListener("error", useBackup);
}

/* =====================================
   LATEST NEWS DETAIL MODAL
===================================== */


const modal = document.getElementById("newsDetailModal");

const detailNewsImage = document.getElementById("detailNewsImage");
const detailNewsCategory = document.getElementById("detailNewsCategory");
const detailNewsDate = document.getElementById("detailNewsDate");
const detailNewsLocation = document.getElementById("detailNewsLocation");
const detailNewsTitle = document.getElementById("detailNewsTitle");
const detailNewsSubtitle = document.getElementById("detailNewsSubtitle");
const detailNewsDescription = document.getElementById("detailNewsDescription");
const detailImageInfo = document.getElementById("detailImageInfo");
const detailNewsLink = document.getElementById("detailNewsLink");

// Open modal with dynamic news content
function openNewsModal(news) {

    detailNewsImage.src = news.image;
    detailNewsImage.alt = news.title || "News image";

    detailNewsCategory.textContent = news.category || "MOUNTAIN NEWS";
    detailNewsDate.textContent = news.date || "Latest Update";
    detailNewsLocation.textContent = news.location || "Mountain Region";

    detailNewsTitle.textContent = news.title || "Mountain News";
    detailNewsSubtitle.textContent = news.subtitle || "";

    detailNewsDescription.textContent = news.description || "";
    detailImageInfo.textContent = news.imageInfo || "";

    detailNewsLink.href = news.link || "#";

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

// Close modal
function closeNewsModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

document.getElementById("newsDetailClose")
    .addEventListener("click", closeNewsModal);

document.getElementById("newsDetailOverlay")
    .addEventListener("click", closeNewsModal);

// Close with Escape key
document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        closeNewsModal();
    }
});


// EVENT DELEGATION: works with dynamically loaded news cards

document.getElementById("newsGrid").addEventListener("click", function(event) {

    // Agar user direct external link par click kare to modal na kholain
    if (event.target.closest(".news-source:not(.news-open)")) return;

    const card = event.target.closest(".news-card");
    if (!card) return;

    const story = {
        title: card.dataset.title,
        image: card.dataset.image,
        category: card.dataset.category,
        date: card.dataset.date,
        location: card.dataset.location,
        subtitle: card.dataset.subtitle,
        description: card.dataset.description,
        imageInfo: card.dataset.imageInfo,
        link: card.dataset.link
    };

    openNewsModal(story); // Function name fixed
});

})(window.__scopedDoc("page-news"));
/* ===== tools.js ===== */
;(function(){
// ===== Live peak weather (Open-Meteo, free, no API key) =====
(function () {
    var PEAKS = [
        { n: "Mount Everest", lat: 27.9881, lon: 86.925, el: 8849, img: "everest" },
        { n: "K2", lat: 35.8825, lon: 76.5133, el: 8611, img: "k2" },
        { n: "Kangchenjunga", lat: 27.7025, lon: 88.1475, el: 8586, img: "kangchenjunga" },
        { n: "Lhotse", lat: 27.9617, lon: 86.9331, el: 8516, img: "lhotse" },
        { n: "Makalu", lat: 27.8897, lon: 87.0886, el: 8485, img: "makalu" },
        { n: "Nanga Parbat", lat: 35.2375, lon: 74.5892, el: 8126, img: "nanga-parbat" },
        { n: "Denali", lat: 63.0695, lon: -151.0074, el: 6190, img: "denali" },
        { n: "Mont Blanc", lat: 45.8326, lon: 6.8652, el: 4806, img: "mont-blanc" },
        { n: "Matterhorn", lat: 45.9766, lon: 7.6585, el: 4478, img: "matterhorn" }
    ];
    var grid = document.getElementById("wxGrid");
    if (!grid) return;

    function codeText(c) {
        if (c === 0) return "Clear sky";
        if (c <= 3) return "Partly cloudy";
        if (c === 45 || c === 48) return "Fog";
        if (c >= 51 && c <= 67) return "Rain";
        if (c >= 71 && c <= 77) return "Snow";
        if (c >= 80 && c <= 82) return "Showers";
        if (c === 85 || c === 86) return "Snow showers";
        if (c >= 95) return "Thunderstorm";
        return "Cloudy";
    }
    function rate(wind, code) {
        if (wind >= 60 || code >= 95) return ["Dangerous", "wx-bad"];
        if (wind >= 35 || (code >= 71 && code <= 86)) return ["Challenging", "wx-fair"];
        return ["Good window", "wx-good"];
    }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

    function tickClocks() {
        document.querySelectorAll(".wx-clock").forEach(function (el) {
            var d = new Date(Date.now() + parseInt(el.getAttribute("data-off"), 10) * 1000);
            el.textContent = d.toLocaleTimeString("en-GB", { timeZone: "UTC", hour: "2-digit", minute: "2-digit" });
        });
    }
    setInterval(tickClocks, 20000);

    function load() {
        grid.innerHTML = '<div class="wx-status">Loading live weather...</div>';
        var tm = document.getElementById("wxTime"); if (tm) tm.textContent = "Refreshing...";
        var url = "https://api.open-meteo.com/v1/forecast?latitude=" +
            PEAKS.map(function (p) { return p.lat; }).join(",") +
            "&longitude=" + PEAKS.map(function (p) { return p.lon; }).join(",") +
            "&elevation=" + PEAKS.map(function (p) { return p.el; }).join(",") +
            "&current=temperature_2m,wind_speed_10m,weather_code,is_day&wind_speed_unit=kmh&timezone=auto";
        fetch(url, { cache: "no-store" })
            .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
            .then(function (data) {
                if (!Array.isArray(data)) data = [data];
                var html = "";
                PEAKS.forEach(function (p, i) {
                    var c = data[i] && data[i].current;
                    if (!c) return;
                    var rt = rate(c.wind_speed_10m, c.weather_code);
                    var off = data[i].utc_offset_seconds || 0;
                    var dn = c.is_day ? '<i class="fa-solid fa-sun"></i> Day' : '<i class="fa-solid fa-moon"></i> Night';
                    html += '<div class="col-12 col-sm-6 col-lg-4"><div class="wx-card" data-i="' + i + '">' +
                        '<img src="images/mountains/' + p.img + '.jpg" alt="' + esc(p.n) + '" loading="lazy">' +
                        '<h3>' + esc(p.n) + '</h3><div class="wx-elev">' + p.el.toLocaleString() + ' m</div>' +
                        '<div class="wx-local"><i class="fa-solid fa-clock"></i> Local time: <b class="wx-clock" data-off="' + off + '"></b> &middot; ' + dn + '</div>' +
                        '<div class="wx-temp">' + Math.round(c.temperature_2m) + '&deg;C</div>' +
                        '<div class="wx-row"><span>Sky</span><span>' + codeText(c.weather_code) + '</span></div>' +
                        '<div class="wx-row"><span>Wind</span><span>' + Math.round(c.wind_speed_10m) + ' km/h</span></div>' +
                        '<span class="wx-badge ' + rt[1] + '">' + rt[0] + '</span><div class="wx-hint">Tap for 7-day forecast</div></div></div>';
                });
                if (html) { window.wxTick = tickClocks; }
                grid.innerHTML = html || '<div class="wx-status">No data available.</div>';
                tickClocks();
                var t = document.getElementById("wxTime");
                if (t) t.textContent = "Updated " + new Date().toLocaleTimeString() + " (model data refreshes every ~15 min)";
            })
            .catch(function () {
                grid.innerHTML = '<div class="wx-status">Could not load weather. Check your internet and tap Refresh.</div>';
            });
    }
    var rb = document.getElementById("wxRefresh");
    if (rb) rb.addEventListener("click", load);
    load();
    setInterval(load, 10 * 60 * 1000); // auto refresh every 10 minutes
})();

// ===== Training planner (rule based, no AI, works offline) =====
(function () {
    var form = document.getElementById("planForm");
    var out = document.getElementById("planOut");
    if (!form || !out) return;

    var LEVEL = {
        beginner:     { days: 3, cardio: "30-45 min easy walk/jog", hike: "2-3 h hike, light pack (5 kg)" },
        intermediate: { days: 4, cardio: "45-60 min run/cycle", hike: "4-5 h hike, pack 10 kg" },
        advanced:     { days: 5, cardio: "60-90 min run/cycle + intervals", hike: "6-8 h hike, pack 15 kg" }
    };
    var GOAL = {
        trek:  { name: "High-altitude trek", boost: 0 },
        alpine: { name: "Alpine peak (4000-6000 m)", boost: 1 },
        giant: { name: "8000 m expedition", boost: 2 }
    };

    function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }

    function build(level, goal, weeks) {
        var L = LEVEL[level], G = GOAL[goal], res = [];
        for (var w = 1; w <= weeks; w++) {
            var pct = w / weeks, phase, items;
            if (pct <= 0.3) {
                phase = "Base building";
                items = ["Cardio: " + L.cardio, "Strength: squats, lunges, step-ups, core (2x)", "Long walk: " + L.hike];
            } else if (pct <= 0.65) {
                phase = "Strength + endurance";
                items = ["Cardio: " + L.cardio + " (add hills)", "Strength: weighted step-ups, deadlifts, core (2x)", "Long hike: " + L.hike + ", add 1 h each 2 weeks"];
            } else if (pct <= 0.9) {
                phase = "Peak specific";
                items = ["Stair or hill repeats with loaded pack", "Back-to-back long hikes on weekend", G.boost ? "Practise gear: boots, crampons, rope skills" : "Practise gear: boots, poles, layering"];
                if (G.boost === 2) items.push("Sleep in a tent / high camp simulation if possible");
            } else {
                phase = "Taper + rest";
                items = ["Cut volume by 40-50%", "Light walks, mobility and stretching", "Check gear, permits, insurance, sleep well"];
            }
            if (w % 4 === 0 && pct < 0.9) items.push("Recovery week feel: keep volume 30% lower");
            items.unshift("Train " + L.days + " days this week, 1-2 full rest days");
            res.push({ w: w, phase: phase, items: items });
        }
        return res;
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        var level = form.level.value, goal = form.goal.value, weeks = parseInt(form.weeks.value, 10);
        var plan = build(level, goal, weeks);
        var html = '<p class="mb-3"><b>' + esc(GOAL[goal].name) + '</b> &middot; ' + esc(level) + ' &middot; ' + weeks + ' weeks</p><div class="row g-3">';
        plan.forEach(function (p) {
            html += '<div class="col-12 col-md-6"><div class="plan-week"><h4>Week ' + p.w + '</h4><div class="phase">' + esc(p.phase) + '</div><ul>' +
                p.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></div></div>";
        });
        html += '</div><p class="plan-note">General guidance only. Check with a doctor and climb with a qualified guide. Acclimatisation days matter more than fitness above 5000 m.</p>';
        out.innerHTML = html;
        out.scrollIntoView({ behavior: "smooth", block: "start" });
    });
})();


// ===== 7-day forecast for a tapped peak =====
(function () {
    var grid = document.getElementById("wxGrid"), panel = document.getElementById("fcPanel");
    if (!grid || !panel) return;
    var P = [[27.9881, 86.925, 8849, "Mount Everest"], [35.8825, 76.5133, 8611, "K2"], [27.7025, 88.1475, 8586, "Kangchenjunga"],
        [27.9617, 86.9331, 8516, "Lhotse"], [27.8897, 87.0886, 8485, "Makalu"], [35.2375, 74.5892, 8126, "Nanga Parbat"],
        [63.0695, -151.0074, 6190, "Denali"], [45.8326, 6.8652, 4806, "Mont Blanc"], [45.9766, 7.6585, 4478, "Matterhorn"]];
    function txt(c) { return c === 0 ? "Clear" : c <= 3 ? "Cloudy" : c < 60 ? "Fog" : c < 70 ? "Rain" : c < 80 ? "Snow" : c < 90 ? "Showers" : "Storm"; }
    grid.addEventListener("click", function (e) {
        var card = e.target.closest ? e.target.closest(".wx-card[data-i]") : null;
        if (!card) return;
        var p = P[parseInt(card.getAttribute("data-i"), 10)];
        panel.hidden = false; panel.innerHTML = '<div class="wx-status">Loading forecast...</div>';
        fetch("https://api.open-meteo.com/v1/forecast?latitude=" + p[0] + "&longitude=" + p[1] + "&elevation=" + p[2] +
            "&daily=temperature_2m_max,temperature_2m_min,wind_speed_10m_max,weather_code&wind_speed_unit=kmh&forecast_days=7&timezone=auto", { cache: "no-store" })
            .then(function (r) { if (!r.ok) throw 0; return r.json(); })
            .then(function (d) {
                var x = d.daily, h = '<h3>' + p[3] + ' - 7 day forecast</h3><div class="fc-row">';
                for (var i = 0; i < x.time.length; i++) {
                    h += '<div class="fc-day"><b>' + new Date(x.time[i] + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric" }) + '</b>' +
                        txt(x.weather_code[i]) + '<br>' + Math.round(x.temperature_2m_max[i]) + '&deg; / ' + Math.round(x.temperature_2m_min[i]) + '&deg;<br>' +
                        'Wind ' + Math.round(x.wind_speed_10m_max[i]) + ' km/h</div>';
                }
                panel.innerHTML = h + '</div>';
                panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
            })
            .catch(function () { panel.innerHTML = '<div class="wx-status">Could not load forecast. Try again.</div>'; });
    });
})();

// ===== Altitude sickness checker (rule of thumb, not medical advice) =====
(function () {
    var f = document.getElementById("altForm"), o = document.getElementById("altOut");
    if (!f || !o) return;
    f.addEventListener("submit", function (e) {
        e.preventDefault();
        var s = +f.altStart.value, t = +f.altTarget.value, d = Math.max(1, +f.altDays.value);
        if (!(t > s)) { o.innerHTML = '<div class="wx-status">Target must be higher than start.</div>'; return; }
        var gain = t - s, rate = gain / d;
        var above3 = Math.max(0, t - Math.max(s, 3000));
        var safeDays = Math.ceil(above3 / 500) + Math.floor(above3 / 1000);
        var risk, cls;
        if (t < 2500) { risk = "LOW"; cls = "alt-low"; }
        else if (rate <= 400) { risk = "LOW"; cls = "alt-low"; }
        else if (rate <= 600) { risk = "MEDIUM"; cls = "alt-med"; }
        else { risk = "HIGH"; cls = "alt-high"; }
        o.innerHTML = '<div class="wx-card"><div class="alt-risk ' + cls + '">Risk: ' + risk + '</div>' +
            '<div class="wx-row"><span>Total gain</span><span>' + gain.toLocaleString() + ' m</span></div>' +
            '<div class="wx-row"><span>Your average gain</span><span>' + Math.round(rate) + ' m/day</span></div>' +
            '<div class="wx-row"><span>Safe days needed (approx)</span><span>' + (t < 3000 ? 0 : safeDays) + ' days</span></div>' +
            '<p class="plan-note">Rule of thumb: above 3000 m, sleep no more than ~500 m higher each night, and take a rest day every 1000 m. ' +
            'Headache, nausea or dizziness means stop climbing; if it gets worse, go down. This is general guidance, not medical advice.</p></div>';
    });
})();

})();
/* ===== inline (guide) ===== */
;(function(document){

        (function () {
            "use strict";

            /* ---------- Video playlist ---------- */
            var video = document.getElementById("mainVideo");
            var title = document.getElementById("videoTitle");
            var desc = document.getElementById("videoDesc");
            var err = document.getElementById("playerError");
            var items = document.querySelectorAll("#playlist .playlist-item");

            if (video) {
                video.addEventListener("error", function () { if (video.error) { err.classList.add("show"); } });
                video.addEventListener("loadeddata", function () { err.classList.remove("show"); });
            }

            items.forEach(function (btn) {
                btn.addEventListener("click", function () {
                    items.forEach(function (b) { b.classList.remove("active"); });
                    btn.classList.add("active");
                    title.textContent = btn.dataset.title;
                    desc.textContent = btn.dataset.desc;
                    err.classList.remove("show");
                    video.pause();
                    video.poster = btn.dataset.poster;
                    video.querySelectorAll("source").forEach(function (s) { s.parentNode.removeChild(s); });
                    video.src = btn.dataset.src;
                    video.load();
                    var p = video.play();
                    if (p && p.catch) { p.catch(function () { }); }
                    video.scrollIntoView({ behavior: "smooth", block: "center" });
                });
            });

            /* ---------- Technique tabs ---------- */
            var tabBtns = document.querySelectorAll(".tab-btn");
            var panels = document.querySelectorAll(".tab-panel");

            tabBtns.forEach(function (btn) {
                btn.addEventListener("click", function () {
                    tabBtns.forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
                    panels.forEach(function (p) { p.classList.remove("active"); });
                    btn.classList.add("active");
                    btn.setAttribute("aria-selected", "true");
                    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
                });
            });

            /* ---------- Gear checklist (saved in localStorage when available) ---------- */
            var KEY = "alpineGuideGear";
            var boxes = document.querySelectorAll("#gearGrid input");
            var count = document.getElementById("gearCount");
            var fill = document.getElementById("gearFill");

            function update() {
                var done = 0, state = [];
                boxes.forEach(function (b) { if (b.checked) { done++; } state.push(b.checked); });
                count.textContent = done + " / " + boxes.length;
                fill.style.width = (done / boxes.length * 100) + "%";
                try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { }
            }

            try {
                var saved = JSON.parse(localStorage.getItem(KEY) || "[]");
                boxes.forEach(function (b, i) { b.checked = !!saved[i]; });
            } catch (e) { }

            boxes.forEach(function (b) { b.addEventListener("change", update); });
            document.getElementById("gearReset").addEventListener("click", function () {
                boxes.forEach(function (b) { b.checked = false; });
                update();
            });
            update();
        })();
    
})(window.__scopedDoc("page-guide"));
/* ===== inline (safety) ===== */
;(function(document){

        (function () {
            "use strict";
            var video = document.getElementById("sfMainVideo");
            var title = document.getElementById("sfVideoTitle");
            var desc = document.getElementById("sfVideoDesc");
            var err = document.getElementById("sfPlayerError");
            var items = document.querySelectorAll("#sfPlaylist .playlist-item");
            if (!video) { return; }

            video.addEventListener("error", function () { if (err && video.error) { err.classList.add("show"); } });
            video.addEventListener("loadeddata", function () { if (err) { err.classList.remove("show"); } });

            items.forEach(function (btn) {
                btn.addEventListener("click", function () {
                    items.forEach(function (b) { b.classList.remove("active"); });
                    btn.classList.add("active");
                    if (title) { title.textContent = btn.dataset.title; }
                    if (desc) { desc.textContent = btn.dataset.desc; }
                    if (err) { err.classList.remove("show"); }

                    video.pause();
                    video.poster = btn.dataset.poster;
                    // remove old <source> so it can't override the new video
                    var old = video.querySelectorAll("source");
                    old.forEach(function (s) { s.parentNode.removeChild(s); });
                    video.src = btn.dataset.src;
                    video.load();
                    var p = video.play();
                    if (p && p.catch) { p.catch(function () { }); }
                    video.scrollIntoView({ behavior: "smooth", block: "center" });
                });
            });
        })();
    
})(window.__scopedDoc("page-safety"));
/* ===== inline (clubs) ===== */
;(function(document){

// ===== Google Maps embed switcher =====
(function () {
    var frame = document.getElementById("clubMap");
    var list = document.getElementById("mapList");
    if (!frame || !list) return;
    function show(q) { frame.src = "https://maps.google.com/maps?q=" + encodeURIComponent(q) + "&output=embed"; }
    list.addEventListener("click", function (e) {
        var btn = e.target.closest(".map-btn");
        if (!btn) return;
        list.querySelectorAll(".map-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        if (btn.dataset.near) {
            if (!navigator.geolocation) { alert("Geolocation is not supported in this browser."); return; }
            navigator.geolocation.getCurrentPosition(function (p) {
                show("mountaineering clubs near " + p.coords.latitude + "," + p.coords.longitude);
            }, function (err) { alert(err && err.code === 1 ? "Location permission was denied. Please allow location access for this page." : "Could not get your location right now (GPS slow or off). Try again."); });
        } else {
            show(btn.dataset.q);
        }
    });
})();

})(window.__scopedDoc("page-clubs"));
/* ===== inline (contact) ===== */
;(function(document){


        const contactForm = document.getElementById("contactForm");

        contactForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const name = document.getElementById("fullName").value.trim();

            const formMessage = document.getElementById("formMessage");

            formMessage.textContent =
                "Thank you, " + name +
                "! Your message has been entered successfully.";

            formMessage.classList.add("success");

            contactForm.reset();

        });

    
})(window.__scopedDoc("page-contact"));
/* ===== visitor.js ===== */
;(function(){
// ================= VISITOR COUNTER (top right, beside logo) =================
(function () {
    var BASE_VISITORS = 1350;

    function updateVisitorCounter() {
        var count = BASE_VISITORS;
        try {
            var stored = localStorage.getItem("alpineVisitors");
            if (stored !== null) {
                var parsed = parseInt(stored, 10);
                count = (!isNaN(parsed) && parsed >= BASE_VISITORS) ? parsed : BASE_VISITORS;
            }

            // count one visit per browser session (page changes / refresh don't add more)
            if (!sessionStorage.getItem("alpineCounted")) {
                count = stored === null ? BASE_VISITORS : count + 1;
                localStorage.setItem("alpineVisitors", count);
                sessionStorage.setItem("alpineCounted", "1");
            }
        } catch (e) { /* storage blocked: show default */ }

        if (window.jQuery) {
            var $el = window.jQuery("#visitorCount");
            if ($el.length) {
                $el.text(count.toLocaleString()).hide().fadeIn(400);
            }
        } else {
            var el = document.getElementById("visitorCount");
            if (el) el.textContent = count.toLocaleString();
        }
    }

    if (window.jQuery) {
        window.jQuery(updateVisitorCounter);
    } else {
        updateVisitorCounter();
    }
})();

})();
/* ===== location.js ===== */
;(function(){
// ================= TICKER: date + time + location (HTML5 Geolocation) =================
(function () {
    // ---- build ticker ----
    var bar = document.createElement("div");
    bar.className = "ticker";
    bar.setAttribute("role", "marquee");

    var item =
        '<span class="ticker-item"><i class="fa-solid fa-calendar-days"></i> <b>Date:</b> <span class="tk-date"></span></span>' +
        '<span class="ticker-item"><i class="fa-solid fa-clock"></i> <b>Time:</b> <span class="tk-time"></span></span>' +
        '<span class="ticker-item"><i class="fa-solid fa-location-dot"></i> <b>Location:</b> <span class="tk-loc">Detecting location...</span></span>' +
        '<span class="ticker-item"><i class="fa-solid fa-mountain"></i> Alpine Ascents &mdash; Explore More. Climb Higher.</span>';

    // two identical tracks = seamless endless loop
    bar.innerHTML =
        '<div class="ticker-track">' + item + '</div>' +
        '<div class="ticker-track" aria-hidden="true">' + item + '</div>';
    document.body.appendChild(bar);

    function setAll(cls, text) {
        document.querySelectorAll("." + cls).forEach(function (n) { n.textContent = text; });
    }

    // ---- date & time (live) ----
    function tick() {
        var now = new Date();
        setAll("tk-date", now.toLocaleDateString("en-GB", {
            weekday: "long", day: "numeric", month: "long", year: "numeric"
        }));
        setAll("tk-time", now.toLocaleTimeString("en-GB"));
    }
    tick();
    setInterval(tick, 1000);

    // ---- location ----
    function tzFallback(prefix) {
        var tz = "";
        try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
        setAll("tk-loc", (prefix ? prefix + " " : "") + (tz ? tz.replace("_", " ") : "Unavailable"));
    }

    if (!("geolocation" in navigator)) { tzFallback(); return; }

    navigator.geolocation.getCurrentPosition(function (pos) {
        var lat = pos.coords.latitude, lon = pos.coords.longitude;
        var coords = lat.toFixed(3) + ", " + lon.toFixed(3);
        window.alpineUserPosition = { lat: lat, lon: lon };
        setAll("tk-loc", coords);

        // try to turn coordinates into a place name (falls back to coordinates)
        fetch("https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&lat=" + lat + "&lon=" + lon)
            .then(function (r) { return r.json(); })
            .then(function (d) {
                var a = d.address || {};
                var place = [a.city || a.town || a.village || a.county, a.state, a.country]
                    .filter(Boolean).join(", ");
                if (place) setAll("tk-loc", place + " (" + coords + ")");
            })
            .catch(function () {});
    }, function (err) {
        var why = err && err.code === 1 ? "Location permission denied, timezone:" :
                  err && err.code === 3 ? "Location slow (GPS timeout), timezone:" : "Location unavailable, timezone:";
        tzFallback(why);
    }, { enableHighAccuracy: false, timeout: 20000, maximumAge: 600000 });
})();

})();

/* ===== weather-extra.js ===== */
;(function(){
// Weather for any place (geocoding + 7-day forecast) and home-page mini weather. Open-Meteo, free, no key.
var CODE = function (c) { return c === 0 ? "Clear sky" : c <= 3 ? "Partly cloudy" : c === 45 || c === 48 ? "Fog" : c < 70 ? "Rain" : c < 80 ? "Snow" : c < 90 ? "Showers" : "Thunderstorm"; };
var ESC = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
function hhmm(off) { return new Date(Date.now() + off * 1000).toLocaleTimeString("en-GB", { timeZone: "UTC", hour: "2-digit", minute: "2-digit" }); }

(function () {
    var form = document.getElementById("placeForm"), out = document.getElementById("placeOut");
    if (!form || !out) return;
    var last = null, clockEl = null, off = 0;
    function show(name, lat, lon, others, note) {
        last = [name, lat, lon, others];
        out.innerHTML = '<div class="wx-status">Loading weather...</div>';
        fetch("https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon +
            "&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day" +
            "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&wind_speed_unit=kmh&forecast_days=7&timezone=auto", { cache: "no-store" })
            .then(function (r) { if (!r.ok) throw 0; return r.json(); })
            .then(function (d) {
                var c = d.current, x = d.daily; off = d.utc_offset_seconds || 0;
                var h = '<div class="wx-card"><h3>' + ESC(name) + '</h3><div class="wx-elev">Elevation ' + Math.round(d.elevation) + ' m</div>' +
                    '<div class="wx-local"><i class="fa-solid fa-clock"></i> Local time: <b id="placeClock">' + hhmm(off) + '</b> &middot; ' +
                    (c.is_day ? '<i class="fa-solid fa-sun"></i> Day' : '<i class="fa-solid fa-moon"></i> Night') + '</div>' +
                    '<div class="wx-temp">' + Math.round(c.temperature_2m) + '&deg;C</div>' +
                    '<div class="wx-row"><span>Sky</span><span>' + CODE(c.weather_code) + '</span></div>' +
                    '<div class="wx-row"><span>Feels like</span><span>' + Math.round(c.apparent_temperature) + '&deg;C</span></div>' +
                    '<div class="wx-row"><span>Humidity</span><span>' + c.relative_humidity_2m + '%</span></div>' +
                    '<div class="wx-row"><span>Wind</span><span>' + Math.round(c.wind_speed_10m) + ' km/h</span></div>' +
                    '<div class="fc-row">';
                for (var i = 0; i < x.time.length; i++) {
                    h += '<div class="fc-day"><b>' + new Date(x.time[i] + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric" }) + '</b>' +
                        CODE(x.weather_code[i]) + '<br>' + Math.round(x.temperature_2m_max[i]) + '&deg; / ' + Math.round(x.temperature_2m_min[i]) + '&deg;<br>Rain ' + (x.precipitation_probability_max[i] || 0) + '%</div>';
                }
                h += '</div>';
                if (others && others.length > 1) {
                    h += '<div class="chips">' + others.slice(1).map(function (o, k) {
                        return '<button type="button" class="chip" data-k="' + (k + 1) + '">' + ESC(o.label) + '</button>'; }).join("") + '</div>';
                }
                if (note) h += '<p class="plan-note">' + note + '</p>';
                out.innerHTML = h + '</div>';
                out.querySelectorAll(".chip").forEach(function (b) {
                    b.addEventListener("click", function () { var o = others[+b.getAttribute("data-k")]; show(o.label, o.lat, o.lon, others); });
                });
            })
            .catch(function () { out.innerHTML = '<div class="wx-status">Could not load weather. Check your internet and try again.</div>'; });
    }
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        var q = document.getElementById("placeInput").value.trim();
        if (!q) return;
        out.innerHTML = '<div class="wx-status">Searching...</div>';
        fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(q) + "&count=5&language=en&format=json")
            .then(function (r) { return r.json(); })
            .then(function (g) {
                if (!g.results || !g.results.length) { out.innerHTML = '<div class="wx-status">Place not found. Try another spelling.</div>'; return; }
                var o = g.results.map(function (r) {
                    return { label: [r.name, r.admin1, r.country].filter(Boolean).join(", "), lat: r.latitude, lon: r.longitude };
                });
                show(o[0].label, o[0].lat, o[0].lon, o);
            })
            .catch(function () { out.innerHTML = '<div class="wx-status">Search failed. Check your internet.</div>'; });
    });
    function approx(note) {
        fetch("https://get.geojs.io/v1/ip/geo.json")
            .then(function (r) { return r.json(); })
            .then(function (g) {
                if (!g || !g.latitude) throw 0;
                show((g.city || "Your area") + " (approximate, from your network)", g.latitude, g.longitude, null, note);
            })
            .catch(function () { out.innerHTML = '<div class="wx-status">' + note + ' Search your city above instead.</div>'; });
    }
    document.getElementById("myLoc").addEventListener("click", function () {
        if (!navigator.geolocation) { approx("Location is not supported in this browser."); return; }
        out.innerHTML = '<div class="wx-status">Getting your location (can take up to 20 seconds)...</div>';
        navigator.geolocation.getCurrentPosition(function (p) {
            show("Your location", p.coords.latitude.toFixed(3), p.coords.longitude.toFixed(3), null);
        }, function (err) {
            var note = err && err.code === 1 ? "Location permission is denied for this page (browser may ask again on every new address). Showing approximate weather instead."
                : err && err.code === 3 ? "GPS took too long to answer (try near a window or turn on High accuracy). Showing approximate weather instead."
                : "Your phone could not find its location (turn Location/GPS on). Showing approximate weather instead.";
            approx(note);
        }, { enableHighAccuracy: false, timeout: 20000, maximumAge: 600000 });
    });
    setInterval(function () { var el = document.getElementById("placeClock"); if (el) el.textContent = hhmm(off); }, 20000);
    setInterval(function () { if (last) show(last[0], last[1], last[2], last[3]); }, 10 * 60 * 1000);
})();

(function () {
    var box = document.getElementById("homeWx");
    if (!box) return;
    var P = [["Mount Everest", 27.9881, 86.925, 8849, "everest"], ["K2", 35.8825, 76.5133, 8611, "k2"], ["Mont Blanc", 45.8326, 6.8652, 4806, "mont-blanc"]];
    fetch("https://api.open-meteo.com/v1/forecast?latitude=" + P.map(function (p) { return p[1]; }).join(",") + "&longitude=" + P.map(function (p) { return p[2]; }).join(",") +
        "&elevation=" + P.map(function (p) { return p[3]; }).join(",") + "&current=temperature_2m,wind_speed_10m,weather_code&wind_speed_unit=kmh&timezone=auto", { cache: "no-store" })
        .then(function (r) { return r.json(); })
        .then(function (d) {
            if (!Array.isArray(d)) d = [d];
            box.innerHTML = P.map(function (p, i) {
                var c = d[i].current;
                return '<div class="col-12 col-md-4"><a href="#weather" class="wx-card" style="display:block"><h3>' + p[0] + '</h3><div class="wx-elev">' + p[3].toLocaleString() + ' m</div>' +
                    '<div class="wx-temp">' + Math.round(c.temperature_2m) + '&deg;C</div><div class="wx-row"><span>' + CODE(c.weather_code) + '</span><span>Wind ' + Math.round(c.wind_speed_10m) + ' km/h</span></div></a></div>';
            }).join("");
        })
        .catch(function () { box.innerHTML = '<div class="wx-status">Weather unavailable right now.</div>'; });
})();

})();
