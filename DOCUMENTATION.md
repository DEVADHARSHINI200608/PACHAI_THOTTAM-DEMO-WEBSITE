# 📄 PACHAI THOTTAM NURSERY — WEBSITE DOCUMENTATION
### Tech Stack, Concepts Used & Where They Are Applied
> Written for Interview / Presentation Reference

---

## 🧱 1. PROJECT STRUCTURE

```
WEBSITE1/
├── index.html              ← Entry point HTML page
├── vite.config.js          ← Vite build configuration
├── package.json            ← Project dependencies list
├── src/
│   ├── main.jsx            ← React app entry (mounts App into index.html)
│   ├── App.jsx             ← ENTIRE website lives here (components + styles)
│   └── index.css           ← Global base CSS reset
└── public/
    └── images/             ← All plant images served statically
```

---

## 🛠️ 2. TECH STACK

| Technology        | Version | Purpose                              |
|-------------------|---------|--------------------------------------|
| **React**         | 18      | UI component library                 |
| **Vite**          | 5.4     | Development server + build tool      |
| **Lucide React**  | latest  | Icon library (leaf, phone, star etc) |
| **Vanilla CSS**   | —       | All styling (inside JSX style tag)   |
| **HTML5**         | —       | Base page structure (index.html)     |
| **JavaScript ES6+**| —      | All logic and interactivity          |

---

## ⚛️ 3. REACT CONCEPTS USED & WHERE

### 3.1 `useState` — State Management
**What it does:** Stores values that change over time. When state changes, the component re-renders automatically.

**Where used in the website:**

| State Variable | Component     | What it controls                           |
|----------------|---------------|--------------------------------------------|
| `menuOpen`     | `App`         | Opens / closes mobile hamburger menu       |
| `form`         | `App`         | Stores name, phone, message in contact form|
| `sent`         | `App`         | Shows "Message sent!" after form submit    |
| `angle`        | `DisplayRack` | Tracks which plant is in front of 3D rack  |

---

### 3.2 `useRef` — Direct DOM Reference (No Re-render)
**What it does:** Holds a reference to a real HTML element. Changes to refs do **NOT** cause re-renders — used for performance-critical animations.

**Where used in the website:**

| Ref Name       | Component        | Why it's used                                       |
|----------------|------------------|-----------------------------------------------------|
| `barRef`       | `ScrollProgress` | Directly updates green bar width — no useState needed |
| `ref`          | `TiltCard`       | Changes `transform` style on mouse move — no setState|
| `sceneRef`     | `HeroPlant`      | Gets element size for mouse position calculation    |
| `orbRef`       | `HeroPlant`      | Moves glow orb directly via `style.transform`       |
| `imgWrapRef`   | `HeroPlant`      | Tilts plant image directly via `style.transform`    |
| `rafRef`       | `TiltCard` + `HeroPlant` | Stores `requestAnimationFrame` ID to cancel it |

---

### 3.3 `useCallback` — Memoized Functions
**What it does:** Prevents a function from being re-created on every render. Saves memory and avoids unnecessary child re-renders.

**Where used in the website:**

| Function      | Component   | Why memoized                                         |
|---------------|-------------|------------------------------------------------------|
| `handleMove`  | `TiltCard`  | Mouse move fires 60+ times/sec — must not recreate function each time |
| `handleLeave` | `TiltCard`  | Reset tilt on mouse leave — same reason              |
| `handleMove`  | `HeroPlant` | Hero parallax — high-frequency mouse event           |
| `handleLeave` | `HeroPlant` | Reset hero image tilt on mouse leave                 |

---

### 3.4 `useEffect` — Side Effects (Run code after render)
**What it does:** Runs code AFTER the component renders. Used for DOM setup, event listeners, and cleanup.

**Where used in the website:**

| Location              | What it does                                              |
|-----------------------|-----------------------------------------------------------|
| `useScrollReveal` hook| Sets up `IntersectionObserver` → adds `.visible` class when element enters screen |
| `ScrollProgress`      | Adds `scroll` event listener → updates green progress bar |
| Cleanup `return`      | Both useEffects remove listeners on unmount → prevents memory leaks |

