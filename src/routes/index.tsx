import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Box,
  Building2,
  Calculator,
  Code2,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ScanSearch,
  UsersRound,
  Wrench,
  X,
  Youtube,
} from "lucide-react";

const portrait = "https://github.com/babacarbeau-hub/g-nie-civil-portfolio/blob/main/Photo-profil.jpg?raw=true";

import { CompetencesSection, ContactFooter, ParcoursSection } from "@/components/portfolio-final-sections";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const cvUrl = "https://drive.google.com/file/d/1dJXuw3QR93p5YZtAla5W3qA_fjaD5N-M/view?usp=drive_link";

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
      { title: "Baye Amadou Lamine DIALLO | Master Génie Civil & Alternance BTP France" },
      {
        name: "description",
        content:
          "Candidat au Master Génie Civil en France, Baye Amadou Lamine DIALLO présente ses projets BTP, compétences Eurocodes et solutions numériques. Disponible en alternance.",
      },
      {
        property: "og:title",
        content: "Baye Amadou Lamine DIALLO | Master Génie Civil & Alternance BTP France",
      },
      {
        property: "og:description",
        content:
          "Double compétence Génie Civil et Génie Logiciel : calcul de structures, BIM, projets BTP et développement web. Mobilité France pour Master, alternance ou stage.",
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
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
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
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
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

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-border pt-6">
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

function StructuraLogo() {
  return (
    <svg
      viewBox="0 0 96 104"
      className="h-24 w-22 shrink-0"
      role="img"
      aria-label="Logo STRUCTURA : immeuble bleu marine et orange sur deux arcs"
    >
      <path d="M25 73V25L49 12L72 25V73Z" className="fill-engineering/5" />
      <path d="M25 73V25L49 12L72 25V73" className="fill-none stroke-primary" strokeWidth="3" />
      <path d="M49 12V73M25 25L49 37L72 25" className="fill-none stroke-primary" strokeWidth="2" />
      <path d="M31 32L43 38V47L31 41ZM31 48L43 54V63L31 57Z" className="fill-engineering" />
      <path d="M55 38L66 32V41L55 47ZM55 54L66 48V57L55 63Z" className="fill-accent" />
      <path d="M8 76Q48 101 88 76" className="fill-none stroke-accent" strokeWidth="4" strokeLinecap="round" />
      <path d="M17 85Q48 103 79 85" className="fill-none stroke-primary" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

const structuraPillars = [
  {
    number: "01",
    title: "Outils de Calcul",
    icon: Calculator,
    content: (
      <>
        <p className="mt-4 text-sm font-semibold leading-6 text-foreground">65 calculateurs Eurocodes &amp; BAEL</p>
        <div className="mt-3 inline-flex rounded-full bg-accent/10 px-3 py-1.5 font-mono text-[10px] font-semibold text-accent-strong">
          5 gratuits + 60 Pro
        </div>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">Descentes de charges, notes de calcul</p>
      </>
    ),
  },
  {
    number: "02",
    title: "Studio Plans Commentés",
    icon: Layers3,
    content: (
      <>
        <p className="mt-4 text-sm font-semibold leading-6 text-foreground">Générateur 8 calques</p>
        <div className="mt-5 flex gap-1.5" aria-label="8 calques">
          {Array.from({ length: 8 }, (_, index) => (
            <span key={index} className="h-1.5 flex-1 rounded-full bg-engineering/20 last:bg-accent" />
          ))}
        </div>
      </>
    ),
  },
  {
    number: "03",
    title: "Plans de Coffrage & Ferraillage 2D/3D",
    icon: Box,
    content: (
      <div className="mt-4 flex items-center gap-3">
        <span className="rounded-full bg-primary px-3 py-1.5 font-mono text-[10px] font-semibold text-primary-foreground">
          Pro
        </span>
        <span className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground">2D / 3D</span>
      </div>
    ),
  },
  {
    number: "04",
    title: "Diagnostic & Pathologies du bâtiment",
    icon: ScanSearch,
    content: (
      <p className="mt-4 text-sm leading-6 text-muted-foreground">Diagnostic &amp; pathologies du bâtiment</p>
    ),
  },
];

function StructuraSection() {
  return (
    <section id="structura" className="relative border-t border-border bg-card py-20 sm:py-24" aria-labelledby="structura-title">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[auto_1fr] lg:gap-10">
          <StructuraLogo />
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-accent">L&apos;ÉCOSYSTÈME STRUCTURA</p>
            <h2 id="structura-title" className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl">
              STRUCTURA <span className="text-engineering">— Le génie civil en mouvement</span>
            </h2>
            <p className="mt-4 font-mono text-xs text-muted-foreground">(Fondateur, 2026)</p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {structuraPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Dialog key={pillar.number}>
              <article
                className="group relative flex min-h-[250px] flex-col overflow-hidden rounded-lg border border-border bg-background p-6 transition-all hover:-translate-y-1 hover:border-engineering/30 hover:shadow-technical"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-11 place-items-center rounded-md bg-engineering/5 text-engineering transition-colors group-hover:bg-engineering group-hover:text-primary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground">{pillar.number}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold leading-snug tracking-tight text-foreground">{pillar.title}</h3>
                <div className="mt-auto">{pillar.content}</div>
                <DialogTrigger asChild>
                  <button type="button" aria-label={`Voir les détails : ${pillar.title}`} className="absolute inset-0 z-10 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent" />
                </DialogTrigger>
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform group-hover:scale-x-100" />
              </article>
              <DialogContent className="z-[60] max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg sm:max-w-xl">
                <DialogHeader className="pr-6">
                  <DialogTitle className="font-display text-2xl leading-snug text-engineering">{pillar.title}</DialogTitle>
                  <DialogDescription>STRUCTURA — Pôle {pillar.number} · Fondateur, 2026</DialogDescription>
                </DialogHeader>
                <div>
                  <h4 className="text-sm font-semibold text-foreground">Description et détails techniques</h4>
                  {pillar.content}
                </div>
                <DialogClose asChild>
                  <button type="button" className="mt-2 justify-self-end rounded-md bg-accent px-4 py-2 text-sm font-bold text-accent-foreground">Fermer</button>
                </DialogClose>
              </DialogContent>
              </Dialog>
            );
          })}
        </div>

        <aside className="relative mt-8 overflow-hidden rounded-lg bg-primary p-6 text-primary-foreground shadow-technical sm:p-8 lg:p-10" aria-label="Chaîne YouTube et contact STRUCTURA">
          <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full border border-primary-foreground/10" />
          <div className="pointer-events-none absolute -right-4 -top-12 size-48 rounded-full border border-primary-foreground/10" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <span className="grid size-14 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
                <Youtube className="size-7" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] font-medium tracking-[0.18em] text-primary-foreground/60">CHAÎNE YOUTUBE OFFICIELLE</p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">Structura Génie Civil</h3>
                <p className="mt-2 text-sm text-primary-foreground/70">
                  Près de <strong className="font-display text-xl text-accent">98 000 vues</strong>
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-bold text-accent-foreground transition-colors hover:bg-accent-strong"
              >
                Voir la chaîne
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="https://wa.me"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-primary-foreground/25 px-5 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
                aria-label="Contacter STRUCTURA sur WhatsApp au +221 78 744 13 80"
              >
                <MessageCircle className="size-4 text-accent" aria-hidden="true" />
                +221 78 744 13 80
              </a>
            </div>
          </div>
          <div className="relative mt-8 border-t border-primary-foreground/15 pt-5">
            <a
              href="mailto:structura.geniecivil@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 break-all text-sm text-primary-foreground/75 transition-colors hover:text-accent"
            >
              <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
              structura.geniecivil@gmail.com
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}

