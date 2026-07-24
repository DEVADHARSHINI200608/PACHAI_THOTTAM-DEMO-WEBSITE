import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  Clock,
  Leaf,
  Flower2,
  TreePine,
  Sprout,
  Truck,
  ShieldCheck,
  Star,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Send,
  ImageIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  DATA                                                                */
/* ------------------------------------------------------------------ */

const CATEGORIES = [
  {
    icon: Leaf,
    title: "Indoor Plants",
    desc: "Money plants, snake plants, ZZ plants and more for your home and office corners.",
    tint: "#4CAF7D",
    glow: "rgba(76,175,125,0.35)",
    imgSrc: "/images/indoor_plants.png",
    imgAlt: "Indoor Plants at Pachai Thottam",
  },
  {
    icon: Flower2,
    title: "Flowering Plants",
    desc: "Hibiscus, jasmine, marigold and seasonal bloomers that keep the garden colourful.",
    tint: "#E8724A",
    glow: "rgba(232,114,74,0.35)",
    imgSrc: "/images/flowering_plants.png",
    imgAlt: "Flowering Plants at Pachai Thottam",
  },
  {
    icon: Sprout,
    title: "Fruit & Veg Saplings",
    desc: "Mango, guava, curry leaf and kitchen-garden saplings raised from healthy stock.",
    tint: "#A3C26B",
    glow: "rgba(163,194,107,0.35)",
    imgSrc: "/images/vegetable_plants.png",
    imgAlt: "Fruit and Vegetable Saplings",
  },
  {
    icon: TreePine,
    title: "Landscaping & Trees",
    desc: "Avenue trees, hedge plants and full landscaping consultation for plots and terraces.",
    tint: "#2E7D5E",
    glow: "rgba(46,125,94,0.35)",
    imgSrc: "/images/landscaping_trees.png",
    imgAlt: "Landscaping Trees",
  },
];

const CAROUSEL_ITEMS = [
  { icon: Leaf,     name: "Money Plant",  tint: "#4CAF7D", imgSrc: "/images/money_plant.jpg" },
  { icon: Flower2,  name: "Hibiscus",     tint: "#E8724A", imgSrc: "/images/hibiscus.jpg" },
  { icon: Sprout,   name: "Curry Leaf",   tint: "#A3C26B", imgSrc: "/images/curry_leaf.jpg" },
  { icon: TreePine, name: "Neem Sapling", tint: "#2E7D5E", imgSrc: "/images/neem_sapling.jpg" },
  { icon: Flower2,  name: "Marigold",     tint: "#D9A441", imgSrc: "/images/marigold.jpg" },
  { icon: Leaf,     name: "Snake Plant",  tint: "#3F7A58", imgSrc: "/images/snake_plant.jpg" },
];

const PROCESS = [
  { step: "01", title: "Sourced", desc: "Healthy stock picked from trusted growers around Tamil Nadu.", emoji: "🌱" },
  { step: "02", title: "Nurtured", desc: "Weeks of careful watering, feeding and shade in our own beds.", emoji: "💧" },
  { step: "03", title: "Checked", desc: "Every plant inspected for roots, leaves and pests before it leaves.", emoji: "🔍" },
  { step: "04", title: "Delivered", desc: "Packed with care and handed to you, at the nursery or your door.", emoji: "🚚" },
];

const TESTIMONIALS = [
  {
    name: "Priya R.",
    area: "Anna Nagar",
    text: "Ordered five indoor plants for my new flat, all of them are thriving two months on. Great advice on which ones need less light.",
  },
  {
    name: "Karthik S.",
    area: "Velachery",
    text: "They landscaped our terrace garden end to end. Punctual team, fair pricing, and the plants were clearly well looked after.",
  },
  {
    name: "Meena D.",
    area: "Adyar",
    text: "Called to ask about curry leaf saplings, they held two aside for me and had them ready by evening. Very friendly staff.",
  },
];

/* ------------------------------------------------------------------ */
/*  SCROLL ANIMATION HOOK                                               */
/* ------------------------------------------------------------------ */

function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ------------------------------------------------------------------ */
/*  PARTICLE FIELD — static data outside component to avoid regeneration */
/* ------------------------------------------------------------------ */

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: (i * 17 + 5) % 100,
  y: (i * 23 + 8) % 100,
  size: 3 + (i % 4) * 2,
  dur: 7 + (i % 5) * 2,
  delay: (i % 7) * 1.2,
  opacity: 0.06 + (i % 3) * 0.04,
}));

