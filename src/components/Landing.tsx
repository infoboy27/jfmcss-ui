"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import type { StoredProject } from "@/lib/portfolio";

// ── Config ────────────────────────────────────────────────────────────────────
// Número de WhatsApp con código de país (RD = 1): +1 849 401 2358
const WHATSAPP_NUMBER = "18494012358";
type Lang = "es" | "en";

const LANG_COOKIE = "jfmcss-lang";

// ── i18n ──────────────────────────────────────────────────────────────────────
const I18N = {
  es: {
    navServices: "Servicios",
    navWork: "Trabajo",
    navAbout: "Nosotros",
    navContact: "Contacto",
    pill: "Respondemos en 24h",
    heroTitle1: "Tu idea,",
    heroTitle2: "convertida en app.",
    heroSub:
      "Apps móviles, plataformas web y automatización a la medida para empresas y emprendedores.",
    ctaPrimary: "Inicia tu proyecto",
    heroStats: [
      ["+30", "proyectos"],
      ["+10", "años"],
      ["100%", "a la medida"],
    ],
    servicesTitle: "Qué hacemos",
    workTitle: "Trabajo reciente",
    workPrev: "Anterior",
    workNext: "Siguiente",
    trustedLabel: "Confían en nosotros",
    trustedBody: "Clínicas y empresas que ya usan software hecho por JFMCSS.",
    aboutTitle: "Sobre nosotros",
    aboutBody:
      "JFMCSS es un estudio de software que combina ingeniería y diseño de producto para construir aplicaciones funcionales, escalables y fáciles de usar, desde el prototipo hasta producción.",
    contactTitle1: "¿Listo para",
    contactTitle2: "construir?",
    contactBody:
      "Cuéntanos qué quieres construir. Te respondemos en menos de 24 horas.",
    formName: "Nombre",
    formMessage: "¿Qué quieres construir?",
    formSend: "Inicia tu proyecto por WhatsApp",
    formThanks: "✓ Te llevamos a WhatsApp para enviar tu mensaje. Te contactaremos pronto.",
    waIntro: "Hola JFMCSS, quiero cotizar un proyecto.",
    waName: "Nombre",
    waMessage: "Mensaje",
    footerTag: "construido con código y café",
    waLabel: "Escríbenos por WhatsApp",
    waText: "Hola JFMCSS, quiero cotizar un proyecto",
    langButton: "EN",
    langLabel: "Switch to English",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    processTitle: "Cómo trabajamos",
    footerNav: "Secciones",
    footerContact: "Contacto",
    noImg: "sin imagen — agrégala en el admin",
  },
  en: {
    navServices: "Services",
    navWork: "Work",
    navAbout: "About",
    navContact: "Contact",
    pill: "We reply within 24h",
    heroTitle1: "Your idea,",
    heroTitle2: "turned into an app.",
    heroSub:
      "Custom mobile apps, web platforms and automation for companies and founders.",
    ctaPrimary: "Start your project",
    heroStats: [
      ["+30", "projects"],
      ["+10", "years"],
      ["100%", "custom built"],
    ],
    servicesTitle: "What we do",
    workTitle: "Recent work",
    workPrev: "Previous",
    workNext: "Next",
    trustedLabel: "Trusted by",
    trustedBody: "Clinics and companies already running software built by JFMCSS.",
    aboutTitle: "About us",
    aboutBody:
      "JFMCSS is a software studio combining engineering and product design to build functional, scalable, easy-to-use applications, from prototype to production.",
    contactTitle1: "Ready to",
    contactTitle2: "build?",
    contactBody: "Tell us what you want to build. We reply within 24 hours.",
    formName: "Name",
    formMessage: "What do you want to build?",
    formSend: "Start your project on WhatsApp",
    formThanks: "✓ Taking you to WhatsApp to send your message. We will get back to you soon.",
    waIntro: "Hi JFMCSS, I want a project quote.",
    waName: "Name",
    waMessage: "Message",
    footerTag: "built with code & coffee",
    waLabel: "Chat with us on WhatsApp",
    waText: "Hi JFMCSS, I want a project quote",
    langButton: "ES",
    langLabel: "Cambiar a español",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    processTitle: "How we work",
    footerNav: "Sections",
    footerContact: "Contact",
    noImg: "no image — add it in the admin",
  },
} as const;

