/* Portfolio — Material Design 3 Expressive (package: material, md3.io) */

import "material/styles/base-elements";
import "material/elements/css/button";
import "material/elements/css/icon-button";
import "material/elements/css/fab";
import "material/elements/css/snackbar";
import "material/elements/css/carousel.css";
import "material/elements/css/loading-indicator.css";
import { defineButton, defineIconButton, defineFab, defineSnackbar } from "material/elements";
import { createCarousel } from "material/components/carousel";
import { createLoadingIndicator } from "material/components/loading-indicator";
import "../css/styles.css";

defineButton();
defineIconButton();
defineFab();
defineSnackbar();

/* ---------------- Icons (Material Symbols paths, inlined) ---------------- */
const svg = (body, stroke = false) =>
  `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" ${
    stroke
      ? 'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"'
      : 'fill="currentColor"'
  }>${body}</svg>`;

const icons = {
  moon: svg('<path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.39 5.39 0 0 1-4.4 2.26 5.4 5.4 0 0 1-5.4-5.4c0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"/>'),
  sun: svg(
    '<circle cx="12" cy="12" r="4.2"/><path d="M12 1.8v2.4M12 19.8v2.4M1.8 12h2.4M19.8 12h2.4M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M19.4 4.6l-1.7 1.7M6.3 17.7l-1.7 1.7"/>',
    true
  ),
  menu: svg('<path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/>'),
  close: svg('<path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>'),
  copy: svg('<path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z"/>'),
  up: svg('<path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8z"/>'),
  chevronLeft: svg('<path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>'),
  chevronRight: svg('<path d="M8.59 16.59 10 18l6-6-6-6-1.41 1.41L13.17 12z"/>'),
};

/* ---------------- Theme ---------------- */
const root = document.documentElement;
const THEME_KEY = "portfolio-theme";
const themeBtn = document.getElementById("theme-toggle");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

function setTheme(theme, persist) {
  const isDark = theme === "dark";
  root.dataset.theme = theme;
  root.dataset.themeMode = theme;
  if (themeBtn) {
    themeBtn.setAttribute("icon", isDark ? icons.sun : icons.moon);
    themeBtn.setAttribute("aria-label", isDark ? "Ganti tema terang" : "Ganti tema gelap");
  }
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute("content", isDark ? "#1A110F" : "#FFF8F6");
  });
  if (persist) {
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* storage disabled */ }
  }
}

let savedTheme = null;
try { savedTheme = localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
setTheme(savedTheme || (systemDark.matches ? "dark" : "light"), false);

themeBtn?.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
});

systemDark.addEventListener("change", (event) => {
  let persisted = null;
  try { persisted = localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
  if (!persisted) setTheme(event.matches ? "dark" : "light", false);
});

/* Icons for the other components */
document.getElementById("drawer-open")?.setAttribute("icon", icons.menu);
document.getElementById("drawer-close")?.setAttribute("icon", icons.close);
document.getElementById("copy-email")?.setAttribute("icon", icons.copy);
document.getElementById("projects-prev")?.setAttribute("icon", icons.chevronLeft);
document.getElementById("projects-next")?.setAttribute("icon", icons.chevronRight);
const fab = document.getElementById("to-top");
fab?.setAttribute("icon", icons.up);

/* ---------------- Ripple for plain anchors ---------------- */
document.addEventListener("pointerdown", (event) => {
  const host = event.target.closest(".ripple");
  if (!host) return;
  const rect = host.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;
  const wave = document.createElement("span");
  wave.className = "ripple__wave";
  wave.style.width = wave.style.height = `${size}px`;
  wave.style.left = `${event.clientX - rect.left - size / 2}px`;
  wave.style.top = `${event.clientY - rect.top - size / 2}px`;
  host.appendChild(wave);
  wave.addEventListener("animationend", () => wave.remove(), { once: true });
});

/* ---------------- Navigation drawer ---------------- */
const drawer = document.getElementById("drawer");
const scrim = document.getElementById("scrim");
const openBtn = document.getElementById("drawer-open");
const closeBtn = document.getElementById("drawer-close");
let lastFocused = null;

/* Custom elements focus their inner control, not the host. */
const focusControl = (el) => {
  if (!el) return;
  const inner = el.shadowRoot?.querySelector("button, [tabindex]");
  (inner || el).focus();
};

function setDrawer(open) {
  if (!drawer || !scrim) return;
  drawer.classList.toggle("is-open", open);
  scrim.classList.toggle("is-open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  openBtn?.setAttribute("aria-expanded", String(open));
  root.classList.toggle("is-drawer-open", open);
  if (open) {
    lastFocused = document.activeElement;
    focusControl(closeBtn);
  } else {
    const restore = lastFocused && document.contains(lastFocused) ? lastFocused : openBtn;
    focusControl(restore);
    lastFocused = null;
  }
}

/* Focus stays inside the open drawer, including controls inside shadow roots. */
const deepActive = () => {
  let el = document.activeElement;
  while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
  return el;
};

const drawerFocusables = () => {
  if (!drawer) return [];
  const items = Array.from(
    drawer.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])')
  );
  if (closeBtn && !items.includes(closeBtn)) items.unshift(closeBtn);
  return items.filter((el) => el.getClientRects().length > 0);
};

const ownsFocus = (el, active) =>
  el === active || el.contains(active) || Boolean(el.shadowRoot?.contains(active));

