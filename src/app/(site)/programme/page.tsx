import type { Metadata } from "next";
import { Fragment } from "react";
import { CONFERENCES, PANELS, type Talk } from "@/content/programme";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { RevealText } from "@/components/motion/RevealText";
import { DaySchedule } from "@/components/programme/DaySchedule";
import { SpeakerGrid, SpeakerMarquee, speakerNames } from "@/components/programme/SpeakerGrid";
import { Accent } from "@/components/ui/Accent";
import { ButtonLink } from "@/components/ui/Button";
import { SignalSquare } from "@/components/ui/icons";
import { getEventSettings } from "@/config/settings";
import { getProgramme, getSpeakers } from "@/server/repositories/content";
import { Pending } from "@/components/ui/Pending";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "Programme",
  description:
    "Le programme du samedi 19 décembre 2026 : conférences, panels, démonstrations, quiz tech et Showcase Tech.",
};

/** Talks stack on top of each other while scrolling (sticky, offset per card). */
function TalkCard({ talk, index, speakers }: { talk: Talk; index: number; speakers?: string }) {
  return (
    <article
      id={talk.id}
      className="panel p-6 shadow-[0_-12px_40px_-24px_rgb(23_23_23/0.35)] sm:p-8 lg:sticky lg:p-10"
      style={{ top: `calc(var(--header-h) + 1.5rem + ${index * 1.25}rem)` }}
    >
      <div className="grid-12 gap-y-6">
        <div className="col-span-4 md:col-span-2 lg:col-span-3">
          {/* "Panel 3" → 03 + Panel; "Conférence-débat" (no number) → CD + Conférence-débat. */}
          <p className="type-condensed text-display leading-none text-accent">
            {/\d+/.exec(talk.kind)?.[0].padStart(2, "0") ?? "CD"}
          </p>
          <p className="type-label mt-4">{talk.kind.replace(/\s*\d+$/, "")}</p>
          <p className="type-meta mt-2 text-muted">{talk.when}</p>
        </div>
        <div className="col-span-4 md:col-span-6 lg:col-span-6">
          {talk.title ? (
            <h3 className="type-headline text-title leading-[1.02]">{talk.title}</h3>
          ) : (
            <h3>
              <Pending label={talk.kind}>Intitulé à confirmer</Pending>
            </h3>
          )}
          {talk.description && <p className="mt-5 max-w-[62ch]">{talk.description}</p>}
          {talk.objectives && (
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {talk.objectives.map((o) => (
                <li key={o} className="flex gap-3 text-small text-muted">
                  <SignalSquare className="mt-1.5" />
                  {o}
                </li>
              ))}
            </ul>
          )}
        </div>
        <dl className="col-span-4 space-y-4 md:col-span-6 md:col-start-3 lg:col-span-3 lg:col-start-10">
          {talk.format && (
            <div>
              <dt className="type-meta text-muted">Format</dt>
              <dd className="mt-1 text-small">{talk.format}</dd>
            </div>
          )}
          
        </dl>
      </div>
    </article>
  );
}

export default async function ProgrammePage() {
  const [programme, speakers, settings] = await Promise.all([getProgramme(), getSpeakers(), getEventSettings()]);
  // "Informations à venir" (admin → Paramètres): when off, no speakers, trainers or "à confirmer" titles.
  const show = settings.showUpcoming;
  const talks = [...CONFERENCES, ...PANELS].filter((t) => show || t.title);
  // Speakers entered in the admin (Intervenants) win over the free text of a slot.
  const days = programme.map((d) => ({
    ...d,
    slots: d.slots.map((s) => {
      if (!show) return { ...s, speakers: undefined, subtitle: s.subtitle === null ? undefined : s.subtitle };
      const names = s.ref ? speakerNames(speakers, s.ref) : null;
      return names ? { ...s, speakers: names } : s;
    }),
  }));
  const speakersOf = (id: string) =>
    show ? (days.flatMap((d) => d.slots).find((s) => s.ref === id && s.speakers)?.speakers ?? speakerNames(speakers, id) ?? undefined) : undefined;

  return (
    <>
      <PageIntro
        label="Programme · samedi 19 décembre 2026"
        title="Une journée, heure par heure"
        lines={["Une journée,", <span key="h"><Accent>heure</Accent> par heure</span>]}
        lead="Technologie, innovation et intelligence artificielle : une journée de conférences, de panels, de démonstrations et de networking, de 08:00 à 17:30."
        actions={
          <>
            <ButtonLink href="#deroule" arrow>
              Voir le déroulé
            </ButtonLink>
            <ButtonLink href="/billetterie" variant="link" arrow>
              Billetterie
            </ButtonLink>
          </>
        }
      />

      {/* ── Day by day ───────────────────────────────────────────────── */}
      <Section tone="paper" id="deroule" aria-labelledby="titre-jours" className="sheet section-standard">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel>Samedi 19 décembre</SectionLabel>
              <RevealText inView id="titre-jours" lines={["Le déroulé"]} className="type-headline text-title mt-8" />
            </div>
            <p className="max-w-sm text-muted">Conférences et panels mènent à leur description détaillée.</p>
          </div>
          <div className="mt-12">
            {days.map((d) => (
              <DaySchedule key={d.id} slots={d.slots} />
            ))}
          </div>
        </div>
      </Section>

      {/* ── Talks: stacked cards ─────────────────────────────────────── */}
      <Section tone="stone" id="conferences" aria-labelledby="titre-conferences" className="sheet section-standard">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel index="01">Prises de parole</SectionLabel>
              <RevealText
                inView
                id="titre-conferences"
                label="Quatre conférences, trois panels."
                lines={["Quatre conférences,", <span key="p">trois <Accent>panels</Accent>.</span>]}
                className="type-headline text-title mt-8"
              />
            </div>
            <p className="max-w-sm text-muted">Faites défiler : les prises de parole s’empilent dans l’ordre du programme.</p>
          </div>
          <div className="mt-14 space-y-6 lg:space-y-10">
            {talks.map((t, i) => (
              <Fragment key={t.id}>
                {t.id === PANELS[0].id && <span id="panels" aria-hidden="true" className="block h-0 scroll-mt-32" />}
                <TalkCard talk={t} index={i} speakers={speakersOf(t.id)} />
              </Fragment>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Speakers, with their photo (entered in the admin) ────────── */}
      {show && speakers.length > 0 && (
        <Section tone="stone" id="intervenants" aria-labelledby="titre-intervenants" className="sheet section-standard">
          <div className="shell">
            <SectionLabel index="02">Intervenants</SectionLabel>
            <RevealText
              inView
              id="titre-intervenants"
              label="Ils prennent la parole."
              lines={["Ils prennent", <span key="p">la <Accent>parole</Accent>.</span>]}
              className="type-headline text-title mt-8"
            />
            <SpeakerGrid speakers={speakers} />
          </div>
          <SpeakerMarquee speakers={speakers} />
        </Section>
      )}

      <CtaBand title="Un seul pass pour toute la journée" />
    </>
  );
}