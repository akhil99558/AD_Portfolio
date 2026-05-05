# Akhil Samsun Mende - Personal Portfolio 🚀

A bold, highly interactive, and fully dynamic personal portfolio website blending **Cyberpunk Neon** and **Brutalist Pastel** aesthetics. Built from the ground up using core web technologies to showcase work experience, projects, technical skills, and personal interests.

## 🌐 Live Demo
**[View Live on Vercel](#) *(Add deployed link here once live!)* **

## ✨ Features

- **Dynamic Data Rendering:** All content (blogs, projects, experience) is securely separated into `data.js`, allowing for seamless, code-free content updates.
- **Bento Box Grid Layout:** A sleek, asymmetric CSS grid for personal interests featuring hover-based grayscale transitions and sliding overlays.
- **Infinite Skills Marquee:** Dual, reverse-scrolling ticker tapes displaying a comprehensive list of technical skills.
- **Custom Blog Modals:** Clickable blog cards that open fully styled, glassmorphic reading modals with smooth slide-in animations and Escape-key dismissal.
- **Brutalist UI:** Uses skewed parallelogram structures, heavy drop shadows, and high-contrast color palettes for a memorable visual impact.
- **Animated Hero Title:** Shimmering gradient sweep across the name with a magenta brutalist drop-shadow.
- **Cyber Grid Overlay:** Subtle scan-line grid masked behind cyber-themed sections for added depth.
- **Scroll-Reveal Animations:** Sections, cards, and titles fade up as they enter the viewport (honours `prefers-reduced-motion`).
- **Carousel Indicators:** Click-to-jump dot navigation under each carousel with an animated active-pill.
- **Active Nav Scroll Spy:** The current section's nav link auto-highlights with an animated underline as you scroll.
- **Hero Scroll Indicator:** Animated mouse + wheel chevron prompting users to scroll on.
- **Mobile Hamburger Menu:** Slide-down panel with backdrop blur replaces the desktop nav on smaller screens; bars animate into an X.
- **Branded SVG Artwork:** Project and blog cards ship with hand-built SVG covers (cyberpunk + pastel themes) instead of placeholder stock images.
- **Accessibility Polish:** Universal `:focus-visible` ring, `aria-expanded`/`aria-controls` on the nav toggle, and dot indicators with `role="tablist"`.
- **Social Sharing Ready:** Open Graph and Twitter Card meta tags so links unfurl with a proper title, description, and preview image.
- **Fully Responsive:** Adapts flawlessly across desktops, tablets, and mobile devices.

## 🛠️ Technology Stack

- **HTML5:** Semantic and accessible page structure.
- **CSS3:** Advanced vanilla CSS utilizing Flexbox, CSS Grid, keyframe animations, pseudo-elements, and complex UI transforms. No CSS libraries were used.
- **JavaScript (Vanilla):** Event listeners, dynamic DOM manipulation, modal pop-ups, and carousel logic without any external dependencies or bloated frameworks.

## 🚀 Getting Started Locally

Running the project locally is incredibly simple. Since the project uses vanilla web technologies, there is no build step or package manager required.

1. Clone the repository:
   ```bash
   git clone https://github.com/akhil99558/AD_Portfolio.git
   ```
2. Navigate to the project directory:
   ```bash
   cd portfolio
   ```
3. Open `index.html` in your favorite web browser!

## 📂 Project Structure

```text
├── portfolio/
│   ├── data.js       # Centralized JSON-like data store for all portfolio content
│   ├── index.html    # Main structural layout
│   ├── script.js     # Presentation logic, carousels, modals, scroll spy, reveal observer
│   ├── style.css     # Thematic styling, brutalist layouts, and animations
│   ├── Resume.pdf    # Downloadable resume linked from the contact section
│   └── images/       # Local image assets — photos plus branded SVG covers for projects/blog
└── README.md
```

## 🧪 Recent Polish Pass

A focused round of UI/UX, accessibility, and SEO upgrades:

- **Hero & Theme Effects** — shimmer gradient on the hero title, masked cyber grid overlay, animated scroll-down indicator.
- **Navigation** — mobile hamburger menu, animated underline, active-link scroll spy (IntersectionObserver), `:focus-visible` rings.
- **Carousels** — click-to-jump dot indicators with active-pill state, replaced fragile `setTimeout` slide positioning with `requestAnimationFrame`.
- **Modal** — fade-in + slide-scale entrance, `Escape` key to close, fixed close-button visibility (was rendering black-on-black outside themed scope).
- **Reveal-on-Scroll** — fade-up animations applied to titles, cards, carousels, marquees, and the contact card; respects `prefers-reduced-motion`.
- **Content** — replaced all `picsum.photos` placeholders with branded local SVG covers (5 projects, 4 blog posts, 1 interest tile); resume button now points to a local `Resume.pdf`.
- **SEO / Social** — rewrote the page description, added Open Graph and Twitter Card meta, plus `theme-color` and `author` tags.
- **Hardening** — added `rel="noopener"` to all external links, removed ~60 lines of dead CSS for a contact form that no longer exists.

## 📫 Contact

- **LinkedIn**: [Akhil Samsun Mende](https://www.linkedin.com/in/akhil-mende-b9a584136/)
- **GitHub**: [@akhil99558](https://github.com/akhil99558)
- **Email**: akhilsamsunmende@gmail.com

---

<sub>UI/UX polish pass co-authored with 🤖 [Claude Code](https://claude.com/claude-code) (Opus 4.7).</sub>
