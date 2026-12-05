import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Check,
  ChevronDown,
  MapPin,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import SwitchBoard from "../assets/switch-board.png";
import BOT24 from "../assets/BOT24.jpg";
import DorsumWatch from "../assets/dorsum-watch.png";

const SITE_URL = typeof window !== "undefined" ? `${window.location.origin}${window.location.pathname}` : "";

/**
 * Temporary visual assets.
 * Replace these URLs with imports from src/assets when your final images are ready.
 */
/**
 * IMAGE URLS
 * Paste your final image URLs below. Keep a value as "" to leave that image area
 * empty until you are ready. You can also replace a URL with an imported asset.
 */
const PH = {
  sketches: "https://i.pinimg.com/736x/97/df/fd/97dffd9f9a8b86c86ea9d44f3e0d01de.jpg",   // Industrial Design / inline hero image
  desk: "https://i.pinimg.com/1200x/12/a9/59/12a9594fa422f92c6eb5953cbc5f12b4.jpg",       // Concept Development / AERON project
  prototype: "https://i.pinimg.com/736x/91/21/db/9121db94d01782e3b7391c0d45d729b5.jpg",  // 3D Modelling
  printer: "https://i.pinimg.com/736x/dc/02/ab/dc02abd022bf719fae5c365d7ee1212b.jpg",    // Prototype Direction
  materials: "https://i.pinimg.com/736x/9f/02/d2/9f02d2d46b8db9c7b3177d0259c2701e.jpg",  // Packaging & Product Identity
  product: "https://i.pinimg.com/1200x/65/cf/39/65cf39f34d5a443b4e3f6185aa97314a.jpg",    // Product Visualisation / Bharat project
  hero: "https://i.pinimg.com/1200x/7e/71/17/7e7117308d4c426c22361d43a6feaea3.jpg",       // Main homepage hero image
};

const services = [
  {
    number: "01",
    title: "Industrial Design",
    desc: "Distinctive product forms shaped around purpose, usability, character and the people who use them.",
    image: PH.sketches,
    tag: "Form & function",
  },
  {
    number: "02",
    title: "Product Concept Development",
    desc: "Turning early thoughts, rough sketches and opportunities into clear, considered product concepts.",
    image: PH.desk,
    tag: "Ideas into direction",
  },
  {
    number: "03",
    title: "3D Modelling",
    desc: "Developing product geometry and detailed digital models to communicate form, proportion and construction intent.",
    image: PH.prototype,
    tag: "Digital development",
  },
  {
    number: "04",
    title: "Product Visualisation",
    desc: "High-quality product renders and visual presentations that make an idea easier to understand and evaluate.",
    image: PH.product,
    tag: "Visual storytelling",
  },
  {
    number: "05",
    title: "Prototype Direction",
    desc: "Exploring materials, components and prototype pathways to help move promising concepts towards validation.",
    image: PH.printer,
    tag: "From screen to sample",
  },
  {
    number: "06",
    title: "Packaging & Product Identity",
    desc: "Creating a coherent product experience through thoughtful packaging, details and visual language.",
    image: PH.materials,
    tag: "The complete experience",
  },
];

const upcomingServices = [
  "Physical prototyping",
  "Material & finish exploration",
  "Manufacturing collaboration",
];

/**
 * SELECTED CONCEPTS & EXPLORATIONS
 * Add, remove or reorder project objects here. Each card is driven by this array.
 * Replace image: PH.* with your own URL, e.g. image: "https://your-image-url.jpg".
 */
const projects = [
  {
    title: "Switch Board",
    category: "Electrical controls · Product concept",
    description: "A contemporary electrical control panel that brings a tactile toggle, a precision rotary regulator and useful environmental information into one considered interface.",
    image: SwitchBoard,
    index: "01",
  },
  {
    title: "BOT24",
    category: "Companion technology · Product concept",
    description: "A compact, expressive AI companion concept imagined to make everyday reminders, planning and wellbeing routines feel more approachable.",
    image: BOT24,
    index: "02",
  },
  {
    title: "Dorsum Watch",
    category: "Wearable object · Product concept",
    description: "A minimal timepiece concept that moves beyond the conventional wristwatch, exploring a distinctive placement across the back of the hand.",
    image: DorsumWatch,
    index: "03",
  },
 
];

