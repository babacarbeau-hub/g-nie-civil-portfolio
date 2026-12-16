import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  Building2,
  Code2,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";

import portrait from "@/assets/baye-amadou-lamine-diallo.png.asset.json";
import cv from "@/assets/CV-Baye-Amadou-Lamine-DIALLO.pdf.asset.json";

const navigation = [
  { label: "Profil", href: "#profil" },
  { label: "STRUCTURA", href: "#structura" },
  { label: "Projets", href: "#projets" },
  { label: "Compétences", href: "#competences" },
  { label: "Parcours", href: "#parcours" },
  { label: "Contact", href: "#contact" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Baye Amadou Lamine DIALLO — Génie Civil & Numérique BTP" },
      {
        name: "description",
        content:
          "Portfolio académique et professionnel de Baye Amadou Lamine DIALLO, candidat au Master Génie Civil en France et disponible en alternance ou stage.",
      },
      {
        property: "og:title",
        content: "Baye Amadou Lamine DIALLO — Génie Civil & Numérique BTP",
      },
      {
        property: "og:description",
        content:
          "Double compétence en Génie Civil et Génie Logiciel, au service des structures et des outils numériques BTP.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-5 px-5 sm:px-8">
        <a
          href="#profil"
          className="group flex shrink-0 items-center gap-3"
          aria-label="Baye Amadou Lamine Diallo — Retour au profil"
        >
          <span className="relative grid size-10 place-items-center overflow-hidden rounded-md bg-primary font-display text-sm font-bold tracking-tight text-primary-foreground">
            BA
            <span className="absolute inset-x-0 bottom-0 h-1 bg-accent" />
          </span>
          <span className="hidden flex-col min-[390px]:flex">
            <span className="font-display text-sm font-bold tracking-tight text-foreground">
              Baye Diallo
            </span>
            <span className="font-mono text-[9px] font-medium tracking-[0.16em] text-muted-foreground">
              GÉNIE CIVIL · BTP
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Navigation principale">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link relative py-2 text-[12px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={cv.url}
            download="CV-Baye-Amadou-Lamine-DIALLO.pdf"
            className="hidden items-center justify-center gap-2 rounded-md bg-accent px-4 py-2.5 text-xs font-bold text-accent-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:bg-accent-strong hover:shadow-accent sm:inline-flex"
          >
            <ArrowDownToLine className="size-4" aria-hidden="true" />
            Télécharger CV
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-secondary xl:hidden"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="navigation-mobile"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="navigation-mobile"
          className="border-t border-border bg-background px-5 pb-6 pt-3 shadow-technical sm:px-8 xl:hidden"
          aria-label="Navigation mobile"
        >
          <div className="mx-auto grid max-w-[1280px] gap-1">
            {navigation.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-4 border-b border-border/70 py-3 text-sm font-semibold text-foreground"
              >
                <span className="font-mono text-[10px] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            ))}
            <a
              href={cv.url}
              download="CV-Baye-Amadou-Lamine-DIALLO.pdf"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-3 text-sm font-bold text-accent-foreground"
            >
              <ArrowDownToLine className="size-4" aria-hidden="true" />
              Télécharger CV
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <main id="profil" className="technical-grid relative min-h-screen overflow-hidden pt-[76px]">
      <div className="pointer-events-none absolute left-0 top-[76px] h-1 w-24 bg-accent" />
      <div className="pointer-events-none absolute -right-24 top-28 size-[420px] rounded-full border border-engineering/10" />
      <div className="pointer-events-none absolute -right-10 top-44 size-[280px] rounded-full border border-engineering/10" />

      <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-[1280px] items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-20 lg:py-20">
        <section className="relative z-10 max-w-[790px] animate-fade-up" aria-labelledby="hero-title">
          <div className="mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-engineering/15 bg-engineering/5 px-4 py-2 font-mono text-[10px] font-medium leading-5 text-engineering sm:text-[11px]">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            <span>Candidat Master Génie Civil en France • Disponible Alternance / Stage</span>
          </div>

          <h1
            id="hero-title"
            className="font-display text-[clamp(3rem,6.4vw,5.75rem)] font-bold leading-[0.94] tracking-[-0.055em] text-foreground"
          >
            Baye Amadou Lamine
            <span className="mt-2 block text-engineering">DIALLO</span>
          </h1>

          <div className="mt-7 flex max-w-2xl gap-4">
            <span className="mt-1 w-1 shrink-0 rounded-full bg-accent" />
            <p className="font-display text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">
              Technicien Supérieur en Génie Civil
              <span className="block text-muted-foreground">
                &amp; Développeur de solutions numériques BTP
              </span>
            </p>
          </div>

          <p className="mt-7 max-w-2xl text-[15px] leading-7 text-muted-foreground sm:text-base sm:leading-8">
            Allier la rigueur du calcul d&apos;ingénierie aux réalités du terrain. Titulaire d&apos;une double
            compétence en Génie Civil et Génie Logiciel, je conçois des structures et développe des outils aux
            normes Eurocodes.
          </p>

          <div id="contact" className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-border pt-6">
            <div className="flex items-center gap-2.5 text-xs font-medium text-muted-foreground sm:text-sm">
              <MapPin className="size-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                Dakar, Sénégal <span className="text-foreground">(Mobilité France)</span>
              </span>
            </div>
            <a
              href="tel:+221761817432"
              className="flex items-center gap-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-engineering sm:text-sm"
            >
              <Phone className="size-4 shrink-0 text-accent" aria-hidden="true" />
              +221 76 181 7432
            </a>
            <a
              href="mailto:papalaminediallo106@gmail.com"
              className="flex items-center gap-2.5 break-all text-xs font-medium text-muted-foreground transition-colors hover:text-engineering sm:text-sm"
            >
              <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
              papalaminediallo106@gmail.com
            </a>
          </div>
        </section>

        <aside className="relative mx-auto w-full max-w-[360px] animate-portrait-reveal lg:mx-0" aria-label="Expertise">
          <span className="absolute -left-4 -top-4 font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
            PROFIL — 01
          </span>
          <span className="absolute -right-2 -top-5 size-10 border-r border-t border-accent" />

          <div className="hero-card relative overflow-hidden rounded-lg border border-engineering/10 bg-card/95 px-8 py-10 shadow-technical backdrop-blur">
            <div className="absolute right-0 top-0 font-display text-[112px] font-bold leading-none tracking-[-0.09em] text-engineering/[0.035]">
              GC
            </div>
            <div className="relative flex justify-center">
              <div className="size-[180px] overflow-hidden rounded-full bg-secondary">
                <img
                  src={portrait.url}
                  alt="Portrait de Baye Amadou Lamine DIALLO"
                  width="180"
                  height="180"
                  className="size-full object-cover"
                  fetchPriority="high"
                />
              </div>
              <span className="absolute bottom-1 right-[calc(50%-98px)] grid size-8 place-items-center rounded-full bg-accent text-accent-foreground shadow-accent">
                <Building2 className="size-4" aria-hidden="true" />
              </span>
            </div>

            <div className="relative mt-8 text-center">
              <p className="font-mono text-[10px] font-medium tracking-[0.18em] text-accent">
                DOUBLE COMPÉTENCE
              </p>
              <p className="mt-3 font-display text-xl font-bold leading-tight tracking-tight text-foreground">
                Concevoir. Calculer.
                <span className="block text-engineering">Développer.</span>
              </p>
            </div>

            <div className="relative mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-md border border-border bg-background/80 p-4">
                <Building2 className="size-5 text-engineering" aria-hidden="true" />
                <p className="mt-3 font-display text-sm font-bold text-foreground">Génie Civil</p>
                <p className="mt-1 text-[11px] leading-5 text-muted-foreground">Structures &amp; Eurocodes</p>
              </div>
              <div className="rounded-md border border-border bg-background/80 p-4">
                <Code2 className="size-5 text-accent" aria-hidden="true" />
                <p className="mt-3 font-display text-sm font-bold text-foreground">Numérique</p>
                <p className="mt-1 text-[11px] leading-5 text-muted-foreground">Outils &amp; solutions BTP</p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3 px-1">
            <span className="h-px flex-1 bg-engineering/20" />
            <span className="font-mono text-[9px] tracking-[0.2em] text-muted-foreground">DAKAR → FRANCE</span>
            <span className="size-1.5 bg-accent" />
          </div>
        </aside>
      </div>
    </main>
  );
}

function Portfolio() {
  return (
    <>
      <Header />
      <Hero />
    </>
  );
}