---

### 3.5 Custom Hook — `useScrollReveal`
**What it does:** A reusable function (custom hook) that encapsulates scroll animation logic.

**How it works step by step:**
1. Creates an `IntersectionObserver`
2. Watches a list of elements (refs passed from parent)
3. When element enters viewport → adds CSS class `visible`
4. `visible` triggers CSS transition: `opacity 0 → 1`, `translateY(40px) → 0`

**Used on:** Hero, Categories, Display Rack, Gallery, Process, Testimonials, Contact — every section!

---

## 🎨 4. CSS TECHNIQUES USED

### 4.1 CSS Custom Properties (Variables)
**What:** Define design tokens once, reuse everywhere. Change one value = changes whole site.
```css
--bg-deep: #050E08;       ← darkest background
--fern: #4CAF7D;          ← main green brand color
--sand: #F0E6C8;          ← cream/beige heading text
--glass: rgba(...)        ← frosted glass card background
```
**Where:** Used in navbar, cards, buttons, all section backgrounds.

---

### 4.2 Glassmorphism
**What:** "Frosted glass" look — semi-transparent background with blur.
```css
background: rgba(255, 255, 255, 0.04);
backdrop-filter: blur(16px);
border: 1px solid rgba(255, 255, 255, 0.06);
```
**Where used on the site:**
- Navbar (glass blur background on scroll)
- Category cards (Plants for Every Corner)
- Hero stat boxes (3 green numbers)
- Process step cards (How We Work)
- Testimonial review cards

---

### 4.3 3D CSS Transforms
**What:** Real depth and 3D rotation using CSS `perspective`.
```css
perspective: 900px;
transform: rotateX(Xdeg) rotateY(Ydeg) translateZ(14px);
```
**Where used:**
- `TiltCard` — every category card tilts in 3D when you hover your mouse
- `DisplayRack` — plants arranged in a circle using `rotateY` + `translateZ`
- `HeroPlant` — hero image tilts gently with mouse movement

---

### 4.4 CSS Animations — `@keyframes`
**What:** Define smooth, looping or one-time CSS animations.

| Animation Name | What it does                        | Where visible                   |
|----------------|-------------------------------------|----------------------------------|
| `float`        | Elements bob up and down softly     | Particle field floating dots    |
| `pulse`        | Green dot pulses in and out         | Eyebrow badge green dot         |
| `spin-slow`    | Slow continuous rotation            | 3 rings around the hero image   |
| `badge-float`  | Badge gently floats up and down     | "Since 2009" hero badge         |
| `spin`         | Rack auto-rotates slowly            | 3D plant display rack           |

---

### 4.5 Scroll Reveal — Fade-in on Scroll
**What:** Elements start invisible and below their position. When user scrolls to them, they fade in smoothly.
```css
.reveal        { opacity: 0; transform: translateY(40px); transition: 0.7s; }
.reveal.visible{ opacity: 1; transform: translateY(0); }
```
**Where:** Every single section on the page — triggered by `IntersectionObserver` in `useScrollReveal`.

---

### 4.6 Responsive Design — Mobile + Desktop
**What:** Website layout adapts to screen size using `@media` queries.
**Where applied:**
- Navbar collapses to hamburger icon on mobile
- Hero section stacks vertically on mobile (text + image one below other)
- Category cards grid reduces to 2 or 1 column
- Gallery masonry grid adjusts columns

---

## 🌐 5. BROWSER APIs USED

### 5.1 `IntersectionObserver`
**What:** A browser-native API that watches when elements enter or exit the visible screen area.
**Why better than scroll event:** Runs off the main thread → doesn't block the page.
**Used in:** `useScrollReveal` hook — triggers CSS animations section by section as user scrolls.

---

