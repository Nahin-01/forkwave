import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Clock3, Instagram, MapPin, Menu as MenuIcon, Phone, Plus, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import "./styles.css";

gsap.registerPlugin(ScrollTrigger);

// Keep image URLs in one place so licensed, brand-approved photography can be swapped in later.
const dishes = [
  { name: "Truffle Xiao Long Bao", category: "Dim sum", description: "Delicate handmade parcels, rich with shiitake, ginger and black truffle.", price: "৳ 695", tag: "SIGNATURE", image: "/images/hero-wontons.webp" },
  { name: "Red Oil Wontons", category: "Small plates", description: "Silky wontons dressed in our fragrant house chilli oil.", price: "৳ 575", tag: "SPICY", image: "/images/hero-noodles.webp" },
  { name: "Fire-Tossed Pak Choi", category: "From the wok", description: "Greens kissed by a fierce flame with garlic and toasted sesame.", price: "৳ 495", tag: "VEGETARIAN", image: "/images/hero-pak-choi.webp" },
  { name: "Crispy Chilli Chicken", category: "From the wok", description: "Golden, crisp and finished with a bright, sweet heat.", price: "৳ 745", tag: "SPICY", image: "/images/hero-chicken.webp" },
  { name: "Sesame Noodle Bowl", category: "Noodles", description: "Springy noodles, fragrant sesame and a little wok-char.", price: "৳ 625", tag: "HOUSE PICK", image: "/images/hero-noodles.webp" },
  { name: "Golden Vegetable Bao", category: "Dim sum", description: "Cloud-soft buns filled with seasonal vegetables and ginger.", price: "৳ 525", tag: "VEGETARIAN", image: "/images/hero-bao.webp" },
  { name: "Slow Roast Duck", category: "House signatures", description: "Crisp skin, tender meat and a glossy five-spice finish.", price: "৳ 1,295", tag: "SIGNATURE", image: "/images/hero-duck.webp" }
];

const diningPhotos = [
  ["01", "A table worth sharing", "/images/dining-interior.webp"],
  ["02", "From the wok", "/images/dining-chef.webp"],
  ["03", "The first bite", "/images/dining-plate.webp"],
  ["04", "Made by hand", "/images/dining-prep.webp"],
  ["05", "Stay a little longer", "/images/dining-evening.webp"],
  ["06", "Good company", "/images/dining-gathering.webp"]
];

const drinks = [
  ["01", "Lychee Spritz", "Lychee, lime, a little sparkle.", "/images/drink-lychee.webp"],
  ["02", "Yuzu Highball", "Bright citrus with a ginger finish.", "/images/drink-yuzu.webp"],
  ["03", "Jasmine Cooler", "Jasmine tea, mint and crushed ice.", "/images/drink-jasmine.webp"]
];

const moods = [
  ["Date night", "A slower evening, made special.", "/images/dining-evening.webp"],
  ["After work", "One more round around the table.", "/images/dining-interior.webp"],
  ["Family dinner", "Room for everyone, always.", "/images/dining-gathering.webp"],
  ["Weekend gathering", "The good kind of going late.", "/images/mood-weekend.webp"]
];

const makeMenuItems = (category, images, rows) => rows.map(([name, price, description], index) => ({
  name, category, description, price: `৳ ${price}`, image: images[index % images.length]
}));

