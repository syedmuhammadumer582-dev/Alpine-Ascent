<div align="center">

# ⛰️ Alpine Ascents

### A modern, responsive mountaineering information portal

*Explore more. Climb higher.*

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Open_Website-e0a325?style=for-the-badge)](https://syed-muhammad-umer-alpine-ascents.netlify.app/)
[![Netlify](https://img.shields.io/badge/Hosted_on-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://www.netlify.com/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=flat-square&logo=bootstrap&logoColor=white)
![jQuery](https://img.shields.io/badge/jQuery-0769AD?style=flat-square&logo=jquery&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)

<br>

<img src="ss/readme-01-home.jpg" alt="Alpine Ascents home page" width="100%">

</div>

---

## 📑 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [APIs and Services](#-apis-and-services)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Deployment](#-deployment)
- [Requirements Covered](#-requirements-covered)
- [Responsive Design](#-responsive-design)
- [Author](#-author)

---

## 🏔️ About the Project

**Alpine Ascents** is a mountaineering information website for people who love mountains, climbing and outdoor adventure. It teaches how climbing works, how to stay safe at altitude, and shares the history of the world's most famous peaks.

The website is built as a **Single-Page Application (SPA)**. Everything lives in one `index.html` file, and a small hash router shows exactly one of the **11 views** at a time with a smooth fade effect. There is **no database and no build step**, so the project can be opened directly or hosted on any static host.

It was developed as an academic **eProject** with plain HTML, CSS, JavaScript, Bootstrap and jQuery.

---

## ✨ Features

### 🧭 Eleven views in one page

| View | What it contains |
|------|------------------|
| 🏠 **Home** | Rotating full-screen mountain banner, famous destinations, why choose us, live summit weather |
| ℹ️ **About** | Our story, history of mountaineering, mission and vision |
| 🧗 **Guide** | Video masterclass with playlist, 6 expedition phases, climbing steps, core techniques (tabs), climbing styles, sheltering, gear checklist, FAQ |
| 🛟 **Safety** | 6 major hazards, altitude illness table (AMS, HAPE, HACE), safety rules, Ten Essentials checklist, 5-step emergency plan, Do's and Don'ts |
| 🏆 **Records** | The six highest peaks with height, first ascent and rank, timeline of achievements, documentaries |
| 👥 **Clubs** | Six club types, club locations on Google Maps, "Clubs near me", success stories, membership interest form |
| 🖼️ **Gallery** | Mountain photo grid with a detail pop-up for every mountain |
| 📰 **News** | Nine mountain history stories with pop-ups, topic filters, live mountain-only headlines, mountain films player |
| ⛅ **Weather** | Weather for any place, "My location", live summit weather for nine famous peaks with a 7-day forecast |
| 🧮 **Tools** | Altitude Sickness Checker and a week-by-week Training Planner |
| ✉️ **Contact** | Contact cards and a validated message form |

### 🔧 Features on every view

- **Fixed navbar** with hover and active colour effects, and a **visitor counter** (animated with jQuery) beside the logo
- **Scrolling bottom ticker** with the current date, live time and the visitor's location (HTML5 Geolocation)
- **Instant site search** that searches all sections (press `/` to open it)
- **AI Mountaineering Assistant** (Google Gemini) with chat history, streaming answers, and copy, like and read-aloud buttons
- **Smooth section transitions**, scroll-reveal animations and a glass-style dark theme
- **Fully responsive** layout for phones, tablets, laptops and projector screens
- **Image fallback** script, so a broken online picture is replaced by a local one

---

## 📸 Screenshots

<table>
  <tr>
    <td width="50%"><img src="ss/readme-02-guide.jpg" alt="Guide - video masterclass"><br><sub><b>Guide</b> - video masterclass and playlist</sub></td>
    <td width="50%"><img src="ss/readme-03-safety.jpg" alt="Safety - mountain hazards"><br><sub><b>Safety</b> - major mountain hazards</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="ss/readme-04-records.jpg" alt="Records - highest mountains"><br><sub><b>Records</b> - the six highest mountains</sub></td>
    <td width="50%"><img src="ss/readme-05-clubs.jpg" alt="Clubs"><br><sub><b>Clubs</b> - find your kind of adventure</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="ss/readme-06-news.jpg" alt="News - mountain stories"><br><sub><b>News</b> - mountain stories with topic filters</sub></td>
    <td width="50%"><img src="ss/readme-07-story-popup.jpg" alt="News - story pop-up"><br><sub><b>Story pop-up</b> - the full history of a mountain</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="ss/readme-08-tools.jpg" alt="Tools - training planner"><br><sub><b>Tools</b> - altitude checker and training planner</sub></td>
    <td width="50%"><img src="ss/readme-09-gallery.jpg" alt="Gallery pop-up"><br><sub><b>Gallery</b> - photograph details pop-up</sub></td>
  </tr>
</table>

### 📱 Mobile view

<p align="center">
  <img src="ss/readme-10-mobile.jpg" alt="Mobile view of Alpine Ascents" width="85%">
</p>

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Structure** | HTML5 (semantic, single `index.html`) |
| **Styling** | CSS3 (custom properties, flexbox, grid, glassmorphism), Bootstrap 5.3.3 (grid and utilities) |
| **Scripting** | Vanilla JavaScript (ES6), jQuery 3.7.1 |
| **Icons and fonts** | Font Awesome 6.5.2, Google Fonts (Montserrat, Playfair Display) |
| **Hosting** | Netlify (static hosting and one serverless function) |
| **AI** | Google Gemini API |

---

## 🌐 APIs and Services

| Service | Used for |
|---------|----------|
| [Open-Meteo](https://open-meteo.com/) | Weather forecast and place search (no API key needed) |
| Google News RSS (via rss2json) | Live headlines, filtered to mountain topics |
| Google Maps embed | Club locations |
| Browser Geolocation API | Ticker location and "Clubs near me" |
| Google Gemini API | AI Mountaineering Assistant |
| Netlify Function (`netlify/functions/chat.js`) | Optional proxy that keeps the Gemini key on the server |

---

## 📂 Project Structure

```text
Alpine-Ascent/
├── index.html              # The single page that holds all 11 views
├── css/
│   ├── site.css            # Main styles and responsive rules
│   ├── chatbot.css         # AI assistant widget
│   └── search.css          # Search panel
├── js/
│   ├── spa.js              # Hash router, section fade, scroll reveal
│   ├── site.js             # Features: ticker, visitor counter, weather, news, tools, clubs, forms
│   ├── search.js           # Site search
│   ├── search-index.js     # Search data
│   ├── chatbot.js          # AI assistant
│   └── imgfix.js           # Image fallback
├── netlify/
│   └── functions/chat.js   # Optional Gemini proxy
├── images/                 # Pictures used by the site
├── videos/                 # Short mountain videos for the players
└── ss/                     # Screenshots
```

---

## 🚀 Getting Started

No installation or build step is required.

```bash
# 1. Clone the repository
git clone https://github.com/syedmuhammadumer582-dev/Alpine-Ascent.git

# 2. Open the folder
cd Alpine-Ascent

# 3. Start a small local server (recommended)
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.
You can also use the **Live Server** extension in VS Code, or simply double-click `index.html`.

### 🔑 Gemini API key (for the AI assistant)

The assistant needs your own Google Gemini API key. **Never commit a real key to a public repository.**

- **Option A (simple):** put your key in `js/chatbot.js` on your own machine only.
- **Option B (safer):** deploy to Netlify, add an environment variable named `GEMINI_API_KEY`, and let the assistant use the serverless function in `netlify/functions/chat.js`, so the key never reaches the browser.

Get a free key from [Google AI Studio](https://aistudio.google.com/).

---

## ☁️ Deployment

The site is deployed on **Netlify**:

1. Sign in to [Netlify](https://www.netlify.com/).
2. Drag the project folder into **Add new site → Deploy manually**, or connect this GitHub repository for automatic deploys.
3. (Optional) Add the `GEMINI_API_KEY` environment variable for the serverless function.

---

## ✅ Requirements Covered

| Requirement | Where |
|-------------|-------|
| Detailed information about mountaineering | About, Guide |
| History, types and styles, techniques, sheltering, hazards | About, Guide, Safety |
| Records | Records |
| Clubs with location (Google Maps) and success stories | Clubs |
| Gallery with pictures and videos | Gallery, video players in Guide, Safety and News |
| Latest developments in the field | News |
| General guidelines | Safety (Do's and Don'ts, Essential Rules) |
| Hyperlinked menu and images | Navbar and every view |
| Scrolling ticker with date, time and location (HTML5) | Bottom ticker |
| Visitor count at the top right beside the logo | Navbar |
| Menu colour change on hover and after click | Navbar |
| Fade in / fade out | View transitions, jQuery effects |

---

## 📱 Responsive Design

The layout was tested from small phones to large projector screens (320 px to 2560 px wide). The navbar becomes a hamburger menu on small screens, cards stack into one column, and every section keeps its spacing without horizontal scrolling.

---

## 👤 Author

**Syed Muhammad Umer Chishti**

- GitHub: [@syedmuhammadumer582-dev](https://github.com/syedmuhammadumer582-dev)
- Email: [syedumer.digital@gmail.com](mailto:syedumer.digital@gmail.com)

---

## 🙏 Acknowledgements

[Open-Meteo](https://open-meteo.com/) · [Bootstrap](https://getbootstrap.com/) · [jQuery](https://jquery.com/) · [Font Awesome](https://fontawesome.com/) · [Google Fonts](https://fonts.google.com/) · [Netlify](https://www.netlify.com/) · [Google Gemini](https://ai.google.dev/)

Pictures and videos are used for educational purposes only.

<div align="center">

**⛰️ Climb smart. Come back home. ⛰️**

</div>