### 5.2 `requestAnimationFrame` (RAF)
**What:** Runs code synchronized with the browser's screen refresh (60fps). Smoother than `setTimeout`.
**Used in:** `TiltCard` and `HeroPlant` mouse move handlers.

**How it throttles:**
```js
if (rafRef.current) return;  // skip if frame already queued
rafRef.current = requestAnimationFrame(() => {
  rafRef.current = null;     // reset when frame is done
  // update DOM here
});
```
This ensures at most ONE DOM update per screen frame — prevents freezing.

---

### 5.3 Passive Event Listeners
**What:** `{ passive: true }` flag tells the browser "this listener won't block scrolling". Browser scrolls immediately without waiting for JavaScript.
**Used in:** `ScrollProgress` and `useScrollReveal` scroll/intersection callbacks.

---

## 📦 6. THIRD-PARTY LIBRARY — Lucide React

**What:** A library of 1000+ clean SVG icons as React components.
**Install command:** `npm install lucide-react`
**Usage:** `import { Leaf, Phone } from "lucide-react"` then `<Leaf size={24} color="#4CAF7D" />`

| Icon Used       | Where on the website                      |
|-----------------|-------------------------------------------|
| `Leaf`          | Indoor Plants card + Display Rack         |
| `Flower2`       | Flowering Plants card + Marigold/Hibiscus |
| `Sprout`        | Fruit & Veg Saplings card + Curry Leaf    |
| `TreePine`      | Landscaping & Trees card + Neem           |
| `Phone`         | Navbar Call Now button + Contact section  |
| `MessageCircle` | Floating WhatsApp button                  |
| `MapPin`        | Contact section — address line            |
| `Mail`          | Contact section — email line              |
| `Clock`         | Contact section — opening hours           |
| `Truck`         | Why Choose Us — delivery feature          |
| `ShieldCheck`   | Why Choose Us — quality guarantee         |
| `Star`          | Testimonial star ratings                  |
| `ChevronLeft`   | Display rack left rotate button           |
| `ChevronRight`  | Display rack right rotate button          |
| `Menu`          | Mobile hamburger open icon                |
| `X`             | Mobile menu close icon                    |
| `Send`          | Contact form submit button                |
| `ImageIcon`     | Placeholder for empty image slots         |

---

## 🖼️ 7. IMAGE SYSTEM — How It Works

All images stored in `/public/images/` folder.
Vite serves `public/` folder as **static files** — no import needed, access by path directly.

| Image File              | Where it appears on site                  |
|-------------------------|-------------------------------------------|
| `hero_plant.png`        | Hero section — large circular featured image |
| `indoor_plants.png`     | Indoor Plants — category card             |
| `flowering_plants.png`  | Flowering Plants — category card          |
| `vegetable_plants.png`  | Fruit & Veg Saplings — category card      |
| `landscaping_trees.png` | Landscaping & Trees — category card       |
| `money_plant.jpg`       | 3D Display Rack — Money Plant             |
| `hibiscus.jpg`          | 3D Display Rack — Hibiscus                |
| `curry_leaf.jpg`        | 3D Display Rack — Curry Leaf              |
| `neem_sapling.jpg`      | 3D Display Rack — Neem Sapling            |
| `marigold.jpg`          | 3D Display Rack — Marigold                |
| `snake_plant.jpg`       | 3D Display Rack — Snake Plant             |
| `nr1.jpg` → `nr6.avif`  | Gallery section — 6 nursery photos        |

---

## 🏗️ 8. COMPONENTS — Full List

| Component Name  | What it renders                                          |
|-----------------|----------------------------------------------------------|
| `App`           | Root component — holds all state, renders full page      |
| `NavBar`        | Top navigation bar — logo, menu links, Call Now button   |
| `HeroPlant`     | Hero section right side — circular image + parallax rings|
| `DisplayRack`   | 3D spinning carousel of 6 plant items                    |
| `TiltCard`      | Wrapper — adds 3D mouse-tilt effect to any child element |
| `PlantImage`    | Smart image — shows photo if available, else placeholder |
| `ParticleField` | 18 floating ambient particle dots in hero background     |
| `ScrollProgress`| Thin green progress bar at very top showing scroll %     |