const menuGroups = {
  "Appetizers, Wings & Dumplings": makeMenuItems("Appetizers, Wings & Dumplings", ["/images/hero-wontons.webp", "/images/hero-bao.webp", "/images/hero-chicken.webp"], [
    ["French Fries", 250, "Crispy golden fries"],
    ["Spicy Potato", 280, "Spiced potato wedges"],
    ["Peri Peri Chicken Wings (6 pcs)", 280, "6 pcs spicy peri peri wings"],
    ["Cheesy French Fries", 380, "Golden fries loaded with cheddar and mozzarella cheese"],
    ["Chicken Gyoza Dumpling", 380, "Pan-seared chicken dumplings"],
    ["Chicken Siu Mai Dumpling", 390, "Steamed open-top chicken dumplings"],
    ["Chicken Wonton in Chili Oil (6 pcs)", 390, "6 pcs tender chicken wontons in spicy chili oil"]
  ]),
  "Burgers, Shawarma & Meat Boxes": makeMenuItems("Burgers, Shawarma & Meat Boxes", ["/images/hero-chicken.webp", "/images/hero-duck.webp"], [
    ["Load-Up Meat Box", 390, "Chicken, sausage, wedges, chicken balls, sauce, onion, tomato"],
    ["Chicken Shawarma (6 pcs)", 490, "6 pcs wrap with marinated chicken, pickle, fries & garlic sauce"],
    ["Beef Double Decker Burger", 490, "Double beef patty burger"]
  ]),
  "Rice, Noodles & Biryani": makeMenuItems("Rice, Noodles & Biryani", ["/images/hero-noodles.webp", "/images/hero-pak-choi.webp"], [
    ["Egg Fried Rice (1:1)", 190, "Classic egg fried rice"],
    ["Garlic Rice (1:1)", 230, "Aromatic garlic fried rice"],
    ["Butter Rice (1:1)", 260, "Rich buttered rice"],
    ["Chicken Fried Rice (1:1)", 260, "Fried rice with diced chicken"],
    ["Jira Rice", 280, "Cumin-flavored fragrant rice"],
    ["Chicken Chowmein (1:1)", 350, "Stir-fried noodles with chicken"],
    ["Mixed Fried Rice (1:1)", 370, "Fried rice with chicken, prawn, and egg"],
    ["Mixed Noodles", 430, "Stir-fried noodles with mixed meats and veggies"],
    ["Chicken Hyderabadi Biryani (1:1)", 480, "Spiced Hyderabadi-style chicken biryani"]
  ]),
  "Bento Boxes": makeMenuItems("Bento Boxes", ["/images/dining-plate.webp", "/images/hero-chicken.webp"], [
    ["Bento Box 1", 650, "Egg fried rice, chicken yakitori, chicken chili onion, satay vegetables, chicken lollipop"],
    ["Bento Box 2", 950, "Mixed fried rice, beef oyster, chicken teriyaki, chicken karaage, fish tempura, prawn tempura"],
    ["Bento Box 3", 1150, "Egg fried rice, Nagasaki sizzling, chicken teriyaki, chicken nanban, prawn tempura, vegetable tempura, chicken siu mai, chicken gyoza, fried wonton"]
  ]),
  "Arabian & Grilled Platters": makeMenuItems("Arabian & Grilled Platters", ["/images/hero-duck.webp", "/images/hero-chicken.webp", "/images/dining-chef.webp"], [
    ["Chicken Tawook", 620, "Served with ghee rice and vegetables"],
    ["Beef Kebab", 700, "4 pcs beef kebab with ghee rice and vegetables"],
    ["Grilled Chilli Chicken", 770, "Half grilled chicken with ghee rice and vegetables"],
    ["Mixed Grilled Platter (1:2)", 2099, "Ghee rice, beef tawook 4 pcs, chicken tawook 4 pcs, beef & chicken kebab 2 pcs, half chicken, wings 6 pcs, vegetables"],
    ["Mixed Grilled Platter (1:4)", 3950, "Ghee rice, beef tawook 8 pcs, chicken tawook 8 pcs, chicken & beef kebab 4 pcs, full chicken, wings 8 pcs, vegetables"]
  ]),
  "Beverages, Shakes & Coffee": makeMenuItems("Beverages, Shakes & Coffee", ["/images/drink-yuzu.webp", "/images/drink-lychee.webp", "/images/drink-jasmine.webp"], [
    ["Iced Americano", 220, "Chilled espresso with water"],
    ["Iced Latte", 270, "Chilled espresso with milk"],
    ["Iced Cappuccino", 270, "Chilled espresso with foamed milk"],
    ["Iced Mocha", 350, "Chilled chocolate espresso drink"],
    ["Iced Caramel Macchiato", 350, "Chilled caramel espresso with milk"],
    ["Special Cold Coffee", 370, "House special blended cold coffee"],
    ["Mocha Frappe", 380, "Ice-blended mocha coffee"],
    ["Oreo Milkshake", 390, "Creamy Oreo cookie shake"],
    ["Fork Wave Special Mojito", 395, "Signature refreshing mojito"]
  ])
};

const menuCategoryLabels = {
  "Appetizers, Wings & Dumplings": "Starters",
  "Burgers, Shawarma & Meat Boxes": "Burgers",
  "Rice, Noodles & Biryani": "Rice",
  "Bento Boxes": "Bento",
  "Arabian & Grilled Platters": "Grill",
  "Beverages, Shakes & Coffee": "Drinks"
};
const menuShowcaseGroups = Object.fromEntries(Object.entries(menuGroups).map(([category, items]) => [category, items.slice(0, 4)]));

const bookPages = Object.entries(menuGroups).flatMap(([category, items]) => Array.from(
  { length: Math.ceil(items.length / 5) },
  (_, index) => ({ category, items: items.slice(index * 5, index * 5 + 5), image: items[index * 5].image, categoryPage: index + 1, categoryPageCount: Math.ceil(items.length / 5) })
));
const routeNames = ["our-story", "menu", "experience", "gallery", "contact", "reservations"];
const routePath = (path) => `/${path}/`;
const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
const currentRoute = routeNames.find((route) => currentPath === `/${route}`) ?? "home";
const menuCategoryNames = Object.keys(menuGroups);