const process = [
  {
    no: "01",
    title: "Discover",
    description: "We understand the idea, its intended users, context, constraints and the opportunity behind the product.",
  },
  {
    no: "02",
    title: "Explore",
    description: "We sketch, research references and explore multiple directions before refining the strongest concept.",
  },
  {
    no: "03",
    title: "Develop",
    description: "We build the design through 3D modelling, material thinking, visualisation and iterative refinement.",
  },
  {
    no: "04",
    title: "Move forward",
    description: "We prepare clear design outputs and identify practical next steps for prototyping or manufacturing partners.",
  },
];

const cities = ["Concept design", "3D development", "Visualisation", "Collaboration"];

const faqs = [
  {
    q: "What does Haris Design Studio do?",
    a: "Haris Design Studio develops product ideas through industrial design, concept development, 3D modelling, product visualisation, prototype direction, and packaging and product identity.",
  },
  {
    q: "Can I approach you with only an idea or a rough sketch?",
    a: "Absolutely. An early thought, a problem you want to solve or a rough sketch is enough to begin a conversation. We can help define the opportunity and recommend a practical design starting point.",
  },
  {
    q: "Do you manufacture products?",
    a: "Our focus is product design and development. We can help prepare design direction and explore prototype or manufacturing pathways, then collaborate with suitable fabrication and manufacturing partners where needed.",
  },
  {
    q: "What do I receive at the end of a project?",
    a: "Deliverables depend on the agreed scope and may include concept sketches, refined design direction, 3D models, product renders, design presentations and documentation for the next development stage.",
  },
  {
    q: "How do we get started?",
    a: "Share your idea, goals, references and any constraints through the contact page. We will review the opportunity and discuss a suitable scope and next steps.",
  },
];

const PillImage = ({ src, alt }: { src: string; alt: string }) => (
  <span className="h2c-inline-image" aria-label={alt} role="img">
    <img src={src || undefined} alt="" aria-hidden="true" />
  </span>
);

const ActionLink = ({
  to,
  children,
  light = false,
}: {
  to: string;
  children: React.ReactNode;
  light?: boolean;
}) => (
  <Link
    to={to}
    className={`h2c-action ${light ? "h2c-action-light" : "h2c-action-dark"}`}
  >
    <span>{children}</span>
    <span className="h2c-action-icon"><ArrowUpRight size={17} /></span>
  </Link>
);