const projectFilters = ["Tous", "Génie Civil", "Développement", "Communauté"] as const;

type ProjectFilter = (typeof projectFilters)[number];

const projects: Array<{
  category: Exclude<ProjectFilter, "Tous">;
  title: string;
  context: string;
  note?: string;
  description: string;
  tools?: string[];
}> = [
  {
    category: "Génie Civil",
    title: "Mémoire de Licence — Bâtiment R+5 à Keur Massar",
    context: "2025",
    description: "Conception architecturale, descente de charges et dimensionnement béton armé.",
    tools: ["Robot Structural Analysis", "AutoCAD"],
  },
  {
    category: "Génie Civil",
    title: "Étude et conception d'un réseau d'assainissement",
    context: "ESEBAT, 2024",
    description:
      "Analyse topographique et hydrologique, calcul des débits, pentes et dimensionnement des canalisations.",
    tools: ["Hydraulique", "Topographie"],
  },
  {
    category: "Développement",
    title: "Plateforme numérique de gestion médicale",
    context: "Mémoire Génie Logiciel, 2025",
    note: "17/20",
    description:
      "Application web de gestion des rendez-vous médicaux au Sénégal, validée avec la mention d'excellence.",
    tools: ["Architecture Web", "Base de données"],
  },
  {
    category: "Développement",
    title: "NexJob — Portail d'emploi multi-secteurs",
    context: "Fondateur",
    description: "Plateforme couvrant 17 secteurs dont le BTP avec candidature en un clic.",
  },
  {
    category: "Communauté",
    title: "Global Civil — Réseau international BTP",
    context: "Co-administrateur",
    description:
      "Co-administration du groupe WhatsApp international d'entraide BTP aux côtés du fondateur du réseau et de sa chaîne YouTube, partage de ressources techniques.",
  },
];