function ParticleField() {
  return (
    <div className="particle-field" aria-hidden="true">
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  IMAGE SLOT — swap imgSrc when you have real photos                  */
/* ------------------------------------------------------------------ */

function PlantImage({ src, alt, className = "", style = {} }) {
  if (src) {
    return <img src={src} alt={alt} className={`plant-img ${className}`} style={style} />;
  }
  return (
    <div className={`img-slot ${className}`} style={style} aria-label={alt}>
      <ImageIcon size={32} strokeWidth={1.2} />
      <span>{alt}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  3D TILT CARD                                                        */
/* ------------------------------------------------------------------ */

function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const rafRef = useRef(null);

  const handleMove = useCallback((e) => {
    if (rafRef.current) return; // throttle to one RAF per frame
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rY = (x - 0.5) * 20;
      const rX = (0.5 - y) * 20;
      el.style.transform = `perspective(900px) rotateX(${rX}deg) rotateY(${rY}deg) translateZ(14px)`;
      el.style.boxShadow = `${-rY * 0.5}px ${rX * 0.5}px 36px rgba(0,0,0,0.35)`;
    });
  }, []);

  const handleLeave = useCallback(() => {
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateZ(0)";
    el.style.boxShadow = "";
  }, []);

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  3D DISPLAY RACK                                                      */
/* ------------------------------------------------------------------ */

function DisplayRack() {
  const count = CAROUSEL_ITEMS.length;
  const [angle, setAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const step = 360 / count;
  const radius = 270;

  const rotate = (dir) => setAngle((a) => a + dir * step);

  return (
    <div className="rack-wrap">
      <div className="rack-scene">
        <div
          className="rack-ring"
          style={{ transform: `translateZ(-${radius}px) rotateY(${angle}deg)` }}
        >
          {CAROUSEL_ITEMS.map((item, i) => {
            const Icon = item.icon;
            const itemAngle = i * step;
            return (
              <div
                key={item.name}
                className="rack-item"
                style={{ transform: `rotateY(${itemAngle}deg) translateZ(${radius}px)` }}
              >
                {item.imgSrc ? (
                  <img src={item.imgSrc} alt={item.name} className="rack-img" />
                ) : (
                  <div className="rack-pot" style={{ background: `linear-gradient(145deg, ${item.tint}, ${item.tint}99)` }}>
                    <Icon size={44} color="#fff" strokeWidth={1.4} />
                  </div>
                )}
                <span className="rack-label">{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="rack-controls">
        <button aria-label="Rotate rack left" onClick={() => rotate(-1)}>
          <ChevronLeft size={20} />
        </button>
        <span className="rack-hint">✦ spin the display rack ✦</span>
        <button aria-label="Rotate rack right" onClick={() => rotate(1)}>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO 3D PLANT — cursor parallax + layered depth                    */
/* ------------------------------------------------------------------ */

function HeroPlant() {
  const sceneRef = useRef(null);
  const orbRef   = useRef(null);
  const imgWrapRef = useRef(null);
  const rafRef   = useRef(null);

  const handleMove = useCallback((e) => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = sceneRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      if (orbRef.current)    orbRef.current.style.transform    = `translate3d(${x * -22}px, ${y * -14}px, 0)`;
      if (imgWrapRef.current) imgWrapRef.current.style.transform = `translate3d(${x * 12}px, ${y * 8}px, 0) rotateX(${y * -6}deg) rotateY(${x * 6}deg)`;
    });
  }, []);

  const handleLeave = useCallback(() => {
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    if (orbRef.current)     orbRef.current.style.transform     = "translate3d(0,0,0)";
    if (imgWrapRef.current) imgWrapRef.current.style.transform  = "translate3d(0,0,0) rotateX(0) rotateY(0)";
  }, []);

  return (
    <div className="hero-scene" ref={sceneRef} onMouseMove={handleMove} onMouseLeave={handleLeave}>
      {/* Glow orb behind image */}
      <div ref={orbRef} className="hero-orb" />

      {/* Decorative rings — pure CSS, no SVG icons */}
      <div className="hero-ring hero-ring-1" aria-hidden="true" />
      <div className="hero-ring hero-ring-2" aria-hidden="true" />
      <div className="hero-ring hero-ring-3" aria-hidden="true" />

      {/* Logo in hero circle with smooth 3D tilt */}
      <div ref={imgWrapRef} className="hero-img-wrap">
        <img
          src="/images/logo.png"
          alt="Pachai Thottam Logo"
          className="hero-real-img"
        />
        {/* Floating badge */}
        <div className="hero-badge" aria-hidden="true">
          <span>🌿</span> Since 2009
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  GALLERY SECTION — place your images here                            */
/* ------------------------------------------------------------------ */

const GALLERY_IMAGES = [
  { src: "/images/nr1.jpg",  alt: "Pachai Thottam Nursery — view 1" },
  { src: "/images/nr2.jpg",  alt: "Pachai Thottam Nursery — view 2" },
  { src: "/images/nr3.jpg",  alt: "Pachai Thottam Nursery — view 3" },
  { src: "/images/nr4.webp", alt: "Pachai Thottam Nursery — view 4" },
  { src: "/images/nr5.jpg",  alt: "Pachai Thottam Nursery — view 5" },
  { src: "/images/nr6.avif", alt: "Pachai Thottam Nursery — view 6" },
];

/* ------------------------------------------------------------------ */
/*  SCROLL PROGRESS BAR — direct DOM manipulation, zero React re-renders */
/* ------------------------------------------------------------------ */

function ScrollProgress() {
  const barRef = useRef(null);
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div ref={barRef} className="scroll-progress" style={{ width: "0%" }} aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/*  MAIN APP                                                             */
/* ------------------------------------------------------------------ */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Plants", href: "#plants" },
    { label: "Gallery", href: "#gallery" },
    { label: "How We Care", href: "#process" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setSent(true);
  };

  // Scroll-reveal refs
  const [catRef, catVisible] = useScrollReveal(0.1);
  const [rackRef, rackVisible] = useScrollReveal(0.1);
  const [processRef, processVisible] = useScrollReveal(0.1);
  const [testRef, testVisible] = useScrollReveal(0.1);
  const [galleryRef, galleryVisible] = useScrollReveal(0.1);
  const [contactRef, contactVisible] = useScrollReveal(0.1);

  return (
    <div className="site">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&display=swap');

        /* ===================== TOKENS ===================== */
        :root {
          --bg-deep:    #080F0A;
          --bg-mid:     #0D1A10;
          --bg-card:    rgba(18, 32, 20, 0.72);
          --moss:       #1B3D22;
          --fern:       #4CAF7D;
          --fern-light: #6DD4A0;
          --clay:       #E8724A;
          --clay-light: #F4956E;
          --sand:       #F0E6CC;
          --sand-dim:   #C8B898;
          --gold:       #D4A843;
          --gold-light: #F0C864;
          --glass:      rgba(255,255,255,0.04);
          --glass-border: rgba(255,255,255,0.1);
          --text-primary: #EEE8DC;
          --text-muted:   #8A9E8F;
        }

        /* ===================== RESET ===================== */
        .site * { box-sizing: border-box; margin: 0; padding: 0; }
        .site {
          font-family: 'Manrope', sans-serif;
          background: var(--bg-deep);
          color: var(--text-primary);
          overflow-x: hidden;
          scroll-behavior: smooth;
        }
        .site h1, .site h2, .site h3, .site .display {
          font-family: 'Fraunces', serif;
        }
        .site a { text-decoration: none; color: inherit; }
        .site button { font-family: inherit; cursor: pointer; border: none; }
        .site ul { list-style: none; }

        /* ===================== SCROLL PROGRESS ===================== */
        .scroll-progress {
          position: fixed;
          top: 0; left: 0; height: 3px;
          background: linear-gradient(90deg, var(--fern), var(--clay));
          z-index: 9999;
          transition: width 0.1s linear;
          border-radius: 0 3px 3px 0;
          box-shadow: 0 0 12px var(--fern);
        }

        /* ===================== LAYOUT ===================== */
        .wrap { max-width: 1200px; margin: 0 auto; padding: 0 28px; }

        /* ===================== PARTICLE FIELD ===================== */
        .particle-field {
          position: absolute; inset: 0;
          pointer-events: none; overflow: hidden; z-index: 0;
        }
        .particle {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle, var(--fern), transparent);
          animation: floatUp linear infinite;
        }
        @keyframes floatUp {
          0%   { transform: translateY(0px) scale(1); opacity: inherit; }
          50%  { opacity: 0.6; }
          100% { transform: translateY(-80px) scale(0.4); opacity: 0; }
        }

        /* ===================== NAV ===================== */
        .nav {
          position: fixed; top: 0; left: 0; right: 0;
          z-index: 100;
          background: rgba(8,15,10,0.75);
          backdrop-filter: blur(20px) saturate(180%);
          border-bottom: 1px solid var(--glass-border);
          transition: background 0.3s;
        }
        .nav-inner {
          display: flex; align-items: center; justify-content: space-between;
          padding: 16px 28px; max-width: 1200px; margin: 0 auto;
        }
        .brand {
          display: flex; align-items: center; gap: 11px;
          font-family: 'Fraunces', serif; font-size: 21px; font-weight: 600;
          color: var(--sand);
          letter-spacing: -0.01em;
        }
        .brand-mark {
          width: 36px; height: 36px; border-radius: 10px;
          background: linear-gradient(135deg, var(--fern), #1E6E45);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 18px rgba(76,175,125,0.45);
        }
        .nav-links { display: flex; gap: 30px; }
        .nav-links a {
          font-size: 14px; font-weight: 600;
          color: var(--text-muted);
          position: relative; padding-bottom: 4px;
          transition: color 0.2s;
        }
        .nav-links a:hover { color: var(--sand); }
        .nav-links a::after {
          content: '';
          position: absolute; left: 0; bottom: 0;
          width: 0; height: 2px;
          background: linear-gradient(90deg, var(--fern), var(--clay));
          transition: width 0.25s ease;
          border-radius: 2px;
        }
        .nav-links a:hover::after { width: 100%; }
        .nav-cta { display: flex; gap: 10px; }
        .menu-toggle { display: none; background: none; color: var(--sand); }

        /* ===================== BUTTONS ===================== */
        .btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 12px 22px; border-radius: 999px;
          font-weight: 700; font-size: 14px; letter-spacing: 0.01em;
          transition: transform 0.22s cubic-bezier(.34,1.56,.64,1), box-shadow 0.22s ease;
          position: relative; overflow: hidden;
        }
        .btn::before {
          content: ''; position: absolute; inset: 0;
          background: rgba(255,255,255,0.08);
          transform: translateX(-100%);
          transition: transform 0.3s ease;
        }
        .btn:hover::before { transform: translateX(0); }
        .btn:hover { transform: translateY(-3px); }
        .btn-primary {
          background: linear-gradient(135deg, var(--clay), #C45530);
          color: var(--sand);
          box-shadow: 0 8px 24px rgba(232,114,74,0.4);
        }
        .btn-primary:hover { box-shadow: 0 14px 32px rgba(232,114,74,0.55); }
        .btn-fern {
          background: linear-gradient(135deg, var(--fern), #2E8B57);
          color: #fff;
          box-shadow: 0 8px 24px rgba(76,175,125,0.4);
        }
        .btn-fern:hover { box-shadow: 0 14px 32px rgba(76,175,125,0.55); }
        .btn-ghost {
          background: transparent;
          border: 1.5px solid var(--glass-border);
          color: var(--sand);
          backdrop-filter: blur(8px);
        }
        .btn-ghost:hover { border-color: var(--fern); color: var(--fern); }

        /* ===================== HERO ===================== */
        .hero {
          min-height: 100vh;
          display: flex; align-items: center;
          padding: 100px 0 60px;
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(ellipse 80% 60% at 70% 40%, rgba(76,175,125,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 20% 70%, rgba(46,125,94,0.09) 0%, transparent 55%),
            linear-gradient(180deg, #060D08 0%, #080F0A 100%);
        }
        .hero-bg-grid {
          position: absolute; inset: 0; z-index: 0;
          background-image:
            linear-gradient(rgba(76,175,125,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(76,175,125,0.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse at center, black 20%, transparent 75%);
        }
        .hero-inner {
          display: grid; grid-template-columns: 1.1fr 0.9fr;
          gap: 48px; align-items: center; position: relative; z-index: 1;
        }
        .eyebrow {
          display: inline-flex; align-items: center; gap: 10px;
          font-size: 12px; font-weight: 700; letter-spacing: .14em;
          text-transform: uppercase; color: var(--fern);
          margin-bottom: 20px;
          background: rgba(76,175,125,0.1);
          border: 1px solid rgba(76,175,125,0.25);
          padding: 6px 14px; border-radius: 999px;
        }
        .eyebrow-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--fern);
          box-shadow: 0 0 8px var(--fern);
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.6; }
        }
        .hero h1 {
          font-size: clamp(42px, 5.5vw, 72px);
          line-height: 1.05; font-weight: 600;
          color: var(--sand); margin-bottom: 22px;
          letter-spacing: -0.02em;
        }
        .hero h1 em {
          font-style: italic;
          background: linear-gradient(135deg, var(--fern-light), var(--gold));
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero p.lead {
          font-size: 17px; line-height: 1.7;
          color: var(--text-muted); max-width: 480px; margin-bottom: 34px;
        }
        .hero-actions { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 44px; }
        .hero-stats { display: flex; gap: 38px; }
        .hero-stats > div {
          padding: 14px 22px;
          background: var(--glass);
          border: 1px solid var(--glass-border);
          border-radius: 14px;
          backdrop-filter: blur(8px);
        }
        .hero-stats strong {
          display: block; font-family: 'Fraunces', serif;
          font-size: 28px; color: var(--sand); line-height: 1.1;
        }
        .hero-stats span { font-size: 12px; color: var(--text-muted); }

        /* Hero scene */
        .hero-scene {
          position: relative; height: 480px;
          perspective: 1200px;
          cursor: none;
        }
        .hero-orb {
          position: absolute; top: 50%; left: 50%;
          width: 380px; height: 380px;
          margin: -190px 0 0 -190px;
          border-radius: 50%;
          background: radial-gradient(circle at 40% 35%,
            rgba(76,175,125,0.22) 0%,
            rgba(46,125,94,0.08) 45%,
            transparent 70%);
          transition: transform 0.15s ease-out;
          filter: blur(2px);
        }
        .hero-layer {
          position: absolute;
          transition: transform 0.15s ease-out;
          transform-style: preserve-3d;
        }
        .hero-leaves-back { left: 52%; top: 5%; }
        .hero-leaves-front { left: 14%; top: 0%; }
        .hero-pot {
          display: none; /* replaced by hero-img-wrap */
        }
        .hero-img-wrap {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          transition: transform 0.18s ease-out;
          transform-style: preserve-3d;
          cursor: none;
        }
        .hero-real-img {
          width: 320px; height: 320px;
          border-radius: 50%;
          object-fit: contain;
          background: radial-gradient(circle at center, #0D2015, #060D08);
          display: block;
          transition: transform 0.18s ease-out;
          box-shadow:
            0 0 0 3px rgba(76,175,125,0.5),
            0 0 0 12px rgba(76,175,125,0.1),
            0 32px 64px -16px rgba(0,0,0,0.85),
            inset 0 0 40px rgba(76,175,125,0.05);
        }
        /* Decorative spinning rings */
        .hero-ring {
          position: absolute; top: 50%; left: 50%;
          border-radius: 50%;
          border: 1px solid rgba(76,175,125,0.18);
          transform: translate(-50%, -50%);
          pointer-events: none;
        }
        .hero-ring-1 { width: 370px; height: 370px; animation: spin-slow 18s linear infinite; }
        .hero-ring-2 { width: 430px; height: 430px; border-style: dashed; border-color: rgba(76,175,125,0.09); animation: spin-slow 28s linear infinite reverse; }
        .hero-ring-3 { width: 490px; height: 490px; border-color: rgba(76,175,125,0.05); animation: spin-slow 40s linear infinite; }
        @keyframes spin-slow { to { transform: translate(-50%, -50%) rotate(360deg); } }
        /* Floating badge */
        .hero-badge {
          position: absolute; bottom: -14px; right: -14px;
          background: linear-gradient(135deg, var(--fern), #1E6E45);
          color: #fff; font-size: 12px; font-weight: 700;
          padding: 7px 14px; border-radius: 999px;
          display: flex; align-items: center; gap: 5px;
          box-shadow: 0 8px 20px rgba(76,175,125,0.45);
          white-space: nowrap;
          animation: badge-float 3s ease-in-out infinite;
        }
        @keyframes badge-float {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-5px); }
        }

        /* ===================== SECTION TEMPLATE ===================== */
        .section { padding: 100px 0; position: relative; overflow: hidden; }
        .section-dark { background: var(--bg-mid); }
        .section-head {
          max-width: 600px; margin: 0 auto 60px;
          text-align: center;
        }
        .section-head .eyebrow { justify-content: center; }
        .section-head h2 {
          font-size: clamp(30px, 4vw, 48px); color: var(--sand);
          font-weight: 600; line-height: 1.15; margin: 16px 0 0;
          letter-spacing: -0.02em;
        }
        .section-head p {
          margin-top: 16px; color: var(--text-muted);
          font-size: 16px; line-height: 1.65;
        }

        /* ===================== SCROLL-REVEAL ===================== */
        .reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .reveal.visible { opacity: 1; transform: translateY(0); }
        .reveal-scale { opacity: 0; transform: scale(0.92); transition: opacity 0.7s ease, transform 0.7s ease; }
        .reveal-scale.visible { opacity: 1; transform: scale(1); }

        /* staggered children */
        .stagger-children > * {
          opacity: 0; transform: translateY(30px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .stagger-children.visible > *:nth-child(1) { opacity:1; transform:translateY(0); transition-delay: 0.05s; }
        .stagger-children.visible > *:nth-child(2) { opacity:1; transform:translateY(0); transition-delay: 0.15s; }
        .stagger-children.visible > *:nth-child(3) { opacity:1; transform:translateY(0); transition-delay: 0.25s; }
        .stagger-children.visible > *:nth-child(4) { opacity:1; transform:translateY(0); transition-delay: 0.35s; }
        .stagger-children.visible > *:nth-child(5) { opacity:1; transform:translateY(0); transition-delay: 0.45s; }
        .stagger-children.visible > *:nth-child(6) { opacity:1; transform:translateY(0); transition-delay: 0.55s; }

        /* ===================== CATEGORY CARDS ===================== */
        .cat-grid {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;
        }
        .tilt-card {
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 22px; padding: 0;
          transform-style: preserve-3d;
          will-change: transform;
          overflow: hidden;
          transition: transform 0.35s cubic-bezier(.34,1.56,.64,1), box-shadow 0.35s ease;
          cursor: pointer;
        }
        .cat-card-img {
          width: 100%; height: 160px; overflow: hidden;
          position: relative;
        }
        .cat-card-img .plant-img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.4s ease;
        }
        .tilt-card:hover .plant-img { transform: scale(1.06); }
        .cat-card-body { padding: 24px; }
        .cat-icon {
          width: 50px; height: 50px; border-radius: 13px;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 16px;
          position: relative; z-index: 1;
        }
        .tilt-card h3 {
          font-size: 18px; font-weight: 600; color: var(--sand); margin-bottom: 8px;
        }
        .tilt-card p {
          font-size: 13.5px; line-height: 1.65; color: var(--text-muted);
        }
        .img-slot {
          width: 100%; height: 100%;
          background: linear-gradient(135deg, rgba(76,175,125,0.1), rgba(232,114,74,0.07));
          border: 1px dashed rgba(76,175,125,0.25);
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 8px; color: var(--text-muted);
          font-size: 12px; text-align: center; padding: 8px;
          border-radius: inherit;
          transition: background 0.3s;
        }
        .img-slot:hover { background: rgba(76,175,125,0.15); }
        .plant-img { object-fit: cover; border-radius: inherit; }

        /* ===================== DISPLAY RACK ===================== */
        .rack-wrap { display: flex; flex-direction: column; align-items: center; }
        .rack-scene {
          width: 100%; height: 340px;
          perspective: 1400px;
          display: flex; align-items: center; justify-content: center;
        }
        .rack-ring {
          position: relative; width: 1px; height: 1px;
          transform-style: preserve-3d;
          transition: transform 0.7s cubic-bezier(.16,1,.3,1);
        }
        .rack-item {
          position: absolute; width: 130px;
          margin-left: -65px; margin-top: -85px;
          display: flex; flex-direction: column; align-items: center;
          backface-visibility: hidden;
          transition: transform 0.2s ease;
        }
        .rack-pot {
          width: 100px; height: 100px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 20px 40px -15px rgba(0,0,0,0.6),
                      inset 0 1px 0 rgba(255,255,255,0.15);
          margin-bottom: 14px;
        }
        .rack-img {
          width: 100px; height: 100px; border-radius: 50%;
          object-fit: cover;
          box-shadow: 0 20px 40px -15px rgba(0,0,0,0.6);
          margin-bottom: 14px;
        }
        .rack-label {
          font-size: 12.5px; font-weight: 700; color: var(--sand);
          background: rgba(8,15,10,0.8);
          border: 1px solid var(--glass-border);
          padding: 4px 12px; border-radius: 999px;
          backdrop-filter: blur(8px);
        }
        .rack-controls { display: flex; align-items: center; gap: 22px; margin-top: 26px; }
        .rack-controls button {
          width: 44px; height: 44px; border-radius: 50%;
          background: linear-gradient(135deg, var(--fern), #2E8B57);
          color: #fff;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 8px 20px rgba(76,175,125,0.35);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .rack-controls button:hover {
          transform: scale(1.1);
          box-shadow: 0 12px 28px rgba(76,175,125,0.5);
        }
        .rack-hint { font-size: 13px; color: var(--text-muted); letter-spacing: 0.05em; }

        /* ===================== GALLERY ===================== */
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-template-rows: repeat(2, 220px);
          gap: 16px;
        }
        .gallery-item {
          border-radius: 16px; overflow: hidden;
          position: relative;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }
        .gallery-item:first-child {
          grid-column: span 2; grid-row: span 1;
        }
        .gallery-item:hover { transform: scale(1.025); box-shadow: 0 20px 40px rgba(0,0,0,0.5); }
        .gallery-item .img-slot {
          width: 100%; height: 100%; min-height: 220px; border-radius: 16px;
          font-size: 13px;
        }
        .gallery-item .plant-img { width: 100%; height: 100%; object-fit: cover; }
        .gallery-item-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(6,13,8,0.7) 0%, transparent 50%);
          display: flex; align-items: flex-end; padding: 16px;
          opacity: 0; transition: opacity 0.3s ease;
        }
        .gallery-item:hover .gallery-item-overlay { opacity: 1; }
        .gallery-item-overlay span {
          font-size: 13px; color: var(--sand); font-weight: 600;
        }

        /* ===================== PROCESS ===================== */
        .process-grid {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 0;
          position: relative;
        }
        .process-grid::before {
          content: '';
          position: absolute; top: 38px; left: 8%; right: 8%;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--fern), var(--clay), var(--fern), transparent);
          opacity: 0.4;
        }
        .process-item {
          text-align: center; padding: 0 20px;
          position: relative;
        }
        .process-emoji {
          font-size: 36px; display: block;
          margin-bottom: 12px; line-height: 1;
          filter: drop-shadow(0 4px 12px rgba(76,175,125,0.4));
        }
        .process-num {
          font-family: 'Fraunces', serif; font-size: 13px;
          color: var(--fern); font-weight: 700;
          letter-spacing: 0.1em; margin-bottom: 10px; display: block;
        }
        .process-item h3 { font-size: 18px; color: var(--sand); margin-bottom: 10px; }
        .process-item p { font-size: 13.5px; line-height: 1.65; color: var(--text-muted); }

        /* ===================== TESTIMONIALS ===================== */
        .test-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
        .test-card {
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          padding: 30px 26px; border-radius: 20px;
          backdrop-filter: blur(12px);
          transition: transform 0.3s ease, border-color 0.3s ease;
          position: relative; overflow: hidden;
        }
        .test-card::before {
          content: '"';
          position: absolute; top: -10px; right: 20px;
          font-family: 'Fraunces', serif; font-size: 100px;
          color: rgba(76,175,125,0.07); line-height: 1;
          pointer-events: none;
        }
        .test-card:hover {
          transform: translateY(-6px);
          border-color: rgba(76,175,125,0.35);
        }
        .stars { display: flex; gap: 4px; margin-bottom: 16px; }
        .test-card p.quote {
          font-size: 14.5px; line-height: 1.7; color: var(--text-muted);
          margin-bottom: 20px; font-style: italic;
        }
        .test-author { display: flex; align-items: center; gap: 12px; }
        .test-avatar {
          width: 40px; height: 40px; border-radius: 50%;
          background: linear-gradient(135deg, var(--fern), #1E6E45);
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 16px; color: #fff;
          flex-shrink: 0;
        }
        .test-name { font-weight: 700; color: var(--sand); font-size: 14px; }
        .test-area { font-size: 12px; color: var(--text-muted); margin-top: 2px; }

        /* ===================== CONTACT ===================== */
        .contact-grid { display: grid; grid-template-columns: 0.95fr 1.05fr; gap: 36px; }
        .contact-info {
          background: linear-gradient(145deg, #0E2414, #122A18);
          border: 1px solid rgba(76,175,125,0.2);
          border-radius: 24px; padding: 40px;
          position: relative; overflow: hidden;
        }
        .contact-info::before {
          content: '';
          position: absolute; top: -60px; right: -60px;
          width: 200px; height: 200px; border-radius: 50%;
          background: radial-gradient(circle, rgba(76,175,125,0.15), transparent 70%);
        }
        .contact-info h3 { font-size: 26px; color: var(--sand); margin-bottom: 8px; }
        .contact-info p.sub { font-size: 14px; color: var(--text-muted); margin-bottom: 32px; line-height: 1.6; }
        .info-row { display: flex; gap: 16px; align-items: flex-start; margin-bottom: 24px; }
        .info-row .ico {
          width: 40px; height: 40px; border-radius: 12px;
          background: rgba(76,175,125,0.12);
          border: 1px solid rgba(76,175,125,0.2);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; color: var(--fern);
        }
        .info-row strong { display: block; font-size: 14px; color: var(--sand); margin-bottom: 2px; }
        .info-row span { font-size: 13px; color: var(--text-muted); }

        .contact-form {
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 24px; padding: 40px;
          backdrop-filter: blur(16px);
        }
        .contact-form h3 { font-size: 24px; color: var(--sand); margin-bottom: 6px; }
        .contact-form p.sub { font-size: 14px; color: var(--text-muted); margin-bottom: 28px; }
        .field { margin-bottom: 20px; }
        .field label { display: block; font-size: 12.5px; font-weight: 700; color: var(--text-muted); margin-bottom: 8px; letter-spacing: 0.06em; text-transform: uppercase; }
        .field input, .field textarea {
          width: 100%; padding: 14px 16px;
          border-radius: 12px;
          border: 1.5px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.04);
          font-family: inherit; font-size: 14.5px;
          color: var(--text-primary);
          transition: border-color 0.2s, background 0.2s;
        }
        .field input::placeholder, .field textarea::placeholder { color: var(--text-muted); }
        .field input:focus, .field textarea:focus {
          outline: none;
          border-color: var(--fern);
          background: rgba(76,175,125,0.06);
        }
        .field textarea { resize: vertical; min-height: 110px; }
        .form-success {
          padding: 24px; border-radius: 16px;
          background: rgba(76,175,125,0.12);
          border: 1px solid rgba(76,175,125,0.3);
          text-align: center;
        }
        .form-success-icon { font-size: 40px; margin-bottom: 12px; }
        .form-success h4 { font-size: 18px; color: var(--sand); margin-bottom: 8px; }
        .form-success p { font-size: 14px; color: var(--text-muted); }

        /* ===================== FLOATING WHATSAPP ===================== */
        .whatsapp-float {
          position: fixed; bottom: 28px; right: 28px; z-index: 200;
          width: 58px; height: 58px; border-radius: 50%;
          background: linear-gradient(135deg, #25D366, #128C7E);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 10px 30px rgba(37,211,102,0.45);
          color: #fff; cursor: pointer;
          transition: transform 0.25s cubic-bezier(.34,1.56,.64,1), box-shadow 0.25s ease;
          animation: wa-bounce 3s ease-in-out infinite;
          border: none;
        }
        .whatsapp-float:hover {
          transform: scale(1.15);
          box-shadow: 0 16px 40px rgba(37,211,102,0.6);
          animation: none;
        }
        @keyframes wa-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        /* ===================== FOOTER ===================== */
        .footer {
          background: #040A05;
          border-top: 1px solid var(--glass-border);
          padding: 52px 0 28px;
        }
        .footer-inner {
          display: flex; justify-content: space-between; align-items: flex-start;
          flex-wrap: wrap; gap: 28px; margin-bottom: 36px;
        }
        .footer-brand {
          font-family: 'Fraunces', serif; color: var(--sand); font-size: 22px;
          display: flex; align-items: center; gap: 10px;
        }
        .footer-desc { font-size: 13.5px; color: var(--text-muted); max-width: 260px; line-height: 1.6; margin-top: 10px; }
        .footer-links-col h4 { font-size: 12px; color: var(--text-muted); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 16px; font-weight: 700; }
        .footer-links { display: flex; flex-direction: column; gap: 10px; }
        .footer-links a { font-size: 14px; color: var(--text-muted); transition: color 0.2s; }
        .footer-links a:hover { color: var(--fern); }
        .footer-bottom {
          border-top: 1px solid var(--glass-border); padding-top: 20px;
          font-size: 13px; color: var(--text-muted);
          display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px;
        }

        /* ===================== SECTION DIVIDER ===================== */
        .section-divider {
          width: 100%; height: 1px;
          background: linear-gradient(90deg, transparent, var(--glass-border), transparent);
        }

        /* ===================== MOBILE NAV ===================== */
        .mobile-menu {
          background: rgba(8,15,10,0.97); backdrop-filter: blur(24px);
          padding: 0 28px 28px; display: flex; flex-direction: column; gap: 2px;
          border-bottom: 1px solid var(--glass-border);
        }
        .mobile-menu a {
          padding: 14px 0; font-size: 17px; font-weight: 600;
          color: var(--text-muted); border-bottom: 1px solid var(--glass-border);
          transition: color 0.2s;
        }
        .mobile-menu a:hover { color: var(--sand); }

        /* ===================== RESPONSIVE ===================== */
        @media (max-width: 900px) {
          .nav-links { display: none; }
          .menu-toggle { display: flex; align-items: center; justify-content: center; }
          .hero-inner { grid-template-columns: 1fr; }
          .hero-scene { height: 320px; }
          .cat-grid { grid-template-columns: repeat(2, 1fr); }
          .process-grid { grid-template-columns: repeat(2, 1fr); }
          .process-grid::before { display: none; }
          .test-grid { grid-template-columns: 1fr; }
          .contact-grid { grid-template-columns: 1fr; }
          .footer-inner { flex-direction: column; }
          .gallery-grid { grid-template-columns: repeat(2, 1fr); grid-template-rows: auto; }
          .gallery-item:first-child { grid-column: span 1; }
        }
        @media (max-width: 520px) {
          .cat-grid { grid-template-columns: 1fr; }
          .process-grid { grid-template-columns: 1fr; }
          .hero-stats { flex-wrap: wrap; row-gap: 12px; }
          .gallery-grid { grid-template-columns: 1fr; }
          .hero h1 { font-size: 36px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-layer, .tilt-card, .rack-ring, .btn, .particle,
          .reveal, .stagger-children > *, .reveal-scale,
          .whatsapp-float { transition: none !important; animation: none !important; }
          .reveal, .stagger-children > *, .reveal-scale { opacity: 1 !important; transform: none !important; }
        }
      `}</style>

      <ScrollProgress />

      {/* ──── FLOATING WHATSAPP ──── */}
      <a
        href="https://wa.me/919043375411"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={26} strokeWidth={2} />
      </a>

      {/* ──── NAV ──── */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="brand">
            <span className="brand-mark">
              <img src="/images/logo.png" alt="Pachai Thottam Logo" style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover', display: 'block' }} />
            </span>
            Pachai Thottam
          </div>
          <ul className="nav-links">
            {navLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="nav-cta">
            <a className="btn btn-primary" href="tel:+919043375411">
              <Phone size={15} /> Call Now
            </a>
          </div>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {menuOpen && (
          <div className="mobile-menu">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}>
                {l.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* ──── HERO ──── */}
      <header className="hero" id="home">
        <div className="hero-bg-grid" aria-hidden="true" />
        <ParticleField />
        <div className="wrap hero-inner">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              Chennai's Neighbourhood Nursery
            </div>
            <h1>
              Bring home a <em>piece of the garden</em>
            </h1>
            <p className="lead">
              From potted greens to full terrace landscaping, Pachai Thottam has been raising
              healthy plants for Chennai homes since 2009. Walk in, call, or message us — no
              online checkout needed, just a friendly conversation.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="tel:+919876543210">
                <Phone size={16} /> Call Now
              </a>
              <a className="btn btn-fern" href="https://wa.me/919876543210" target="_blank" rel="noreferrer">
                <MessageCircle size={16} /> WhatsApp Us
              </a>
              <a className="btn btn-ghost" href="#contact">
                Visit Nursery
              </a>
            </div>
            <div className="hero-stats">
              <div>
                <strong>15+</strong>
                <span>years in Chennai</span>
              </div>
              <div>
                <strong>200+</strong>
                <span>plant varieties</span>
              </div>
              <div>
                <strong>3,000+</strong>
                <span>homes greened</span>
              </div>
            </div>
          </div>
          <HeroPlant />
        </div>
      </header>

      {/* ──── CATEGORIES ──── */}
      <section className="section" id="plants">
        <div className="wrap">
          <div className="section-head reveal" ref={catRef} style={catVisible ? {opacity:1,transform:"none"} : {}}>
            <div className="eyebrow">
              <span className="eyebrow-dot" /> What We Grow
            </div>
            <h2>Plants for every corner</h2>
            <p>Tilt your cursor over a card to see it lift off the shelf — just like picking one up in person.</p>
          </div>
          <div
            className={`cat-grid stagger-children ${catVisible ? "visible" : ""}`}
            ref={catRef}
          >
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <TiltCard key={cat.title}>
                  <div className="cat-card-img">
                    <PlantImage src={cat.imgSrc} alt={cat.imgAlt} className="plant-img" />
                  </div>
                  <div className="cat-card-body">
                    <div className="cat-icon" style={{ background: `${cat.tint}22`, border: `1px solid ${cat.tint}44` }}>
                      <Icon size={24} color={cat.tint} strokeWidth={2} />
                    </div>
                    <h3>{cat.title}</h3>
                    <p>{cat.desc}</p>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ──── DISPLAY RACK ──── */}
      <section className="section section-dark" ref={rackRef}>
        <ParticleField />
        <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
          <div className={`section-head reveal ${rackVisible ? "visible" : ""}`}>
            <div className="eyebrow">
              <span className="eyebrow-dot" /> This Week's Favourites
            </div>
            <h2>Spin our display rack</h2>
            <p>A taste of what's on the shelves right now — press the arrows to look around.</p>
          </div>
          <div className={`reveal-scale ${rackVisible ? "visible" : ""}`}>
            <DisplayRack />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ──── GALLERY ──── */}
      <section className="section" id="gallery" ref={galleryRef}>
        <div className="wrap">
          <div className={`section-head reveal ${galleryVisible ? "visible" : ""}`}>
            <div className="eyebrow">
              <span className="eyebrow-dot" /> Our Nursery
            </div>
            <h2>A walk through Pachai Thottam</h2>
            <p>Add your real nursery photos here — replace the <code style={{fontSize:12,background:"rgba(76,175,125,0.12)",padding:"2px 6px",borderRadius:4,color:"var(--fern)"}}>imgSrc: null</code> values at the top of the file with your image paths.</p>
          </div>
          <div className={`gallery-grid stagger-children ${galleryVisible ? "visible" : ""}`}>
            {GALLERY_IMAGES.map((img, i) => (
              <div className="gallery-item" key={i}>
                {img.src
                  ? <img src={img.src} alt={img.alt} className="plant-img" style={{width:"100%",height:"100%",objectFit:"cover"}} />
                  : <div className="img-slot" style={{minHeight:220}}><ImageIcon size={28} strokeWidth={1.2}/><span>{img.alt}</span></div>
                }
                <div className="gallery-item-overlay">
                  <span>{img.alt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ──── PROCESS ──── */}
      <section className="section section-dark" id="process" ref={processRef}>
        <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
          <div className={`section-head reveal ${processVisible ? "visible" : ""}`}>
            <div className="eyebrow">
              <span className="eyebrow-dot" /> How We Care
            </div>
            <h2>From nursery bed to your doorstep</h2>
            <p>Every plant follows the same four stages before it reaches you.</p>
          </div>
          <div className={`process-grid stagger-children ${processVisible ? "visible" : ""}`}>
            {PROCESS.map((p) => (
              <div className="process-item" key={p.step}>
                <span className="process-emoji">{p.emoji}</span>
                <span className="process-num">STEP {p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ──── TESTIMONIALS ──── */}
      <section className="section" id="reviews" ref={testRef}>
        <div className="wrap">
          <div className={`section-head reveal ${testVisible ? "visible" : ""}`}>
            <div className="eyebrow">
              <span className="eyebrow-dot" /> Kind Words
            </div>
            <h2>What Chennai says about us</h2>
          </div>
          <div className={`test-grid stagger-children ${testVisible ? "visible" : ""}`}>
            {TESTIMONIALS.map((t) => (
              <div className="test-card" key={t.name}>
                <div className="stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} fill={i < 5 ? "#D4A843" : "none"} color="#D4A843" />
                  ))}
                </div>
                <p className="quote">{t.text}</p>
                <div className="test-author">
                  <div className="test-avatar">{t.name.charAt(0)}</div>
                  <div>
                    <div className="test-name">{t.name}</div>
                    <div className="test-area">{t.area}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ──── CONTACT ──── */}
      <section className="section section-dark" id="contact" ref={contactRef}>
        <div className="wrap">
          <div className={`section-head reveal ${contactVisible ? "visible" : ""}`}>
            <div className="eyebrow">
              <span className="eyebrow-dot" /> Get In Touch
            </div>
            <h2>Visit us or drop a message</h2>
            <p>We don't sell online — every order starts with a quick chat so we can recommend the right plant.</p>
          </div>
          <div className={`contact-grid reveal ${contactVisible ? "visible" : ""}`}>
            <div className="contact-info">
              <h3>Pachai Thottam Nursery</h3>
              <p className="sub">Open all days for browsing, delivery and landscaping enquiries.</p>

              {[
                { Icon: MapPin, label: "Address", value: "142 Poonamallee High Road, Chennai 600084" },
                { Icon: Phone, label: "Phone", value: "+91 90433 75411" },
                { Icon: MessageCircle, label: "WhatsApp", value: "+91 90433 75411" },
                { Icon: Mail, label: "Email", value: "hello@pachaithottam.in" },
                { Icon: Clock, label: "Hours", value: "Mon–Sun, 8:00 AM – 7:30 PM" },
                { Icon: Truck, label: "Delivery", value: "Same-day delivery across Chennai" },
                { Icon: ShieldCheck, label: "Guarantee", value: "7-day replacement on all plants" },
              ].map(({ Icon, label, value }) => (
                <div className="info-row" key={label}>
                  <span className="ico"><Icon size={17} /></span>
                  <div>
                    <strong>{label}</strong>
                    <span>{value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-form">
              <h3>Send an enquiry</h3>
              <p className="sub">Tell us what you're looking for and we'll call you back within the day.</p>
              {sent ? (
                <div className="form-success">
                  <div className="form-success-icon">🌿</div>
                  <h4>Thank you!</h4>
                  <p>Your enquiry has been noted — our team will call you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="field">
                    <label htmlFor="name">Your Name</label>
                    <input
                      id="name" type="text" value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone" type="tel" value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="message">What are you looking for?</label>
                    <textarea
                      id="message" value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="E.g. indoor plants for a 2BHK balcony"
                    />
                  </div>
                  <button
                    className="btn btn-fern"
                    type="submit"
                    style={{ width: "100%", justifyContent: "center" }}
                  >
                    <Send size={15} /> Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ──── FOOTER ──── */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer-inner">
            <div>
              <div className="footer-brand">
                <span className="brand-mark" style={{ width: 32, height: 32 }}>
                  <Leaf size={16} color="#fff" />
                </span>
                Pachai Thottam
              </div>
              <p className="footer-desc">
                Chennai's trusted neighbourhood nursery since 2009. Plants that thrive, service that cares.
              </p>
            </div>
            <div className="footer-links-col">
              <h4>Quick Links</h4>
              <div className="footer-links">
                <a href="#home">Home</a>
                <a href="#plants">Plants</a>
                <a href="#gallery">Gallery</a>
                <a href="#process">How We Care</a>
                <a href="#reviews">Reviews</a>
                <a href="#contact">Contact</a>
              </div>
            </div>
            <div className="footer-links-col">
              <h4>Contact</h4>
              <div className="footer-links">
                <a href="tel:+919876543210">+91 98765 43210</a>
                <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer">WhatsApp Us</a>
                <a href="mailto:hello@pachaithottam.in">hello@pachaithottam.in</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Pachai Thottam Nursery, Chennai. All rights reserved.</span>
            <span>Built for plant lovers, not for online carts. 🌿</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