openBtn?.addEventListener("click", () => setDrawer(true));
closeBtn?.addEventListener("click", () => setDrawer(false));
scrim?.addEventListener("click", () => setDrawer(false));
drawer?.querySelectorAll(".drawer-link, .drawer__foot a").forEach((link) => {
  link.addEventListener("click", () => setDrawer(false));
});

document.addEventListener("keydown", (event) => {
  if (!drawer?.classList.contains("is-open")) return;

  if (event.key === "Escape") {
    setDrawer(false);
    return;
  }

  if (event.key !== "Tab") return;

  const items = drawerFocusables();
  if (items.length < 2) return;

  const active = deepActive();
  const index = items.findIndex((el) => ownsFocus(el, active));
  const last = items.length - 1;

  if (index === -1) {
    event.preventDefault();
    focusControl(items[event.shiftKey ? last : 0]);
  } else if (event.shiftKey && index === 0) {
    event.preventDefault();
    focusControl(items[last]);
  } else if (!event.shiftKey && index === last) {
    event.preventDefault();
    focusControl(items[0]);
  }
});

window.matchMedia("(min-width: 1001px)").addEventListener("change", (event) => {
  if (event.matches) setDrawer(false);
});

/* ---------------- Snackbar (m-snackbar) ---------------- */
const snackbar = document.getElementById("snackbar");

function showSnackbar(message) {
  if (!snackbar) return;
  snackbar.setAttribute("message", message);
  snackbar.show();
}

/* ---------------- Copy email ---------------- */
document.getElementById("copy-email")?.addEventListener("click", async () => {
  const email = "mrizqibintangr69@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    showSnackbar(`Alamat email disalin: ${email}`);
  } catch (error) {
    showSnackbar(`Salin manual: ${email}`);
  }
});

/* ---------------- Scroll state: app bar + FAB ---------------- */
const appBar = document.querySelector(".app-bar");
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  appBar?.classList.toggle("is-scrolled", y > 8);
  const visible = y > 480;
  if (fab) {
    fab.classList.toggle("is-visible", visible);
    fab.setAttribute("aria-hidden", String(!visible));
    fab.tabIndex = visible ? 0 : -1;
  }
  ticking = false;
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(onScroll);
  }
}, { passive: true });
onScroll();

fab?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------------- Active nav link ---------------- */
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];
if ("IntersectionObserver" in window && sections.length) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.hash === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((section) => navObserver.observe(section));
}

/* ---------------- Bounce untuk setiap item di tiap section ---------------- */
const itemScopes = document.querySelectorAll(
  ".section__head, .about__text, .about__grid, .timeline, .contact-card"
);
itemScopes.forEach((scope) => {
  [...scope.children].forEach((item) => {
    if (item.hasAttribute("aria-hidden")) return;
    item.classList.add("reveal");
  });
});

/* ---------------- Project carousel (material engine) ---------------- */
const projectsGrid = document.getElementById("projects");
const projectsControls = document.getElementById("projects-controls");

if (projectsGrid && projectsControls) {
  const cards = [...projectsGrid.children];
  if (cards.length) {
    try {
      const carousel = createCarousel({
        variant: "multi-browse",
        loop: true,
        itemWidth: 560,
        gap: 20,
        padding: 0,
        cornerRadius: 48,
        ariaLabel: "Proyek pilihan",
        class: "projects-carousel",
        slides: cards.map((card) => ({
          content: card,
          title: card.querySelector("h3")?.textContent?.trim() || "Proyek",
        })),
      });

      cards.forEach((card) => card.classList.remove("reveal"));
      projectsGrid.replaceWith(carousel.element);

      const indexLabel = document.getElementById("project-index");
      const totalLabel = document.getElementById("project-total");
      if (totalLabel) totalLabel.textContent = String(cards.length).padStart(2, "0");

      const updateCount = (value) => {
        if (indexLabel) indexLabel.textContent = String(value + 1).padStart(2, "0");
      };
      carousel.on("change", (payload) => {
        updateCount(payload?.value ?? carousel.getCurrentSlide());
      });

      document.getElementById("projects-prev")?.addEventListener("click", () => carousel.prev());
      document.getElementById("projects-next")?.addEventListener("click", () => carousel.next());
      projectsControls.hidden = false;
    } catch (error) {
      console.error("Carousel proyek gagal dimuat:", error);
    }
  }
}

/* ---------------- Reveal bounce on scroll ---------------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
);

document.documentElement.classList.add("reveal-ready");
document.querySelectorAll(".reveal").forEach((el) => {
  const siblings = el.parentElement ? [...el.parentElement.children] : [];
  const index = Math.max(0, siblings.indexOf(el));
  el.style.setProperty("--reveal-delay", `${Math.min(index, 6) * 70}ms`);
  revealObserver.observe(el);
});

/* ---------------- Footer year ---------------- */
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

/* ---------------- Splash screen (2 detik) ---------------- */
const SPLASH_DURATION = 2000;
const splash = document.getElementById("splash");
const splashSlot = document.getElementById("splash-indicator");

if (splash) {
  if (splashSlot) {
    try {
      const indicator = createLoadingIndicator({
        contained: true,
        size: 64,
        ariaLabel: "Memuat portofolio",
      });
      splashSlot.appendChild(indicator.element);
    } catch (error) {
      console.error("Loading indicator gagal dimuat:", error);
    }
  }

  const showPage = () => {
    splash.classList.add("is-done");
    document.documentElement.classList.remove("is-loading");
    // Panel splash meluncur ke atas (680ms); buang setelah selesai.
    window.setTimeout(() => splash.remove(), 760);
  };

  window.setTimeout(showPage, SPLASH_DURATION);
}