---

## ⚡ 9. PERFORMANCE PROBLEMS FOUND & FIXED

| Problem Identified                     | Fix Applied                                      |
|----------------------------------------|--------------------------------------------------|
| Particles regenerated with `Math.random()` every render | Moved `PARTICLES` array outside component — created once at module load |
| `TiltCard` calling `setState` on every mouse pixel | Replaced with `useRef` + direct `element.style.transform` — zero re-renders |
| `ScrollProgress` calling `setProgress()` 60 times/sec | Uses `barRef.current.style.width` directly — bypasses React entirely |
| `HeroPlant` re-rendered on every mouse move | Converted all state to refs — RAF-throttled direct DOM updates |
| `scrollY` state in `App` re-rendering whole page | Removed entirely — not needed after refactor |
| Multiple RAF frames queued per mouse event | `if (rafRef.current) return` guard — max 1 frame per screen refresh |

---

## 🌍 10. PAGE LOAD FLOW (How the site starts)

```
1. Browser loads index.html
         ↓
2. Vite serves → browser loads src/main.jsx
         ↓
3. main.jsx renders <App /> into <div id="root">
         ↓
4. App component renders the full page:
   ├── <style> tag       → ALL CSS embedded
   ├── <ScrollProgress>  → Green progress bar
   ├── <NavBar>          → Navigation header
   ├── Hero Section      → HeroPlant + ParticleField + text + 3 stat boxes
   ├── Categories Section → 4 TiltCards with plant images
   ├── Display Rack      → 3D rotating 6-plant carousel
   ├── Gallery           → 6 nursery photos (nr1–nr6)
   ├── Process Section   → 4 step "How We Work" cards
   ├── Testimonials      → Customer review cards with stars
   └── Contact Section   → Form + map placeholder + contact details
         ↓
5. useScrollReveal hook activates → IntersectionObserver watches all sections
         ↓
6. User scrolls → elements enter viewport → .visible class added → CSS animates them in
```

---

## 🎯 11. KEY INTERVIEW TALKING POINTS

**Q: "Why Vite instead of Create React App?"**
> Vite is 10–100x faster. Uses ES native modules in development — no bundling needed. Hot Module Reload (HMR) updates in under 100ms.

**Q: "Why useRef instead of useState for animations?"**
> useState causes React to re-render the entire component. On mouse move (60+ events/sec), that freezes the browser. useRef + direct `element.style` bypasses React completely — zero overhead.

**Q: "What is IntersectionObserver and why use it?"**
> A browser API that notifies when an element enters/exits the viewport. It runs off the main thread so it never blocks scrolling. Better than using a scroll event + manual position calculations.

**Q: "What is requestAnimationFrame?"**
> Browser API that runs code right before the next screen repaint (~every 16ms at 60fps). Throttling mouse events with RAF means we update the DOM at most once per frame — prevents layout thrashing and browser freeze.

**Q: "How does the 3D tilt card work?"**
> On `mousemove`, we calculate cursor position relative to the card center (0 to 1 range, 0.5 = center). Subtract 0.5 to get -0.5 to +0.5. Multiply by max tilt angle. Apply as `rotateX()` and `rotateY()` CSS transforms.

**Q: "What is glassmorphism?"**
> A UI design trend using frosted glass effect: semi-transparent dark background + `backdrop-filter: blur()` + thin translucent border. Creates depth and modern premium feel.

**Q: "How are images served?"**
> Images are in the `public/images/` folder. Vite serves `public/` as static files. No import needed in code — just reference `/images/filename.jpg`. This makes it easy for clients to replace images without touching code.

---

*📁 File: DOCUMENTATION.md*
*📍 Project: Pachai Thottam Nursery Website*
*🛠️ Built with: React 18 + Vite 5.4 + Lucide React + Vanilla CSS*
*📅 Year: 2026*