// logos de clientes/proyectos para la franja "trusted by" — agrega más entradas
// aquí cuando tengamos nuevos logos (archivo en public/assets/clients/)
const TRUSTED_LOGOS: { name: string; img: string }[] = [
  { name: "Reset Bariatric Surgery", img: "/assets/clients/reset.png" },
  { name: "IMLA Wellness Center", img: "/assets/clients/imla.png" },
];

// Lucide icons (https://lucide.dev, ISC license — free for commercial use)
// Phosphor Icons duotone (https://phosphoricons.com, MIT license — free for commercial use)
// each icon has a soft background shape + a solid foreground shape, recolored to
// currentColor at two opacities so it reads well on the brand's gradient diamonds
const ICON_PATHS: Record<string, string> = {
  smartphone:
    '<path opacity="0.4" d="M192,56V200H64V56Z"/><path d="M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z"/>',
  code:
    '<path opacity="0.4" d="M240,128l-48,40H64L16,128,64,88H192Z"/><path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"/>',
  zap:
    '<path opacity="0.4" d="M96,240l16-80L48,136,160,16,144,96l64,24Z"/><path d="M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z"/>',
  database:
    '<path opacity="0.4" d="M216,80c0,26.51-39.4,48-88,48S40,106.51,40,80s39.4-48,88-48S216,53.49,216,80Z"/><path d="M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z"/>',
  "pen-tool":
    '<path opacity="0.4" d="M128,48,68.32,70.38a8,8,0,0,0-5.08,6.17L40,216l139.45-23.24a8,8,0,0,0,6.17-5.08L208,128Zm-4,104a20,20,0,1,1,20-20A20,20,0,0,1,124,152Z"/><path d="M248,92.68a15.86,15.86,0,0,0-4.69-11.31L174.63,12.68a16,16,0,0,0-22.63,0L123.57,41.11l-58,21.77A16.06,16.06,0,0,0,55.35,75.23L32.11,214.68A8,8,0,0,0,40,224a8.4,8.4,0,0,0,1.32-.11l139.44-23.24a16,16,0,0,0,12.35-10.17l21.77-58L243.31,104A15.87,15.87,0,0,0,248,92.68Zm-69.87,92.19L63.32,204l47.37-47.37a28,28,0,1,0-11.32-11.32L52,192.7,71.13,77.86,126,57.29,198.7,130ZM112,132a12,12,0,1,1,12,12A12,12,0,0,1,112,132Zm96-15.32L139.31,48l24-24L232,92.68Z"/>',
  "arrow-left-right":
    '<path opacity="0.4" d="M208,80v96H48V80Z"/><path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',
};

function Icon({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 256 256"
      width="26"
      height="26"
      fill="currentColor"
      dangerouslySetInnerHTML={{ __html: ICON_PATHS[name] }}
    />
  );
}

const SERVICES: Record<Lang, { icon: string; title: string; desc: string }[]> = {
  es: [
    { icon: "smartphone", title: "Apps móviles", desc: "Aplicaciones iOS y Android nativas o multiplataforma, desde el MVP hasta la publicación en tiendas." },
    { icon: "code", title: "Plataformas web", desc: "Portales, dashboards y productos SaaS con arquitecturas modernas y rendimiento real." },
    { icon: "zap", title: "Automatización", desc: "Flujos y procesos automatizados que eliminan trabajo manual e integran tus herramientas." },
    { icon: "database", title: "Infraestructura", desc: "Nodos, servidores, bases de datos y despliegues confiables, monitoreados y escalables." },
    { icon: "pen-tool", title: "Diseño de producto", desc: "UX/UI centrado en el usuario: de la idea al prototipo navegable antes de escribir código." },
    { icon: "arrow-left-right", title: "Integraciones & APIs", desc: "Conectamos sistemas: pagos, CRMs, datos externos y servicios de terceros vía API." },
  ],
  en: [
    { icon: "smartphone", title: "Mobile apps", desc: "Native or cross-platform iOS and Android apps, from MVP to app-store launch." },
    { icon: "code", title: "Web platforms", desc: "Portals, dashboards and SaaS products with modern architectures and real performance." },
    { icon: "zap", title: "Automation", desc: "Automated flows and processes that remove manual work and connect your tools." },
    { icon: "database", title: "Infrastructure", desc: "Nodes, servers, databases and reliable, monitored, scalable deployments." },
    { icon: "pen-tool", title: "Product design", desc: "User-centered UX/UI: from idea to clickable prototype before writing code." },
    { icon: "arrow-left-right", title: "Integrations & APIs", desc: "We connect systems: payments, CRMs, external data and third-party services via API." },
  ],
};