function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("Tous");
  const visibleProjects = projects.filter(
    (project) => activeFilter === "Tous" || project.category === activeFilter,
  );

  return (
    <section id="projets" className="technical-grid border-t border-border py-20 sm:py-24" aria-labelledby="projects-title">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-accent">RÉALISATIONS &amp; IMPACT</p>
            <h2 id="projects-title" className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl">
              Projets <span className="text-engineering">&amp; Engagements</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" aria-label="Filtrer les projets">
            {projectFilters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full border px-4 py-2.5 text-xs font-semibold transition-all ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-card text-muted-foreground hover:border-engineering/30 hover:text-engineering"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3" aria-live="polite">
          {visibleProjects.map((project) => {
            const CategoryIcon = project.category === "Génie Civil" ? Building2 : project.category === "Développement" ? Code2 : UsersRound;
            const projectNumber = String(projects.indexOf(project) + 1).padStart(2, "0");

            return (
              <Dialog key={project.title}>
              <article
                className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-engineering/30 hover:shadow-technical sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-engineering/5 px-3 py-1.5 text-[11px] font-semibold text-engineering">
                    <CategoryIcon className="size-3.5" aria-hidden="true" />
                    {project.category}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground">{projectNumber}</span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold leading-snug tracking-tight text-foreground">{project.title}</h3>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-accent-strong">{project.context}</p>
                  {project.note && (
                    <span className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-accent-strong">
                      Note : {project.note}
                    </span>
                  )}
                </div>
                <p className="mt-5 text-sm leading-7 text-muted-foreground">{project.description}</p>

                {project.tools && (
                  <div className="mt-auto pt-7">
                    <div className="mb-3 flex items-center gap-2 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      <Wrench className="size-3.5 text-accent" aria-hidden="true" />
                      Outils
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span key={tool} className="rounded-md border border-border bg-background px-2.5 py-1.5 text-[11px] font-medium text-foreground">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <DialogTrigger asChild>
                  <button type="button" aria-label={`Voir les détails : ${project.title}`} className="absolute inset-0 z-10 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent" />
                </DialogTrigger>
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform group-hover:scale-x-100" />
              </article>
              <DialogContent className="z-[60] max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg sm:max-w-xl">
                <DialogHeader className="pr-6">
                  <DialogTitle className="font-display text-2xl leading-snug text-engineering">{project.title}</DialogTitle>
                  <DialogDescription>{project.category} · {project.context}{project.note ? ` · Note : ${project.note}` : ""}</DialogDescription>
                </DialogHeader>
                <div>
                  <h4 className="text-sm font-semibold text-foreground">Description complète et détails techniques</h4>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{project.description}</p>
                </div>
                {project.tools && (
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">Outils</h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.tools.map((tool) => <span key={tool} className="rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground">{tool}</span>)}
                    </div>
                  </div>
                )}
                <DialogClose asChild>
                  <button type="button" className="mt-2 justify-self-end rounded-md bg-accent px-4 py-2 text-sm font-bold text-accent-foreground">Fermer</button>
                </DialogClose>
              </DialogContent>
              </Dialog>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <>
      <Header />
      <Hero />
      <StructuraSection />
      <ProjectsSection />
      <CompetencesSection />
      <ParcoursSection />
      <ContactFooter />
    </>
  );
}