function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [heroDish, setHeroDish] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [menuCategory, setMenuCategory] = useState(menuCategoryNames[0]);
  const [menuDish, setMenuDish] = useState(menuShowcaseGroups[menuCategoryNames[0]][0]);
  const [activeMenuDish, setActiveMenuDish] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [booking, setBooking] = useState({ date: "", guests: "2", time: "19:00", name: "", email: "" });
  const [bookingDone, setBookingDone] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [bookPage, setBookPage] = useState(0);
  const [bookDirection, setBookDirection] = useState(1);
  const lenisRef = useRef(null);
  const cookingVideoRef = useRef(null);
  const bookPointerX = useRef(null);
  const bookSuppressClick = useRef(false);
  const bookSuppressTimer = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const introTimer = window.setTimeout(() => setIntroVisible(false), reduced ? 150 : 2600);
    const lenis = reduced ? null : new Lenis({ duration: 1.05, smoothWheel: true, smoothTouch: false, allowNestedScroll: true });
    lenisRef.current = lenis;
    const syncScroll = () => ScrollTrigger.update();
    const tick = (time) => lenis?.raf(time * 1000);
    if (lenis) {
      lenis.on("scroll", syncScroll);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    const anchorClick = (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!link || !lenis) return;
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      setMobileOpen(false);
      lenis.scrollTo(target, { offset: -16 });
    };
    const imageError = (event) => {
      if (event.target instanceof HTMLImageElement) event.target.classList.add("image-error");
    };
    document.addEventListener("click", anchorClick);
    document.addEventListener("error", imageError, true);

    const context = gsap.context(() => {
      if (!reduced) {
        gsap.to(".plate-main", { yPercent: -7, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
        gsap.utils.toArray(".reveal-up").forEach((element) => {
          gsap.from(element, { y: 42, opacity: 0, duration: 0.85, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 84%", once: true } });
        });
        gsap.utils.toArray(".image-reveal").forEach((element, index) => {
          gsap.from(element, { clipPath: "inset(12% 10% 0 10%)", scale: 1.12, opacity: 0.7, duration: 1.1, delay: (index % 4) * 0.08, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 88%", once: true } });
        });
        gsap.to(".cooking-video", { yPercent: 7, ease: "none", scrollTrigger: { trigger: ".cooking", start: "top bottom", end: "bottom top", scrub: 1 } });
        gsap.from(".cooking-frame", { clipPath: "inset(14% 10% 14% 10% round 4px)", scale: 1.06, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".cooking", start: "top 75%", once: true } });
        gsap.from(".cooking-kicker, .cooking-line-a, .cooking-line-b, .cooking-description, .cooking-cta", { x: (index) => index === 2 ? 38 : -38, opacity: 0, duration: 0.75, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".cooking", start: "top 70%", once: true } });
      }
    });
    return () => {
      window.clearTimeout(introTimer);
      document.removeEventListener("click", anchorClick);
      document.removeEventListener("error", imageError, true);
      if (lenis) {
        lenis.off("scroll", syncScroll);
        gsap.ticker.remove(tick);
        lenis.destroy();
      }
      lenisRef.current = null;
      context.revert();
    };
  }, []);

  useEffect(() => {
    const video = cookingVideoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.25 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (introVisible || currentRoute !== "our-story" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const storyContext = gsap.context(() => {
      const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
      entrance.from(".story-hero .eyebrow", { y: 15, opacity: 0, duration: .55 })
        .from(".story-title", { clipPath: "inset(0 0 100% 0)", y: 34, duration: 1.05, ease: "power4.out" }, "-=.18")
        .from(".story-intro", { y: 25, opacity: 0, duration: .7 }, "-=.45")
        .from(".story-image-frame", { clipPath: "inset(12% 0 0 12%)", scale: 1.08, duration: 1.05 }, "-=.8")
        .from(".story-image-note", { y: 12, opacity: 0, duration: .5 }, "-=.2");
      gsap.from(".story-copy-block", { y: 38, opacity: 0, duration: .85, stagger: .16, ease: "power3.out", scrollTrigger: { trigger: ".story-copy-grid", start: "top 80%", once: true } });
      gsap.from(".story-pillar", { y: 42, opacity: 0, duration: .7, stagger: .13, ease: "power3.out", scrollTrigger: { trigger: ".story-pillars", start: "top 86%", once: true } });
      gsap.from(".story-signoff", { y: 24, opacity: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: ".story-signoff", start: "top 88%", once: true } });
      gsap.from(".story-wave path", { strokeDasharray: 1600, strokeDashoffset: 1600, duration: 1.6, stagger: .16, ease: "power2.out", scrollTrigger: { trigger: ".story-wave", start: "top 92%", once: true } });
    });
    return () => storyContext.revert();
  }, [introVisible]);

  useEffect(() => {
    if (introVisible || heroPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sequence = [0, 1, 2];
    let next = 0;
    const timer = window.setInterval(() => {
      next = (next + 1) % sequence.length;
      setHeroDish(sequence[next]);
    }, 3900);
    return () => window.clearInterval(timer);
  }, [introVisible, heroPaused]);

  useEffect(() => {
    const sources = [...new Set(Object.values(menuGroups).flat().map((dish) => dish.image))];
    sources.forEach((src) => {
      const image = new Image();
      image.decoding = "async";
      image.src = src;
    });
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const target = document.querySelector(id);
    if (target && lenisRef.current) lenisRef.current.scrollTo(target, { offset: -16 });
    else target?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const selectCategory = (category) => {
    setMenuCategory(category);
    setActiveMenuDish(0);
    setMenuDish(menuShowcaseGroups[category][0]);
  };

  const turnBook = (direction) => {
    setBookDirection(direction);
    setBookPage((current) => {
      if (current === 0) return direction > 0 ? 1 : 0;
      if (current === bookPages.length && direction > 0) return 1;
      if (current === 1 && direction < 0) return 0;
      return Math.max(1, Math.min(bookPages.length, current + direction));
    });
  };

  const startBookSwipe = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    bookPointerX.current = event.clientX;
  };

  const endBookSwipe = (event) => {
    if (bookPointerX.current === null) return;
    const distance = event.clientX - bookPointerX.current;
    bookPointerX.current = null;
    if (Math.abs(distance) < 48) return;
    bookSuppressClick.current = true;
    window.clearTimeout(bookSuppressTimer.current);
    bookSuppressTimer.current = window.setTimeout(() => { bookSuppressClick.current = false; }, 500);
    turnBook(distance < 0 ? 1 : -1);
  };

  const clickBookSide = (direction) => {
    if (bookSuppressClick.current) {
      bookSuppressClick.current = false;
      window.clearTimeout(bookSuppressTimer.current);
      return;
    }
    turnBook(direction);
  };

  const handleBooking = (event) => {
    event.preventDefault();
    if (!booking.date || !booking.name.trim() || !booking.email.includes("@")) {
      setBookingError("Add your name, a valid email and a date to request your table.");
      return;
    }
    setBookingError("");
    setBookingDone(true);
  };

  const activeDish = dishes[heroDish];
  const categoryDishes = menuShowcaseGroups[menuCategory];
  const activeBookEntry = bookPage ? bookPages[bookPage - 1] : bookPages[0];

  return (
    <>
      <AnimatePresence>
        {introVisible && <motion.div className="intro-screen" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.025 }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
          <div className="intro-glow" />
          <div className="film-grain" />
          <div className="intro-embers" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
          <div className="intro-brand">
            <img className="intro-mark" src="/images/fork-wave-mark.svg" alt="" />
            <span className="intro-wordmark" aria-label="ForkWave">{Array.from("ForkWave").map((letter, index) => <span className="intro-letter" style={{ animationDelay: `${0.14 + index * 0.065}s` }} key={`${letter}-${index}`}>{letter}</span>)}</span>
            <i className="intro-accent" />
            <small>GOOD FOOD. GOOD COMPANY.</small>
          </div>
          <button className="intro-skip" onClick={() => setIntroVisible(false)}>Skip intro <ArrowRight size={13} /></button>
        </motion.div>}
      </AnimatePresence>

      <header className="site-nav">
        <a className="brand" href="/" aria-label="ForkWave home"><img className="brand-symbol" src="/images/fork-wave-mark.svg" alt="" /><span>ForkWave<i>.</i></span></a>
        <nav className={mobileOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          {[["Our story", routePath("our-story")], ["Menu", routePath("menu")], ["The experience", routePath("experience")], ["Gallery", routePath("gallery")], ["Visit us", routePath("contact")]].map(([label, href]) => <a key={label} href={href} onClick={() => setMobileOpen(false)}>{label}</a>)}
        </nav>
        <a className="nav-book" href={routePath("reservations")}>Reserve <ArrowUpRight size={14} /></a>
        <button className="nav-toggle" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <MenuIcon />}</button>
      </header>

      <main className={`route-${currentRoute}`}>
        <section className="hero" id="home">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="hero-copy-block">
            <span className="eyebrow"><i /> FORKWAVE HOUSE SIGNATURE · 0{heroDish + 1}</span>
              <div className="hero-dish-copy" key={activeDish.name}>
                <p className="hero-category">{activeDish.category}</p>
                <h1>{activeDish.name.split(" ").slice(0, Math.ceil(activeDish.name.split(" ").length / 2)).join(" ")}<br /><em>{activeDish.name.split(" ").slice(Math.ceil(activeDish.name.split(" ").length / 2)).join(" ")}</em></h1>
                <p className="hero-description">{activeDish.description}</p>
                <div className="hero-price-row"><strong>{activeDish.price}</strong><span>HOUSE FAVOURITE</span></div>
              </div>
            <div className="hero-actions"><button className="button button-lime" onClick={() => scrollTo("#menu")}>Explore the menu <ArrowRight size={16} /></button><a className="quiet-link" href={routePath("gallery")}>Discover ForkWave <ArrowDown size={14} /></a></div>
            <div className="hero-selectors" aria-label="Select featured dish">
              {dishes.slice(0, 7).map((dish, index) => <button key={dish.name} onClick={() => { setHeroDish(index); setHeroPaused(true); }} className={heroDish === index ? "hero-selector selected" : "hero-selector"} aria-label={`Show ${dish.name}`} aria-pressed={heroDish === index}><img src={dish.image} alt="" />{heroDish === index && <span />}</button>)}
              <small>0{heroDish + 1} <i>/</i> 07</small>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-plate">
              <div className="plate-ring"><span>FORKWAVE · MADE TO SHARE · DHAKA · </span></div>
              <div className="plate-main">
                <AnimatePresence mode="sync" initial={false}><motion.img className="hero-main-image" key={activeDish.image} src={activeDish.image} alt={activeDish.name} loading="eager" fetchPriority="high" initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.985 }} transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }} /></AnimatePresence>
              </div>
              {dishes.map((dish, index) => <button key={dish.name} className={`orbit-dish orbit-dish-${index + 1} ${heroDish === index ? "active" : ""}`} onClick={() => { setHeroDish(index); setHeroPaused(true); }} aria-label={`Select ${dish.name}`}><img src={dish.image} alt="" /></button>)}
              <span className="plate-callout">FRESH FROM<br />THE WOK <i>↗</i></span>
            </div>
          </div>
          <div className="hero-foot"><span>SCROLL TO DISCOVER</span><i /><span> DHAKA, BANGLADESH</span></div>
        </section>

        <div className="ticker" aria-label="Fresh food, good mood, great company"><div>{Array.from({ length: 6 }, (_, i) => <span key={i}>FRESH FOOD <b>✳</b> GOOD MOOD <b>✳</b> GREAT COMPANY <b>✳</b></span>)}</div></div>

        <section className="menu-showcase section-dark" id="menu">
          <div className="section-heading reveal-up"><span className="eyebrow"><i /> MADE FOR THE MOMENT</span><h2>A little fire.<br /><em>A lot of flavour.</em></h2><p>From handmade dumplings to the heat of the wok, find your next favourite.</p></div>
          <div className="menu-layout">
            <nav className="pill-menu" aria-label="Menu categories">{Object.keys(menuGroups).map((category) => <button type="button" className={`pill-menu__item ${menuCategory === category ? "pill-menu__item--active" : ""}`} aria-pressed={menuCategory === category} key={category} onClick={() => selectCategory(category)}>{menuCategoryLabels[category]}</button>)}</nav>
            <div className="menu-feature image-reveal">
              <AnimatePresence mode="sync" initial={false}><motion.img key={menuDish.image} src={menuDish.image} alt={menuDish.name} loading="eager" fetchPriority="high" decoding="async" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.32, ease: "easeOut" }} /></AnimatePresence>
              <div className="menu-feature-shade" /><span className="menu-feature-number">0{activeMenuDish + 1} <i>/</i> 0{categoryDishes.length}</span>
              <div className="menu-feature-copy"><h3>{menuDish.name}</h3><p>{menuDish.price}</p></div>
            </div>
            <div className="menu-browser">
              <motion.div layout className="menu-list" id={menuCategory.toLowerCase().replaceAll(" ", "-")} tabIndex={0} aria-label={`${menuCategoryLabels[menuCategory]} menu items`}>
                <AnimatePresence initial={false} mode="popLayout">{categoryDishes.map((dish, index) => <motion.article layout className={menuDish.name === dish.name ? "menu-row active" : "menu-row"} key={`${menuCategory}-${dish.name}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.28, delay: index * 0.035, ease: [0.22, 1, 0.36, 1] }}>
                <button className="menu-row-thumb" onClick={() => { setMenuDish(dish); setActiveMenuDish(index); }} aria-label={`Feature ${dish.name}`}><img src={dish.image} alt="" loading="eager" decoding="async" /></button>
                <button className="menu-row-info" onClick={() => { setMenuDish(dish); setActiveMenuDish(index); }}><strong>{dish.name}{dish.tag && <em>{dish.tag}</em>}</strong><small>{dish.description}</small></button>
                <b className="menu-row-price">{dish.price}</b>
                <button className="menu-add" onClick={() => { setMenuDish(dish); setActiveMenuDish(index); setCartCount((count) => count + 1); }} aria-label={`Add ${dish.name} to order`}><Plus size={20} /></button>
              </motion.article>)}</AnimatePresence>
              </motion.div>
              {cartCount > 0 && <p className="menu-cart-note" role="status">{cartCount} dish{cartCount === 1 ? "" : "es"} added to your order</p>}
            </div>
          </div>
        </section>

        <section className="dining section-light" id="dining">
          <div className="dining-heading reveal-up"><div><span className="eyebrow"><i /> GALLERY · UTTARA, DHAKA</span><h2>GOOD FOOD.<br /><em>GOOD COMPANY.</em></h2></div><p>A look inside the moments<br />made around our table.</p></div>
          <div className="dining-gallery">{diningPhotos.map(([number, title, image], index) => <figure className={`dining-panel image-reveal dining-panel-${index + 1}`} key={number}><img src={image} alt={title} loading="lazy" /><figcaption><span>{number}</span><strong>{title}</strong><ArrowUpRight size={16} /></figcaption></figure>)}</div>
          <div className="gallery-foot"><span>MADE FOR LONG LUNCHES & LATE NIGHTS</span><div><i /> DRAG TO EXPLORE</div></div>
        </section>

        <section className="menu-book section-dark" id="digital-menu">
          <div className="book-heading reveal-up"><span className="eyebrow"><i /> SOMETHING GOOD IS INSIDE</span><h2>OPEN THE <em>MENU</em></h2></div>
          <div className="book-stage">
            <AnimatePresence mode="wait" initial={false}>
              {bookPage === 0 ? <motion.div key="closed-cover" className="book-closed-cover" role="button" tabIndex={0} aria-label="Open the ForkWave menu book" onClick={() => clickBookSide(1)} onPointerDown={startBookSwipe} onPointerUp={endBookSwipe} onPointerCancel={() => { bookPointerX.current = null; }} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); turnBook(1); } }} initial={{ opacity: 0, rotateY: -35, scale: .94 }} animate={{ opacity: 1, rotateY: 0, scale: 1 }} exit={{ opacity: 0, rotateY: 35, scale: .94 }} transition={{ duration: .65, ease: [0.22, 1, 0.36, 1] }}>
                <div className="closed-cover-spine" /><span className="closed-cover-brand">FORK<span>WAVE</span></span><img className="closed-cover-monogram" src="/images/fork-wave-mark.svg" alt="Fork Wave logo" /><strong>Good food.<br /><em>Good company.</em></strong><i>UTTARA / DHAKA</i><span className="cover-click-hint">CLICK OR SWIPE TO OPEN</span>
              </motion.div> : <motion.div key="open-book" className="book-open-state" initial={{ opacity: 0, y: 20, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .96 }} transition={{ duration: .55, ease: [0.22, 1, 0.36, 1] }}>
                <div className="book-open-spread" onPointerDown={startBookSwipe} onPointerUp={endBookSwipe} onPointerCancel={() => { bookPointerX.current = null; }} onDragStart={(event) => event.preventDefault()}>
                  <div className="book-left-page" role="button" tabIndex={0} aria-label="Turn to previous page" onClick={() => clickBookSide(-1)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); turnBook(-1); } }}><span className="book-page-kicker">FORK WAVE / UTTARA</span><img src={activeBookEntry.image} alt={`${activeBookEntry.category} menu`} loading="eager" decoding="async" /><div><small>MENU · PAGE {String(bookPage).padStart(2, "0")}</small><strong>{menuCategoryLabels[activeBookEntry.category]}</strong></div><i className="page-click-hint">PREVIOUS</i></div>
                  <div className="book-right-page" key={bookPage} role="button" tabIndex={0} aria-label={bookPage === bookPages.length ? "Turn to first page" : "Turn to next page"} onClick={() => clickBookSide(1)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); turnBook(1); } }}>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div className="book-turn-leaf" key={`page-${bookPage}`} initial={{ opacity: .55, rotateY: bookDirection > 0 ? 78 : -78 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: .4, rotateY: bookDirection > 0 ? -78 : 78 }} transition={{ duration: .62, ease: [0.22, 1, 0.36, 1] }} style={{ transformOrigin: bookDirection > 0 ? "left center" : "right center" }}>
                        <span className="book-page-kicker">PAGE {String(bookPage).padStart(2, "0")} / {bookPages.length} <i>·</i> {menuCategoryLabels[activeBookEntry.category]}{activeBookEntry.categoryPage > 1 ? " / CONTINUED" : ""}</span>
                        <div className="book-menu-items">{activeBookEntry.items.map((item) => <article className="book-menu-item" key={item.name}><div><h3>{item.name}</h3><p>{item.description}</p></div><strong>{item.price}</strong></article>)}</div>
                      </motion.div>
                    </AnimatePresence>
                    <i className="page-click-hint">{bookPage === bookPages.length ? "FIRST PAGE" : "NEXT PAGE"}</i>
                  </div>
                </div>
                <div className="book-controls"><span>PAGE {String(bookPage).padStart(2, "0")} <i>/</i> {bookPages.length}</span><span>CLICK OR SWIPE TO TURN</span></div>
              </motion.div>}
            </AnimatePresence>
          </div>
          <p className="book-note">Click or swipe the cover to open. Click or swipe across the pages to browse; after the last page, the book returns to page one.</p>
        </section>

        <section className="booking section-light" id="booking">
          <div className="booking-photo image-reveal"><img src="/images/dining-interior.webp" alt="Warmly lit ForkWave dining room" loading="lazy" /><span>MAKE YOURSELF AT HOME</span></div>
          <div className="booking-panel">
            {!bookingDone ? <>
              <span className="eyebrow"><i /> YOUR TABLE IS WAITING</span><h2>BOOK A <em>TABLE.</em></h2><p>Tell us when you're coming. We'll get the table ready.</p>
              <form onSubmit={handleBooking}>
                <label>Your name<input value={booking.name} onChange={(e) => setBooking({ ...booking, name: e.target.value })} placeholder="Name for the table" autoComplete="name" /></label>
                <label>Email address<input type="email" value={booking.email} onChange={(e) => setBooking({ ...booking, email: e.target.value })} placeholder="you@example.com" autoComplete="email" /></label>
                <div className="booking-fields"><label>Date<input type="date" min={new Date().toISOString().slice(0, 10)} value={booking.date} onChange={(e) => setBooking({ ...booking, date: e.target.value })} /></label><label>Guests<select value={booking.guests} onChange={(e) => setBooking({ ...booking, guests: e.target.value })}>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}</select></label></div>
                <span className="time-label">PICK A TIME</span><div className="time-options">{["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"].map((time) => <button type="button" className={booking.time === time ? "chosen" : ""} key={time} onClick={() => setBooking({ ...booking, time })}>{time}</button>)}</div>
                {bookingError && <p className="form-error" role="alert">{bookingError}</p>}
                <button className="button button-lime booking-submit" type="submit">Request a table <ArrowRight size={16} /></button>
              </form>
              <div className="booking-meta"><span><Clock3 size={14} /> DAILY · 12 PM — 11 PM</span><span><MapPin size={14} /> DHAKA, BANGLADESH</span></div>
            </> : <div className="booking-confirm"><span className="confirm-icon"><Check size={22} /></span><span className="eyebrow">REQUEST RECEIVED</span><h2>We'll save<br /><em>you a seat.</em></h2><p>Thanks, {booking.name}. Your request for {booking.guests} on {booking.date} at {booking.time} is ready. Our team will confirm by email.</p><button className="quiet-link" onClick={() => setBookingDone(false)}>Edit your request <ArrowRight size={14} /></button></div>}
          </div>
        </section>

        <section className="drinks section-dark">
          <div className="section-heading reveal-up"><span className="eyebrow"><i /> SOMETHING TO SIP</span><h2>Raise a glass<br /><em>to good times.</em></h2><p>Bright, balanced and made for another round.</p></div>
          <div className="drinks-grid">{drinks.map(([number, name, description, image], index) => <article className={`drink-card image-reveal drink-card-${index + 1}`} key={name}><div className="drink-image"><img src={image} alt={name} loading="lazy" /><span>{number}</span><i className="drink-spark">✳</i></div><div className="drink-copy"><span>FORKWAVE / BAR</span><h3>{name}</h3><p>{description}</p></div></article>)}</div>
        </section>

        <section className="special section-dark">
          <div className="special-card image-reveal"><div className="special-image"><img src={dishes[0].image} alt="Hand-folded dumplings with dipping sauce" loading="lazy" /></div><div className="special-copy"><span className="eyebrow"><i /> ONLY HERE, FOR A LITTLE WHILE</span><span className="special-label">TODAY'S SPECIAL</span><h2>Hand-folded<br /><em>dim sum.</em></h2><p>Steamed to order, made by hand, and best enjoyed around a full table.</p><strong>৳ 695 <small>/ serving</small></strong><a className="button button-lime" href={routePath("reservations")}>Save me a seat <ArrowRight size={16} /></a></div><div className="special-seal">FRESH<br />DAILY <span>✳</span></div></div>
          <div className="special-ribbon"><span>HAND-FOLDED <i>✳</i> WOK-FIRED <i>✳</i> MADE TO SHARE <i>✳</i></span><span>HAND-FOLDED <i>✳</i> WOK-FIRED <i>✳</i> MADE TO SHARE <i>✳</i></span></div>
        </section>

        <section className="moods section-light">
          <div className="moods-heading reveal-up"><span className="eyebrow"><i /> PICK YOUR KIND OF EVENING</span><h2>EVERY NIGHT<br /><em>HAS A MOOD.</em></h2><p>Whatever the occasion, there's room at our table.</p></div>
          <div className="moods-grid">{moods.map(([title, description, image], index) => <article className={`mood-card image-reveal mood-${index + 1}`} key={title}><img src={image} alt={title} loading="lazy" /><div className="mood-shade" /><span className="mood-number">0{index + 1}</span><div className="mood-copy"><h3>{title}</h3><p>{description}</p><ArrowUpRight size={18} /></div></article>)}</div>
        </section>

        <section className="cooking" id="kitchen">
          <div className="cooking-frame"><div className="cooking-photo"><video ref={cookingVideoRef} className="cooking-video" muted loop playsInline preload="metadata" poster="/images/wok-flames-poster.webp" aria-label="Chef tossing food over a live wok flame"><source src="/videos/wok-flames.mp4" type="video/mp4" /></video></div></div><div className="cooking-overlay" />
          <div className="cooking-content"><span className="eyebrow cooking-kicker"><i /> A LITTLE HEAT. A LOT OF HEART.</span><h2><span className="cooking-line-a">TWO STATIONS.</span><br /><em className="cooking-line-b">ONE KITCHEN.</em></h2><p className="cooking-description">One flame for the wok. One steady hand for every fold. Every plate leaves our kitchen with a little story in it.</p><a href={routePath("menu")} className="quiet-link cooking-cta">Meet the menu <ArrowRight size={15} /></a></div>
          <div className="cooking-label"><span>FIRE / STEAM / SEASON</span><span>FORKWAVE KITCHEN FILM · 00:10</span></div>
        </section>

        <section className="story-page" id="story">
          <div className="story-hero">
            <div className="story-hero-copy">
              <span className="eyebrow"><i /> THE STORY OF FORK WAVE · EST. 2020</span>
              <h1 className="story-title">WHERE EVERY BITE<br /><em>BEGINS A NEW WAVE.</em></h1>
              <p className="story-intro">At Fork Wave, we believe food is more than something you eat. It’s an experience, a feeling, and a moment worth remembering.</p>
            </div>
            <figure className="story-image-frame"><img src="/images/dining-gathering.webp" alt="Friends sharing a meal around the table at Fork Wave" loading="lazy" /><figcaption className="story-image-note">GOOD FOOD. GOOD COMPANY. SINCE 2020.</figcaption></figure>
          </div>
          <div className="story-wave" aria-hidden="true"><svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 62C160 62 160 18 320 18s160 84 320 84 160-84 320-84 160 44 320 44 160-44 160-44"/><path d="M0 82c160 0 160-44 320-44s160 84 320 84 160-84 320-84 160 44 320 44 160-44 160-44"/></svg></div>
          <div className="story-copy-grid">
            <div className="story-copy-block story-lead"><span className="eyebrow"><i /> A TABLE FULL OF FLAVOR</span><h2>Many flavors.<br /><em>One warm welcome.</em></h2></div>
            <div className="story-copy-block story-prose">
              <p>Born from a passion for great taste and unforgettable experiences, Fork Wave brings together a world of flavors under one roof. From delicious appetizers and juicy burgers to comforting pasta, handcrafted pizzas, flavorful rice dishes, and tempting Arabian specialties, every dish is an invitation to explore something extraordinary.</p>
              <p>But the experience doesn’t end with food. Our collection of refreshing mojitos, signature mocktails, creamy milkshakes, rich frappes, iced coffees, and fresh juices adds another wave of excitement to every visit.</p>
              <p>We believe great food should bring people together, turn ordinary moments into special memories, and make every craving worth celebrating.</p>
              <p>Whether you’re sharing a meal with friends, enjoying a quiet moment, or simply treating yourself to something delicious, Fork Wave is here to make every moment flavorful.</p>
            </div>
          </div>
          <div className="story-pillars">
            <article className="story-pillar"><span>01</span><h3>Fresh flavors.</h3><p>Carefully prepared, full of character, and made to be enjoyed together.</p></article>
            <article className="story-pillar"><span>02</span><h3>Bold experiences.</h3><p>A world of tastes and a little sense of discovery in every visit.</p></article>
            <article className="story-pillar"><span>03</span><h3>Unforgettable moments.</h3><p>Good food that turns an ordinary day into a story worth keeping.</p></article>
          </div>
          <p className="story-philosophy"><span>Our philosophy is simple:</span> Fresh flavors. Bold experiences. Unforgettable moments.</p>
          <div className="story-signoff"><span className="eyebrow"><i /> ESTABLISHED 2020 · UTTARA, DHAKA</span><p>Welcome to Fork Wave.</p><strong>Ride the Wave.<br /><em>Taste the Difference.</em></strong></div>
        </section>

        <section className="visit-page section-light" id="visit">
          <div className="visit-copy"><span className="eyebrow"><i /> COME FIND YOUR TABLE</span><h2>MEET US IN<br /><em>UTTARA.</em></h2><p>For the long lunches, the late dinners, and everything delicious in between.</p><a className="button button-lime" href={routePath("reservations")}>Plan your visit <ArrowRight size={16} /></a></div>
          <div className="visit-details"><div className="visit-photo"><img src="/images/dining-interior.webp" alt="ForkWave restaurant dining room" loading="lazy" /></div><div className="visit-info"><article><span>FIND US</span><strong>Uttara, Dhaka<br />Bangladesh</strong></article><article><span>OPEN DAILY</span><strong>12:00 PM — 11:00 PM</strong></article><article><span>CALL THE RESTAURANT</span><a href="tel:+8801301448866">+880 1301-448866</a></article></div></div>
        </section>
      </main>

      <footer className="site-footer" id="footer">
        <div className="footer-wave" aria-hidden="true"><svg viewBox="0 0 1440 180" preserveAspectRatio="none"><path d="M0,100 C180,15 260,155 440,90 S710,15 900,90 S1200,150 1440,45" /><path d="M0,125 C180,40 260,180 440,115 S710,40 900,115 S1200,175 1440,70" /><path d="M0,150 C180,65 260,205 440,140 S710,65 900,140 S1200,200 1440,95" /></svg></div>
        <div className="footer-main"><div className="footer-brand-col"><a className="brand footer-brand" href="/"><img className="brand-symbol" src="/images/fork-wave-mark.svg" alt="" /><span>ForkWave<i>.</i></span></a><p>Ride the wave.<br />Taste the extraordinary.</p><span className="footer-social"><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={17} /></a><a href="https://www.facebook.com/forkwave" aria-label="Facebook">f</a></span></div>
          <div className="footer-column"><span className="eyebrow">EXPLORE</span><a href={routePath("our-story")}>Our story</a><a href={routePath("menu")}>The menu</a><a href={routePath("experience")}>The experience</a><a href={routePath("gallery")}>Gallery</a></div>
          <div className="footer-column"><span className="eyebrow">COME FIND US</span><p><MapPin size={15} /> Uttara, Dhaka,<br />Bangladesh</p><p><Phone size={14} /> +880 1301-448866</p></div>
          <div className="footer-column"><span className="eyebrow">WHEN WE'RE HERE</span><p>Every day<br />12:00 PM — 11:00 PM</p><a href={routePath("reservations")} className="footer-reserve">Find your table <ArrowUpRight size={14} /></a></div>
        </div><div className="footer-bottom"><span>© 2026 FORKWAVE. ALL RIGHTS RESERVED.</span><span className="footer-presenter">PRESENTED BY <b>VOYXER</b></span><a href="/">BACK TO TOP ↑</a></div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