// Proceso en 3 pasos (sección "Sobre nosotros"); reemplaza las cifras que ya están en el hero.
const PROCESS: Record<Lang, { title: string; desc: string }[]> = {
  es: [
    { title: "Conversamos", desc: "Nos cuentas tu idea por WhatsApp y te respondemos en menos de 24 horas." },
    { title: "Diseñamos", desc: "Definimos alcance, pantallas y presupuesto antes de escribir código." },
    { title: "Construimos y lanzamos", desc: "Desarrollamos, probamos y publicamos tu app o plataforma." },
  ],
  en: [
    { title: "We talk", desc: "Tell us your idea on WhatsApp and we reply within 24 hours." },
    { title: "We design", desc: "We define scope, screens and budget before writing code." },
    { title: "We build and launch", desc: "We develop, test and ship your app or platform." },
  ],
};

// Proyectos reales (capturas con datos ficticios) que se muestran si el admin
// todavía no tiene proyectos guardados. Al guardar proyectos en /admin, esos mandan.
const FALLBACK_PROJECTS: Record<Lang, { tag: string; title: string; desc: string; img: string }[]> = {
  es: [
    { tag: "Gestión clínica", title: "Medisoft", desc: "Citas, pacientes, facturación e inventario para clínicas.", img: "/assets/work/medisoft-citas.png" },
    { tag: "Alquileres", title: "RentApp", desc: "Propiedades, contratos, pagos y mantenimiento en un panel.", img: "/assets/work/rentapp-pagos.png" },
    { tag: "IA + video", title: "ContentCreator", desc: "Genera y programa videos cortos con IA para varios canales.", img: "/assets/work/contentcreator-semana.png" },
  ],
  en: [
    { tag: "Clinic management", title: "Medisoft", desc: "Appointments, patients, billing and inventory for clinics.", img: "/assets/work/medisoft-citas.png" },
    { tag: "Rentals", title: "RentApp", desc: "Properties, leases, payments and maintenance in one dashboard.", img: "/assets/work/rentapp-pagos.png" },
    { tag: "AI + video", title: "ContentCreator", desc: "Generates and schedules short AI videos across channels.", img: "/assets/work/contentcreator-semana.png" },
  ],
};

// Cada tarjeta muestra un servicio principal y uno complementario (índices de SERVICES).
const SERVICE_TILES: [number, number][] = [
  [0, 4],
  [1, 5],
  [2, 3],
];

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5 13.9c-.2.6-1.2 1.1-1.7 1.2-.4 0-.9.2-3.1-.6-2.6-1-4.3-3.7-4.4-3.9-.1-.2-1.1-1.4-1.1-2.7s.7-1.9 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5s.7 1.8.8 1.9c.1.1.1.3 0 .5l-.4.6c-.1.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.1.1.5-.2 1.2z" />
    </svg>
  );
}

const HERO_MS = 4600;
const HERO_SLIDES = [
  {
    app: "Medisoft",
    laptop: "/assets/hero/medisoft-dashboard.webp",
    phone: "/assets/hero/medisoft-dashboard-mobile.webp",
    cursor: [24, 64],
    color: "#2563eb",
    icon: "M8 2v3M16 2v3M3.5 9h17M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 19 20.5H5A1.5 1.5 0 0 1 3.5 19V6A1.5 1.5 0 0 1 5 4.5Zm4 10 2 2 4-4",
    toast: { es: ["Cita confirmada por WhatsApp", "María Pérez · 10:30 a. m."], en: ["Appointment confirmed on WhatsApp", "María Pérez · 10:30 a.m."] },
  },
  {
    app: "RentApp",
    laptop: "/assets/hero/rentapp-dashboard.webp",
    phone: "/assets/hero/rentapp-pagos-mobile.webp",
    cursor: [7, 46],
    color: "#059669",
    icon: "M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
    toast: { es: ["Pago registrado", "RD$18,000 · Los Prados 2A"], en: ["Payment received", "RD$18,000 · Los Prados 2A"] },
  },
  {
    app: "ContentCreator",
    laptop: "/assets/hero/contentcreator-studio.webp",
    phone: "/assets/hero/contentcreator-semana-mobile.webp",
    cursor: [16, 81],
    color: "#f97316",
    icon: "M4 5.5h11a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 17V7A1.5 1.5 0 0 1 4 5.5Zm12.5 5 5-3v9l-5-3",
    toast: { es: ["Video publicado", "Vida con Dios · 07:00"], en: ["Video published", "Vida con Dios · 07:00"] },
  },
];

