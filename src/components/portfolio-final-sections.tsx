import { useState, type FormEvent } from "react";
import {
  ArrowUp,
  BriefcaseBusiness,
  Building2,
  Code2,
  DraftingCompass,
  GraduationCap,
  HardHat,
  Languages,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { z } from "zod";

const skillColumns = [
  {
    title: "Calcul de Structures & BIM",
    icon: Building2,
    groups: [
      {
        label: "Logiciels",
        items: ["Robot Structural Analysis", "CYPE 3D", "CYPECAD", "Graitec", "RDM 6", "Cypeproject"],
      },
    ],
  },
  {
    title: "Dessin & Conception",
    icon: DraftingCompass,
    groups: [
      {
        label: "Logiciels & plugin",
        items: ["AutoCAD", "plugin YQArch", "ArchiCAD"],
      },
    ],
  },
  {
    title: "Terrain, Code & Langues",
    icon: HardHat,
    groups: [
      {
        label: "Terrain",
        items: ["Suivi de chantier", "contrôle qualité", "béton armé", "assainissement"],
      },
      { label: "Code", items: ["React/Next.js"] },
      { label: "Langues", items: ["Français C1", "Anglais B1", "Wolof maternel"] },
    ],
  },
];

export function CompetencesSection() {
  return (
    <section id="competences" className="border-t border-border bg-card py-20 sm:py-24" aria-labelledby="competences-title">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-accent">EXPERTISE TECHNIQUE</p>
        <h2 id="competences-title" className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl">
          Compétences <span className="text-engineering">&amp; Logiciels</span>
        </h2>

        <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
          {skillColumns.map((column, index) => {
            const Icon = column.icon;
            return (
              <article key={column.title} className="rounded-lg border border-border bg-background p-6 shadow-sm sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-12 place-items-center rounded-md bg-engineering text-primary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold leading-snug tracking-tight text-foreground">{column.title}</h3>
                <div className="mt-6 space-y-6">
                  {column.groups.map((group) => (
                    <div key={group.label}>
                      <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-accent-strong">{group.label}</p>
                      <ul className="mt-3 space-y-2.5">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                            <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const experiences = [
  {
    date: "2025",
    title: "Stage suivi de chantier bâtiment R+4",
    detail: "Habitation & Commercial — Route de EMTOA",
  },
  {
    date: "12/2024–02/2025",
    title: "Stage suivi de chantier bâtiment R+2",
    detail: "Petit Mbao",
  },
];

const education = [
  { date: "2025", title: "Licence Génie Logiciel", school: "UNCHK", detail: "Note : 17/20" },
  { date: "2023–2024", title: "Licence Génie Civil", school: "ESEBAT", detail: "Mention Assez Bien" },
  { date: "2022–2023", title: "BTS Génie Civil", school: "IPD", detail: "Mention Assez Bien" },
  { date: "2021–2023", title: "DTS Génie Civil", school: "IPD", detail: "Mention Assez Bien" },
];

type TimelineItem = { date: string; title: string; detail: string; school?: string };

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative ml-2 border-l border-engineering/20">
      {items.map((item) => (
        <li key={`${item.date}-${item.title}`} className="relative pb-6 pl-7 last:pb-0">
          <span className="absolute -left-[5px] top-7 size-2.5 rounded-full bg-accent ring-4 ring-background" />
          <article className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-engineering/30 sm:p-6">
            <p className="font-mono text-[10px] font-semibold tracking-[0.1em] text-accent-strong">{item.date}</p>
            <h4 className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-foreground">{item.title}</h4>
            {item.school && <p className="mt-2 text-sm font-semibold text-engineering">{item.school}</p>}
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.detail}</p>
          </article>
        </li>
      ))}
    </ol>
  );
}

export function ParcoursSection() {
  return (
    <section id="parcours" className="technical-grid border-t border-border py-20 sm:py-24" aria-labelledby="parcours-title">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-accent">EXPÉRIENCE &amp; FORMATION</p>
        <h2 id="parcours-title" className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl">
          Parcours
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-8">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-md bg-primary text-primary-foreground">
                <BriefcaseBusiness className="size-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">Expériences</h3>
            </div>
            <Timeline items={experiences} />
          </div>
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-md bg-engineering text-primary-foreground">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">Formation</h3>
            </div>
            <Timeline items={education} />
          </div>
        </div>
      </div>
    </section>
  );
}

const contactSchema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom (2 caractères minimum).").max(100, "100 caractères maximum."),
  organization: z.string().trim().min(2, "Indiquez votre école ou entreprise.").max(150, "150 caractères maximum."),
  email: z.string().trim().email("Indiquez une adresse email valide.").max(255, "255 caractères maximum."),
  subject: z.string().trim().min(2, "Indiquez l’objet de votre message.").max(150, "150 caractères maximum."),
  message: z.string().trim().min(10, "Votre message doit contenir au moins 10 caractères.").max(1000, "1000 caractères maximum."),
});

type ContactData = z.infer<typeof contactSchema>;
type ContactErrors = Partial<Record<keyof ContactData, string>>;

const inputClassName =
  "mt-2 w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/15";

export function ContactFooter() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    const result = contactSchema.safeParse(values);

    if (!result.success) {
      const nextErrors: ContactErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ContactData | undefined;
        if (field && !nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      setPrepared(false);
      return;
    }

    setErrors({});
    setPrepared(true);
    const { name, organization, email, subject, message } = result.data;
    const body = [
      `Nom : ${name}`,
      `École/Entreprise : ${organization}`,
      `Email : ${email}`,
      "",
      message,
    ].join("\n");
    window.location.href = `mailto:papalaminediallo106@gmail.com?subject=${encodeURIComponent(`Portfolio — ${subject}`)}&body=${encodeURIComponent(body)}`;
  }

  const fieldProps = (field: keyof ContactData) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  return (
    <>
      <section id="contact" className="border-t border-border bg-card py-20 sm:py-24" aria-labelledby="contact-title">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-accent">ÉCHANGER &amp; COLLABORER</p>
          <h2 id="contact-title" className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl">
            Contact
          </h2>

          <div className="mt-10 grid overflow-hidden rounded-lg border border-border shadow-technical lg:grid-cols-[0.8fr_1.2fr]">
            <div className="relative overflow-hidden bg-primary p-7 text-primary-foreground sm:p-9">
              <div className="pointer-events-none absolute -bottom-24 -right-20 size-72 rounded-full border border-primary-foreground/10" />
              <div className="relative">
                <span className="grid size-12 place-items-center rounded-md bg-accent text-accent-foreground">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-7 font-display text-2xl font-bold tracking-tight">Contacts directs</h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-primary-foreground/65">
                  Master Génie Civil, alternance, stage ou collaboration BTP : échangeons directement.
                </p>

                <div className="mt-9 space-y-4">
                  <a href="mailto:papalaminediallo106@gmail.com" className="group flex items-center gap-3 break-all text-sm text-primary-foreground/80 transition-colors hover:text-accent">
                    <span className="grid size-9 shrink-0 place-items-center rounded-md border border-primary-foreground/15 text-accent">
                      <Mail className="size-4" aria-hidden="true" />
                    </span>
                    papalaminediallo106@gmail.com
                  </a>
                  <a href="tel:+221761817432" className="group flex items-center gap-3 text-sm text-primary-foreground/80 transition-colors hover:text-accent">
                    <span className="grid size-9 shrink-0 place-items-center rounded-md border border-primary-foreground/15 text-accent">
                      <Phone className="size-4" aria-hidden="true" />
                    </span>
                    +221 76 181 7432
                  </a>
                  <a href="mailto:structura.geniecivil@gmail.com" className="group flex items-center gap-3 break-all text-sm text-primary-foreground/80 transition-colors hover:text-accent">
                    <span className="grid size-9 shrink-0 place-items-center rounded-md border border-primary-foreground/15 text-accent">
                      <Building2 className="size-4" aria-hidden="true" />
                    </span>
                    structura.geniecivil@gmail.com
                  </a>
                </div>

                <div className="mt-10 border-t border-primary-foreground/15 pt-6 font-mono text-[9px] tracking-[0.16em] text-primary-foreground/50">
                  DAKAR, SÉNÉGAL · MOBILITÉ FRANCE
                </div>
              </div>
            </div>

            <div className="bg-background p-7 sm:p-9">
              <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">Envoyer un message</h3>
              <form className="mt-7" onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="text-xs font-semibold text-foreground">Nom</label>
                    <input id="name" name="name" type="text" autoComplete="name" maxLength={100} className={inputClassName} placeholder="Votre nom" {...fieldProps("name")} />
                    {errors.name && <p id="name-error" className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="organization" className="text-xs font-semibold text-foreground">École/Entreprise</label>
                    <input id="organization" name="organization" type="text" autoComplete="organization" maxLength={150} className={inputClassName} placeholder="Votre école ou entreprise" {...fieldProps("organization")} />
                    {errors.organization && <p id="organization-error" className="mt-1.5 text-xs text-destructive">{errors.organization}</p>}
                  </div>
                </div>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="text-xs font-semibold text-foreground">Email</label>
                    <input id="email" name="email" type="email" autoComplete="email" maxLength={255} className={inputClassName} placeholder="vous@exemple.com" {...fieldProps("email")} />
                    {errors.email && <p id="email-error" className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="subject" className="text-xs font-semibold text-foreground">Objet</label>
                    <input id="subject" name="subject" type="text" maxLength={150} className={inputClassName} placeholder="Master, alternance, stage…" {...fieldProps("subject")} />
                    {errors.subject && <p id="subject-error" className="mt-1.5 text-xs text-destructive">{errors.subject}</p>}
                  </div>
                </div>
                <div className="mt-5">
                  <label htmlFor="message" className="text-xs font-semibold text-foreground">Message</label>
                  <textarea id="message" name="message" rows={5} maxLength={1000} className={`${inputClassName} resize-y`} placeholder="Votre message…" {...fieldProps("message")} />
                  {errors.message && <p id="message-error" className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
                </div>
                <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-5 py-3.5 text-sm font-bold text-accent-foreground transition-all hover:bg-accent-strong sm:w-auto">
                  <Send className="size-4" aria-hidden="true" />
                  Envoyer le message
                </button>
                <p className="mt-4 text-xs leading-5 text-muted-foreground" role="status">
                  {prepared
                    ? "Votre messagerie va s’ouvrir avec le message prérempli. Vérifiez-le puis envoyez-le."
                    : "Le formulaire ouvre votre messagerie avec les informations préremplies."}
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-5 border-t border-primary-foreground/10 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="font-display text-sm font-bold">Baye Amadou Lamine DIALLO</p>
            <p className="mt-1 font-mono text-[9px] tracking-[0.14em] text-primary-foreground/50">© 2026 — GÉNIE CIVIL × GÉNIE LOGICIEL</p>
          </div>
          <a href="#profil" className="inline-flex items-center gap-2 text-xs font-semibold text-primary-foreground/70 transition-colors hover:text-accent">
            Retour en haut
            <ArrowUp className="size-4 text-accent" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