const Home = () => {
  const [activeService, setActiveService] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(
      ".h2c-home section:not(:first-of-type)"
    );
    sections.forEach((section) => section.classList.add("h2c-reveal-on-scroll"));

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.10, rootMargin: "0px 0px -40px 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Haris Design Studio | Industrial & Product Design";

    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const createdMeta = !meta;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    const previousDescription = meta.content;
    meta.content =
      "Haris Design Studio shapes thoughtful product concepts through industrial design, 3D modelling, product visualisation and design development.";

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const createdCanonical = !canonical;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    const previousCanonical = canonical.href;
    canonical.href = SITE_URL;

    return () => {
      document.title = previousTitle;
      if (createdMeta) meta?.remove();
      else if (meta) meta.content = previousDescription;
      if (createdCanonical) canonical?.remove();
      else if (canonical) canonical.href = previousCanonical;
    };
  }, []);

  return (
    <main className="h2c-home">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Open+Sans:wght@400;500;600;700&family=Sora:wght@400;500;600;700;800&display=swap');

        .h2c-home {
          --h2c-bg: #F8F9FA;
          --h2c-ink: #101211;
          --h2c-accent: #50DC7D;
          --h2c-muted: #777D79;
          --h2c-line: rgba(16,18,17,.14);
          width: 100%;
          overflow: clip;
          background: var(--h2c-bg);
          color: var(--h2c-ink);
          font-family: "Open Sans", ui-sans-serif, system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        .h2c-home * { box-sizing: border-box; }
        .h2c-display { font-family: "Sora", "Open Sans", sans-serif; font-weight: 700; letter-spacing: -.075em; }
        .h2c-mono { font-family: "DM Mono", monospace; letter-spacing: .04em; text-transform: uppercase; }
        .h2c-wrap { width: min(100% - 48px, 1480px); margin-inline: auto; }
        .h2c-kicker { display:flex; align-items:center; gap:10px; color:#626964; font: 11px "DM Mono",monospace; letter-spacing:.1em; text-transform:uppercase; }
        .h2c-kicker:before { content:""; width:8px; height:8px; border-radius:50%; background:var(--h2c-accent); box-shadow:0 0 0 4px rgba(80,220,125,.14); }
        .h2c-inline-image { display:inline-flex; width:.92em; height:.55em; margin:0 .08em; border-radius:999px; overflow:hidden; vertical-align:middle; transform:translateY(-.07em); }
        .h2c-inline-image img { width:100%; height:100%; object-fit:cover; }
        .h2c-action { min-height:54px; display:inline-flex; align-items:center; justify-content:space-between; gap:24px; padding:7px 8px 7px 23px; border-radius:999px; font-size:13px; font-weight:650; text-decoration:none; transition:transform .25s ease,background .25s ease; }
        .h2c-action:hover { transform:translateY(-3px); }
        .h2c-action-dark { background:var(--h2c-ink); color:white; }
        .h2c-action-light { border:1px solid var(--h2c-line); color:var(--h2c-ink); background:transparent; }
        .h2c-action-icon { width:38px; height:38px; display:grid; place-items:center; border-radius:50%; background:var(--h2c-accent); color:var(--h2c-ink); }
        .h2c-marquee-track { display:flex; width:max-content; animation:h2c-marquee 34s linear infinite; }
        @keyframes h2c-marquee { to { transform:translateX(-50%); } }
        .h2c-reveal { animation:h2c-rise .8s cubic-bezier(.2,.7,.2,1) both; }
        @keyframes h2c-rise { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        .h2c-service-row { display:grid; grid-template-columns:54px minmax(0,1fr) 48px; gap:18px; align-items:center; padding:25px 0; border-top:1px solid var(--h2c-line); text-decoration:none; color:inherit; }
        .h2c-service-row:last-child { border-bottom:1px solid var(--h2c-line); }
        .h2c-service-row .h2c-service-title { transition:transform .3s ease,color .3s ease; }
        .h2c-service-row:hover .h2c-service-title, .h2c-service-row.is-active .h2c-service-title { transform:translateX(7px); color:var(--h2c-ink); }
        .h2c-service-row .h2c-service-arrow { transition:background .25s ease,transform .25s ease; }
        .h2c-service-row:hover .h2c-service-arrow, .h2c-service-row.is-active .h2c-service-arrow { background:var(--h2c-accent); transform:rotate(45deg); border-color:var(--h2c-accent); }
        .h2c-work-card img { transition:transform .8s cubic-bezier(.2,.7,.2,1); }
        .h2c-work-card:hover img { transform:scale(1.055); }
        .h2c-work-card:after { content:""; position:absolute; inset:35% 0 0; background:linear-gradient(transparent,rgba(16,18,17,.72)); pointer-events:none; }
        .h2c-faq-content { display:grid; grid-template-rows:0fr; transition:grid-template-rows .3s ease; }
        .h2c-faq-content > div { overflow:hidden; }
        .h2c-faq-open .h2c-faq-content { grid-template-rows:1fr; }
        .h2c-snap { scrollbar-width:none; }
        .h2c-snap::-webkit-scrollbar { display:none; }
        @media (max-width: 767px) {
          .h2c-wrap { width:min(100% - 36px,1480px); }
          .h2c-service-row { grid-template-columns:34px minmax(0,1fr) 40px; gap:10px; padding:21px 0; }
          .h2c-service-row h3 { font-size:23px !important; }
        }
        /* Smooth scroll reveal */
        html:has(.h2c-home) { scroll-behavior: smooth; scroll-padding-top: 24px; }
        .h2c-reveal-on-scroll {
          opacity: 0;
          transform: translate3d(0, 24px, 0);
          transition: opacity .7s cubic-bezier(.2,.7,.2,1), transform .7s cubic-bezier(.2,.7,.2,1);
        }
        .h2c-reveal-on-scroll.is-visible { opacity: 1; transform: translate3d(0,0,0); }
        .h2c-home img { display:block; }
        .h2c-home a, .h2c-home button { -webkit-tap-highlight-color: transparent; }
        .h2c-home a:focus-visible, .h2c-home button:focus-visible {
          outline: 2px solid var(--h2c-accent); outline-offset: 4px;
        }
        .h2c-work-card { isolation:isolate; }
        .h2c-snap { overscroll-behavior-x:contain; scroll-padding-inline:18px; }
        .h2c-inline-image { background:#dfe4e0; }
        .h2c-home section[id] { scroll-margin-top:20px; }

        @media (max-width: 767px) {
          .h2c-wrap { width:calc(100% - 36px); }
          .h2c-service-row { grid-template-columns:30px minmax(0,1fr) 36px; gap:9px; padding:20px 0; }
          .h2c-service-row h3 { font-size:clamp(1.25rem,6vw,1.55rem) !important; line-height:1.08; overflow-wrap:anywhere; }
          .h2c-service-row .h2c-service-arrow { width:36px; height:36px; }
          .h2c-action { min-height:48px; gap:12px; padding-left:17px; font-size:12px; }
          .h2c-action-icon { width:34px; height:34px; }
          .h2c-work-card { width:min(84vw,390px); border-radius:19px; }
          .h2c-work-card h3 { font-size:clamp(1.7rem,8vw,2.2rem); }
          .h2c-home .h2c-marquee-track { animation-duration:42s; }
          .h2c-home .h2c-faq-content p { padding-right:4px; }
          .h2c-home .h2c-faq-open button { gap:12px; }
          .h2c-home .h2c-faq-open button .h2c-display { font-size:19px; line-height:1.25; }
          .h2c-home .h2c-inline-image { width:.78em; height:.48em; }
        }
        .h2c-hero { background:#28312b; }
        .h2c-hero-media img { object-position:center 48%; }
        .h2c-hero .h2c-action-light {
          color:#fff;
          border-color:rgba(255,255,255,.48);
          background:rgba(255,255,255,.07);
          backdrop-filter:blur(10px);
        }
        .h2c-hero .h2c-action-light:hover { background:rgba(255,255,255,.16); }
        .h2c-hero .h2c-action-dark { background:#50DC7D; color:#101211; }
        @media (max-width: 767px) {
          .h2c-hero .h2c-wrap { min-height: min(780px, 92svh); padding-top:110px; padding-bottom:26px; }
          .h2c-hero .h2c-hero-media img { object-position:58% center; }
          .h2c-hero > div:nth-of-type(2) {
            background:linear-gradient(90deg,rgba(8,12,10,.72),rgba(8,12,10,.24));
          }
          .h2c-hero .h2c-wrap > div:first-child { gap:30px; padding-top:28px; padding-bottom:38px; }
          .h2c-hero h1 { font-size:clamp(3.35rem,15vw,6rem); line-height:.88; }
          .h2c-hero .h2c-wrap > div:first-child > div:last-child { max-width:520px; }
          .h2c-hero .h2c-wrap > div:last-child { align-items:flex-end; }
        }
        @media (max-width: 380px) {
          .h2c-wrap { width:calc(100% - 28px); }
          .h2c-home .h2c-action { width:100%; }
          .h2c-home .h2c-work-card { width:88vw; }
        }
        @media (hover:none) {
          .h2c-service-row:hover .h2c-service-title { transform:none; }
          .h2c-work-card:hover img { transform:none; }
        }
        @media (prefers-reduced-motion: reduce) {
          html:has(.h2c-home) { scroll-behavior:auto; }
          .h2c-marquee-track,.h2c-reveal { animation:none !important; }
          .h2c-reveal-on-scroll { opacity:1; transform:none; transition:none; }
          .h2c-home * { scroll-behavior:auto !important; transition-duration:.01ms !important; animation-duration:.01ms !important; }
        }
      `}</style>

      {/* HERO — image-led layout with headline and copy layered above it */}
    <section className="relative pb-0 pt-28 sm:pt-36 lg:pt-40">
        <div className="h2c-wrap">
          

          <div className="mt-12 grid items-end gap-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
            <div className="h2c-reveal">
              <h1 className="h2c-display max-w-[1050px] text-[clamp(3.6rem,9.5vw,9.4rem)] leading-[.87]">
                Ideas,
                <br />
                shaped <PillImage src={PH.sketches} alt="Product design sketches" />
                <br />
                <span className="text-neutral-400">into real</span>
                <br />
                products<span className="text-[#50DC7D]">.</span>
              </h1>
            </div>
            <div className="h2c-reveal pb-2 lg:pb-4" style={{ animationDelay: "140ms" }}>
              <p className="max-w-[430px] text-base leading-8 text-neutral-600 sm:text-lg">
                We turn promising ideas into thoughtful product concepts through
                industrial design, 3D development and visual storytelling — balancing
                form, function and the details that make products meaningful.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ActionLink to="/contact">Discuss your idea</ActionLink>
                <ActionLink to="case-studies" light>Explore concepts</ActionLink>
              </div>
              <div className="mt-12 flex items-end gap-4 border-t border-neutral-300 pt-5">
                <span className="h2c-display text-6xl leading-none sm:text-7xl">01<span className="text-[#50DC7D]">/</span></span>
                <span className="pb-1 text-sm leading-5 text-neutral-500">curiosity-led<br />design practice</span>
                <span className="ml-auto hidden pb-1 text-right text-xs leading-5 text-neutral-500 sm:block">Thoughtful form.<br />Purposeful function.</span>
              </div>
            </div>
          </div>

          <div className="relative mt-16 overflow-hidden rounded-[26px] bg-[#DDE2DE] sm:mt-20 sm:rounded-[34px]">
            <img src={PH.hero || undefined} alt="Industrial design workbench and product development process" fetchPriority="high" className="h-[290px] w-full object-cover sm:h-[430px] lg:h-[560px]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#101211]/55 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-5 text-white sm:bottom-10 sm:left-10 sm:right-10">
              <div>
                <p className="h2c-mono text-[10px] text-white/70">Research / Design / Development</p>
                <p className="h2c-display mt-2 max-w-xl text-3xl leading-[.98] sm:text-5xl">Every meaningful product starts with a question.</p>
              </div>
              <a href="#services" className="grid h-12 w-12 place-items-center rounded-full bg-[#50DC7D] text-[#101211] transition-transform hover:translate-y-1" aria-label="Scroll to services">
                <ArrowDown size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 overflow-hidden border-y border-neutral-200 bg-[#101211] py-5 text-white sm:mt-20">
          <div className="h2c-marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center gap-8 pr-8">
                {["Think through form", "Design with purpose", "Explore possibilities", "Prototype ideas", "Make it meaningful"].map((item) => (
                  <span key={`${copy}-${item}`} className="flex items-center gap-8 whitespace-nowrap">
                    <span className="h2c-display text-2xl sm:text-4xl">{item}</span>
                    <Asterisk className="h-6 w-6 text-[#50DC7D] sm:h-8 sm:w-8" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

     
      {/* INTRO / STUDIO POSITIONING */}
      <section className="h2c-wrap py-24 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-[.55fr_1.45fr] lg:gap-20">
          <p className="h2c-kicker">A studio built around ideas</p>
          <div>
            <h2 className="h2c-display max-w-5xl text-4xl leading-[1.02] sm:text-6xl lg:text-[5.2rem]">
              We connect creativity, function and form
              <span className="text-neutral-400"> to give ambitious product ideas a clear direction.</span>
            </h2>
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xl text-sm leading-7 text-neutral-600 sm:text-base">
                From first sketches to refined concepts, we consider the user,
                the object, its context and the details that make a product feel right.
              </p>
              <Link to="/about" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold hover:gap-4 transition-all">
                More about the studio <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-white py-24 sm:py-32">
        <div className="h2c-wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="h2c-kicker">What we do</p>
              <h2 className="h2c-display mt-6 max-w-3xl text-5xl leading-[.95] sm:text-7xl">Ideas to objects.<br />Made with intent<span className="text-[#50DC7D]">.</span></h2>
            </div>
            <p className="max-w-xs text-sm leading-7 text-neutral-500">A considered design process for exploring, developing and communicating physical product ideas.</p>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
            <div className="hidden lg:block">
              <div className="sticky top-28 overflow-hidden rounded-[26px] bg-neutral-100">
                <div className="relative aspect-[4/5]">
                  {services.map((service, index) => (
                    <img
                      key={service.number}
                      src={service.image || undefined}
                      alt={service.title}
                      loading="lazy"
                      className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${activeService === index ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
                    />
                  ))}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101211]/75 to-transparent p-7 pt-28 text-white">
                    <p className="h2c-mono text-[10px] text-white/70">Design capability</p>
                    <p className="h2c-display mt-2 text-3xl">{services[activeService].title}</p>
                  </div>
                  <span className="absolute right-5 top-5 rounded-full bg-[#50DC7D] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#101211]">Haris Design Studio</span>
                </div>
              </div>
            </div>

            <div>
              {services.map((service, index) => (
                <Link
                  to="/contact"
                  key={service.number}
                  onMouseEnter={() => setActiveService(index)}
                  onFocus={() => setActiveService(index)}
                  className={`h2c-service-row ${activeService === index ? "is-active" : ""}`}
                >
                  <span className="h2c-mono pt-1 text-[10px] text-neutral-400">{service.number}</span>
                  <span>
                    <span className="h2c-mono text-[9px] text-neutral-400">{service.tag}</span>
                    <h3 className="h2c-display mt-2 text-[clamp(1.65rem,3vw,2.65rem)] leading-[1.05]">{service.title}</h3>
                    <span className="mt-2 block max-w-lg text-sm leading-6 text-neutral-500">{service.desc}</span>
                  </span>
                  <span className="h2c-service-arrow grid h-11 w-11 place-items-center rounded-full border border-neutral-300">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              ))}

              
            
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="py-24 sm:py-32">
        <div className="h2c-wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="h2c-kicker">Selected concepts & explorations</p>
              <h2 className="h2c-display mt-6 text-5xl leading-[.95] sm:text-7xl">Designed to<br />make you think<span className="text-[#50DC7D]">.</span></h2>
            </div>
            <Link to="/case-studies" className="inline-flex items-center gap-2 text-sm font-semibold">Explore all concepts <ArrowUpRight size={17} /></Link>
          </div>

          <div className="h2c-snap mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
            {projects.map((project) => (
              <Link to="/case-studies" key={project.index} className="h2c-work-card group relative aspect-[.86] w-[82vw] max-w-[490px] shrink-0 snap-start overflow-hidden rounded-[24px] bg-neutral-200 sm:w-[52vw] lg:w-[31vw]">
                <img src={project.image || undefined} alt={project.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 z-[1] flex items-end justify-between gap-4 p-6 text-white sm:p-8">
                  <div>
                    <p className="h2c-mono text-[9px] text-white/70">{project.category}</p>
                    <h3 className="h2c-display mt-2 text-3xl sm:text-4xl">{project.title}</h3>
                    <p className="mt-2 max-w-[300px] text-xs leading-5 text-white/75">{project.description}</p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#50DC7D] text-[#101211]"><ArrowUpRight size={19} /></span>
                </div>
                <span className="h2c-mono absolute left-6 top-6 z-[1] text-[10px] text-white/80">{project.index} </span>
              </Link>
            ))}
          </div>
          <p className="mt-3 text-xs text-neutral-400">Concept imagery and visual references. Project-specific sketches, models and renders can be added as each case study develops.</p>
        </div>
      </section>

      {/* DESIGN PHILOSOPHY */}
      <section className="bg-[#101211] py-20 text-white sm:py-28">
        <div className="h2c-wrap">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <p className="h2c-kicker !text-white/55">The way we see design</p>
              <h2 className="h2c-display mt-6 text-5xl leading-[.95] sm:text-7xl">Form follows purpose<span className="text-[#50DC7D]">.</span></h2>
            </div>
            <div>
              <p className="max-w-xl text-sm leading-7 text-white/60 sm:text-base">
                A product should do more than look good. It should make sense in the hand,
                in its environment and in the life of the person using it. We bring curiosity
                and intention to every design decision.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Human-centred thinking", "Clear design reasoning", "Attention to detail", "Ideas made tangible"].map((item, index) => (
                  <div key={item} className="flex min-h-[112px] items-center justify-between rounded-[18px] border border-white/15 bg-white/[.045] px-6 py-5 transition-colors hover:border-[#50DC7D]/60">
                    <div>
                      <p className="h2c-mono text-[9px] text-white/40">Design principle 0{index + 1}</p>
                      <p className="h2c-display mt-2 text-2xl sm:text-3xl">{item}</p>
                    </div>
                   
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-white py-24 sm:py-32">
        <div className="h2c-wrap">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="h2c-kicker">How we work</p>
              <h2 className="h2c-display mt-6 text-5xl leading-[.95] sm:text-7xl">From first thought to clear direction<span className="text-[#50DC7D]">.</span></h2>
              <p className="mt-6 max-w-sm text-sm leading-7 text-neutral-500">A focused process helps us challenge assumptions, explore options and make each design decision count.</p>
            </div>
            <div className="border-t border-neutral-200">
              {process.map((step) => (
                <div key={step.no} className="grid gap-4 border-b border-neutral-200 py-7 sm:grid-cols-[70px_1fr_1.2fr] sm:items-start sm:gap-6 sm:py-9">
                  <span className="h2c-mono text-xs text-neutral-400">{step.no}</span>
                  <h3 className="h2c-display text-3xl sm:text-4xl">{step.title}</h3>
                  <p className="max-w-md text-sm leading-7 text-neutral-500">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REACH + STUDIO FACTS */}
      <section className="py-24 sm:py-32">
        <div className="h2c-wrap">
          <div className="grid gap-5 lg:grid-cols-[1fr_.8fr]">
            <div className="rounded-[26px] bg-[#50DC7D] p-7 text-[#101211] sm:p-10 lg:p-12">
              <p className="h2c-mono text-[10px]">Our design focus</p>
              <h2 className="h2c-display mt-6 max-w-2xl text-5xl leading-[.94] sm:text-7xl">Curious by nature.<br />Open to ideas everywhere.</h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-[#101211]/70">Based in India and open to collaborating with founders, makers, manufacturers and teams wherever good ideas begin.</p>
              <div className="mt-10 grid grid-cols-2 gap-x-5">
                {cities.map((city, index) => (
                  <div key={city} className="flex items-center gap-2 border-t border-[#101211]/20 py-4">
                    <Asterisk size={15} />
                    <span className="text-sm font-semibold">{city}</span>
                   
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-[26px] bg-white p-7 ring-1 ring-neutral-200 sm:p-10 lg:p-12">
              <div>
                <p className="h2c-mono text-[10px] text-neutral-500">The Haris Design Studio approach</p>
                <h3 className="h2c-display mt-6 text-4xl leading-[1] sm:text-5xl">Distinctive by design. Considered in every detail.</h3>
              </div>
              <div className="mt-12 space-y-4">
                {["Purpose before appearance", "Function shaped with clarity", "Details treated with care", "Collaboration through every stage"].map((item) => (
                  <div key={item} className="flex items-center gap-3 border-b border-neutral-200 pb-4 text-sm">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[#50DC7D]/25"><Check size={13} /></span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24 sm:py-32">
        <div className="h2c-wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="h2c-kicker">Questions before we begin</p>
            <h2 className="h2c-display mt-6 text-5xl leading-[.95] sm:text-7xl">Let’s clarify<span className="text-[#50DC7D]">.</span></h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-neutral-500">Have a different question or an early product idea? We would be glad to hear about it.</p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">Start a conversation <ArrowUpRight size={17} /></Link>
          </div>
          <div className="border-t border-neutral-300">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.q} className={`border-b border-neutral-300 ${isOpen ? "h2c-faq-open" : ""}`}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 py-6 text-left"
                  >
                    <span className="h2c-display text-xl sm:text-2xl">{faq.q}</span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-neutral-300 transition-all ${isOpen ? "rotate-45 border-[#50DC7D] bg-[#50DC7D]" : ""}`}>
                      <Plus size={17} />
                    </span>
                  </button>
                  <div className="h2c-faq-content">
                    <div>
                      <p className="max-w-2xl pb-6 pr-12 text-sm leading-7 text-neutral-500">{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-3 pb-3 sm:px-5 sm:pb-5">
        <div className="relative mx-auto max-w-[1700px] overflow-hidden rounded-[26px] bg-[#50DC7D] px-6 py-20 text-[#101211] sm:rounded-[34px] sm:px-12 sm:py-28 lg:px-16 lg:py-36">
          <div className="pointer-events-none absolute -right-24 -top-32 h-[440px] w-[440px] rounded-full border border-[#101211]/10 sm:h-[600px] sm:w-[600px]" />
          <div className="pointer-events-none absolute -right-8 -top-16 h-[310px] w-[310px] rounded-full border border-[#101211]/10 sm:h-[450px] sm:w-[450px]" />
          <div className="relative z-[1]">
            <p className="h2c-mono text-[10px]">Have a product idea?</p>
            <h2 className="h2c-display mt-7 max-w-5xl text-[clamp(3.1rem,8.5vw,8.5rem)] leading-[.88]">Let’s shape<br />what’s next<span className="text-white">.</span></h2>
            <div className="mt-10 flex flex-wrap gap-3">
              <ActionLink to="/contact">Discuss a project</ActionLink>
              <ActionLink to="/about" light>Discover our approach</ActionLink>
            </div>
          </div>
          <div className="relative z-[1] mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-[#101211]/20 pt-5 text-xs text-[#101211]/65">
            <span>Haris Design Studio · Industrial & product design</span>
            <span>Based in India · Working across disciplines</span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