function splitWords(text: string, start: number) {
  const words = text.split(" ");
  return words.map((w, i) => (
    <Fragment key={i}>
      <span className="lp-word" style={{ animationDelay: `${0.15 + (start + i) * 0.12}s` }}>{w}</span>
      {i < words.length - 1 ? " " : null}
    </Fragment>
  ));
}

export default function Landing({
  initialLang,
  initialProjects,
}: {
  initialLang: Lang;
  initialProjects: StoredProject[];
}) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [sent, setSent] = useState(false);
  const [slide, setSlide] = useState(0);
  const [cycle, setCycle] = useState(0);
  const devicesRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => {
      if (document.hidden) return setCycle((c) => c + 1);
      setSlide((s) => (s + 1) % HERO_SLIDES.length);
    }, HERO_MS);
    return () => window.clearTimeout(id);
  }, [slide, cycle]);
  const onDevicesMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = devicesRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}`);
    el.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 8}`);
  };
  const onDevicesLeave = () => {
    devicesRef.current?.style.setProperty("--rx", "0");
    devicesRef.current?.style.setProperty("--ry", "0");
  };
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFloat, setShowFloat] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: false });
  const track = useRef<HTMLDivElement>(null);

  const es = lang === "es";
  const t = I18N[lang];
  const portfolio = initialProjects.length ? initialProjects : null;

  const saveLang = (next: Lang) => {
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    localStorage.setItem(LANG_COOKIE, next);
  };

  useEffect(() => {
    // quien eligió idioma antes de la cookie lo tiene solo en localStorage
    const saved = localStorage.getItem(LANG_COOKIE);
    if (!document.cookie.includes(`${LANG_COOKIE}=`) && (saved === "es" || saved === "en") && saved !== initialLang) {
      setLang(saved);
      saveLang(saved);
    }
  }, [initialLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // botón flotante: aparece al pasar el hero y se oculta cuando se ve el formulario
  useEffect(() => {
    let contactVisible = false;
    const update = () => setShowFloat(window.scrollY > 560 && !contactVisible);
    const contact = document.getElementById("contacto");
    const io = contact
      ? new IntersectionObserver(([e]) => {
          contactVisible = e.isIntersecting;
          update();
        })
      : null;
    if (contact && io) io.observe(contact);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", update);
      io?.disconnect();
    };
  }, []);

  // flechas del carrusel: se desactivan en los extremos
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const toggleLang = () => {
    const next: Lang = es ? "en" : "es";
    setLang(next);
    saveLang(next);
  };

  const scrollWork = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".lp-shot");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 400) + 20), behavior: "smooth" });
  };

  const projects = portfolio
    ? portfolio.map((pr) => ({
        tag: (es ? pr.tag : pr.tagEn || pr.tag) || "",
        title: (es ? pr.title : pr.titleEn || pr.title) || "",
        desc: (es ? pr.desc : pr.descEn || pr.desc) || "",
        img: pr.img || null,
      }))
    : FALLBACK_PROJECTS[lang];

  const waNumber = WHATSAPP_NUMBER.replace(/[^0-9]/g, "");
  const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(t.waText)}`;

  return (
    <div className="lp" id="top">
      {/* NAV */}
      <nav className={`lp-nav lp-wrap${menuOpen ? " open" : ""}`}>
        <a href="#top" className="lp-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo-nav.png" alt="" width={38} height={38} />
          <span>JFMCSS</span>
        </a>
        <div className="lp-nav-links" id="lp-menu" onClick={() => setMenuOpen(false)}>
          <a href="#servicios">{t.navServices}</a>
          <a href="#trabajo">{t.navWork}</a>
          <a href="#nosotros">{t.navAbout}</a>
          <a href="#contacto">{t.navContact}</a>
        </div>
        <div className="lp-nav-end">
          <button type="button" className="lp-lang" onClick={toggleLang} aria-label={t.langLabel}>
            <span className={es ? "on" : ""}>ES</span>
            <span className={es ? "" : "on"}>EN</span>
          </button>
          <button
            type="button"
            className="lp-burger"
            aria-expanded={menuOpen}
            aria-controls="lp-menu"
            aria-label={menuOpen ? t.menuClose : t.menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* HERO */}
      <header className="lp-wrap">
        <div className="lp-hero">
          <div className="lp-hero-copy">
            <span className="lp-pill">{t.pill}</span>
            <h1>
              {splitWords(t.heroTitle1, 0)} <u>{splitWords(t.heroTitle2, t.heroTitle1.split(" ").length)}</u>
            </h1>
            <p>{t.heroSub}</p>
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="lp-btn">
              <WhatsAppIcon size={22} />
              {t.ctaPrimary}
            </a>
            <div className="lp-hero-stats">
              {t.heroStats.map(([v, l]) => (
                <span key={l}>
                  <b>{v}</b> {l}
                </span>
              ))}
            </div>
          </div>
          <div className="lp-devices" ref={devicesRef} onMouseMove={onDevicesMove} onMouseLeave={onDevicesLeave}>
            <div className="lp-device-tabs" role="tablist" aria-label="Apps">
              {HERO_SLIDES.map((sl, i) => (
                <button
                  key={sl.app}
                  type="button"
                  role="tab"
                  aria-selected={i === slide}
                  className={i === slide ? "on" : ""}
                  onClick={() => setSlide(i)}
                >
                  <span className="lp-tab-dot" style={{ background: sl.color }} />
                  {sl.app}
                  {i === slide && <span className="lp-tab-bar" key={`bar-${slide}-${cycle}`} style={{ animationDuration: `${HERO_MS}ms` }} />}
                </button>
              ))}
            </div>
            <div className="lp-toast" key={`toast-${slide}-${cycle}`} style={{ animationDuration: `${HERO_MS}ms` }} aria-live="polite">
              <span className="lp-toast-icon" style={{ background: HERO_SLIDES[slide].color }}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={HERO_SLIDES[slide].icon} />
                </svg>
              </span>
              <span>
                <small>{HERO_SLIDES[slide].app}</small>
                <b>{HERO_SLIDES[slide].toast[lang][0]}</b>
                <em>{HERO_SLIDES[slide].toast[lang][1]}</em>
              </span>
            </div>
            <div className="lp-laptop">
              {HERO_SLIDES.map((sl, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={sl.laptop}
                  src={sl.laptop}
                  alt={i === slide ? `${sl.app}` : ""}
                  className={`lp-screen${i === slide ? " is-on" : i === (slide + HERO_SLIDES.length - 1) % HERO_SLIDES.length ? " is-off" : ""}`}
                />
              ))}
              <span className="lp-glare" key={`gl-${slide}-${cycle}`} />
              <span
                className="lp-cursor"
                key={`cur-${slide}-${cycle}`}
                style={{ "--x": `${HERO_SLIDES[slide].cursor[0]}%`, "--y": `${HERO_SLIDES[slide].cursor[1]}%`, animationDuration: `${HERO_MS}ms` } as React.CSSProperties}
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="M4 2.5 19 13l-6.6 1.2L16 21l-2.6 1.2-3.6-6.8L5 20Z" fill="#0f1a2e" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <i />
              </span>
            </div>
            <div className="lp-phone">
              {HERO_SLIDES.map((sl, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={sl.phone}
                  src={sl.phone}
                  alt=""
                  className={`lp-screen${i === slide ? " is-on" : i === (slide + HERO_SLIDES.length - 1) % HERO_SLIDES.length ? " is-off" : ""}`}
                />
              ))}
              <span className="lp-glare" key={`glp-${slide}-${cycle}`} />
              <span className="lp-tap" key={`tap-${slide}-${cycle}`} style={{ animationDuration: `${HERO_MS}ms` }} />
            </div>
          </div>
        </div>
      </header>

      {/* CONFÍAN EN NOSOTROS */}
      <section className="lp-wrap lp-trust-wrap" aria-labelledby="lp-trust-title">
        <div className="lp-trust">
          <div className="lp-trust-copy">
            <h2 id="lp-trust-title">{t.trustedLabel}</h2>
            <p>{t.trustedBody}</p>
          </div>
          <ul className="lp-trust-logos">
            {TRUSTED_LOGOS.map((logo) => (
              <li key={logo.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo.img} alt={logo.name} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="lp-wrap lp-section">
        <h2>{t.servicesTitle}</h2>
        <div className="lp-tiles">
          {SERVICE_TILES.map(([main, extra]) => {
            const svc = SERVICES[lang][main];
            const plus = SERVICES[lang][extra];
            return (
              <div className="lp-tile" key={svc.icon}>
                <div className="lp-tile-icon">
                  <Icon name={svc.icon} />
                </div>
                <div>
                  <h3>{svc.title}</h3>
                  <p>{svc.desc}</p>
                  <small>+ {plus.title}</small>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* TRABAJO */}
      <section id="trabajo" className="lp-wrap lp-section lp-section-tight">
        <div className="lp-row">
          <h2>{t.workTitle}</h2>
          <div className="lp-arrows">
            <button type="button" onClick={() => scrollWork(-1)} aria-label={t.workPrev} disabled={edges.start}>←</button>
            <button type="button" onClick={() => scrollWork(1)} aria-label={t.workNext} disabled={edges.end}>→</button>
          </div>
        </div>
        <div className="lp-carousel" ref={track}>
          {projects.map((pr, i) => (
            <article className="lp-shot" key={`${pr.title}-${i}`}>
              <div className="lp-shot-img">
                {pr.img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={pr.img} alt={pr.title} loading="lazy" />
                ) : (
                  <div className="lp-shot-empty">{t.noImg}</div>
                )}
              </div>
              <div className="lp-shot-meta">
                <h3>{pr.title}</h3>
                {pr.tag && <span className="lp-chip">{pr.tag}</span>}
              </div>
              {pr.desc && <p>{pr.desc}</p>}
            </article>
          ))}
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="lp-wrap lp-section lp-section-tight">
        <div className="lp-about">
          <div>
            <h2>{t.aboutTitle}</h2>
            <p>{t.aboutBody}</p>
          </div>
          <div className="lp-process">
            <h3>{t.processTitle}</h3>
            <ol>
              {PROCESS[lang].map((step, i) => (
                <li key={step.title}>
                  <b>{i + 1}</b>
                  <div>
                    <strong>{step.title}</strong>
                    <span>{step.desc}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="lp-wrap">
        <div className="lp-band">
          <div>
            <h2>
              {t.contactTitle1} <span>{t.contactTitle2}</span>
            </h2>
            <p>{t.contactBody}</p>
            <a className="lp-mail" href="mailto:hello@jfmcss.com">hello@jfmcss.com</a>
          </div>
          {sent ? (
            <div className="lp-thanks">{t.formThanks}</div>
          ) : (
            <form
              className="lp-form"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const msg = [
                  t.waIntro,
                  "",
                  `${t.waName}: ${fd.get("name")}`,
                  `${t.waMessage}: ${fd.get("message")}`,
                ].join("\n");
                window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
                setSent(true);
              }}
            >
              <input name="name" required placeholder={t.formName} aria-label={t.formName} />
              <textarea name="message" required rows={4} placeholder={t.formMessage} aria-label={t.formMessage} />
              <button type="submit" className="lp-btn">
                <WhatsAppIcon size={20} />
                {t.formSend}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="lp-footer lp-wrap">
        <div className="lp-footer-brand">
          <a href="#top" className="lp-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-nav.png" alt="" width={38} height={38} />
            <span>JFMCSS</span>
          </a>
          <p>{t.heroSub}</p>
        </div>
        <nav aria-label={t.footerNav}>
          <h4>{t.footerNav}</h4>
          <a href="#servicios">{t.navServices}</a>
          <a href="#trabajo">{t.navWork}</a>
          <a href="#nosotros">{t.navAbout}</a>
          <a href="#contacto">{t.navContact}</a>
        </nav>
        <div>
          <h4>{t.footerContact}</h4>
          <a href={waLink} target="_blank" rel="noopener noreferrer">WhatsApp · +1 849 401 2358</a>
          <a href="mailto:hello@jfmcss.com">hello@jfmcss.com</a>
        </div>
        <div className="lp-footer-bottom">
          <span>© 2026 JFMCSS</span>
          <span>{t.footerTag}</span>
        </div>
      </footer>

      {/* WHATSAPP FLOTANTE */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className={`lp-float${showFloat ? " show" : ""}`}
        aria-label={t.waLabel}
        tabIndex={showFloat ? 0 : -1}
      >
        <WhatsAppIcon size={24} />
        <span>{t.waLabel}</span>
      </a>
    </div>
  );
}
