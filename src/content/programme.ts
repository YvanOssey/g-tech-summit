/**
 * Programme — source: TDR G-Tech Summit 2026 (v2.0), validated by the organisers.
 *
 * Editorial rules applied to the source:
 * - typos fixed, wording kept;
 * - durations are only stated when the source gives them unambiguously;
 * - speakers are "à confirmer" in the source → rendered as pending;
 * - Session numbering is written without "#" (Conférence 1, Panel 2…).
 * - 2026-10-27: official programme from the organisers, theme
 *   "Technologie • Innovation • Intelligence artificielle"; no hackathon this
 *   edition.
 * - 2026-12-11: official programme v2 from the organisers — ONE day only,
 *   Saturday 19 December 2026, 08:00–17:30. No formations express nor
 *   ateliers this edition. Panel 3, Conférence-débat and Showcase Tech still
 *   have no description.
 *
 * The public site reads the slots from the database (admin → Programme); the
 * DAYS below are the fallback and must match supabase/migrations/0010.
 */

export type SessionType =
  | "accueil"
  | "ouverture"
  | "conference"
  | "panel"
  | "formation"
  | "atelier"
  | "quiz"
  | "pitch"
  | "cloture"
  | "networking"
  | "pause";

export const SESSION_TYPE_LABEL: Record<SessionType, string> = {
  accueil: "Accueil",
  ouverture: "Ouverture",
  conference: "Conférence",
  panel: "Panel",
  formation: "Formation",
  atelier: "Ateliers",
  quiz: "Quiz & démos",
  pitch: "Showcase",
  cloture: "Clôture",
  networking: "Networking",
  pause: "Pause",
};

export interface Slot {
  start: string;
  end?: string;
  type: SessionType;
  title: string;
  /** null = title not confirmed */
  subtitle?: string | null;
  detail?: string;
  zone: string;
  /** Anchor of the detailed description on /programme */
  ref?: string;
  /** Confirmed speakers, as typed in the admin (e.g. "Awa Koné, Jean Yao"). */
  speakers?: string;
}

export interface Day {
  id: "jour-1";
  index: 1;
  date: string;
  label: string;
  theme: string;
  slots: readonly Slot[];
}

export const DAYS: readonly Day[] = [
  {
    id: "jour-1",
    index: 1,
    date: "2026-12-19",
    label: "Samedi 19 décembre",
    theme: "Conférences, panels & showcase tech",
    slots: [
      { start: "08:00", end: "08:45", type: "accueil", title: "Accueil et enregistrement des participants", zone: "" },
      { start: "08:45", end: "09:15", type: "ouverture", title: "Cérémonie officielle d’ouverture", zone: "" },
      { start: "09:15", end: "09:55", type: "conference", title: "Conférence 1", subtitle: "Intelligence artificielle et avenir du travail", zone: "", ref: "conference-1" },
      { start: "09:55", end: "10:35", type: "conference", title: "Conférence 2", subtitle: "Entrepreneuriat technologique en Afrique", zone: "", ref: "conference-2" },
      { start: "10:35", end: "10:50", type: "pause", title: "Pause-café et networking", zone: "" },
      { start: "10:50", end: "11:35", type: "quiz", title: "Démonstrations technologiques et échanges avec les participants", zone: "" },
      { start: "11:35", end: "12:20", type: "conference", title: "Conférence 3", subtitle: "Innovation numérique en Côte d’Ivoire — bilan et perspectives", zone: "", ref: "conference-3" },
      { start: "12:20", end: "13:15", type: "pause", title: "Pause et visite des stands", zone: "" },
      { start: "13:15", end: "13:35", type: "quiz", title: "Quiz Tech et animations interactives", zone: "" },
      { start: "13:35", end: "14:15", type: "panel", title: "Panel 1", subtitle: "Diversité et inclusion dans la tech", zone: "", ref: "panel-1" },
      { start: "14:15", end: "15:00", type: "pitch", title: "Showcase Tech", subtitle: "Présentation de projets innovants, solutions numériques et startups", zone: "" },
      { start: "15:00", end: "15:45", type: "panel", title: "Panel 2", subtitle: "Cybersécurité et données — enjeux et bonnes pratiques", zone: "", ref: "panel-2" },
      { start: "15:45", end: "16:20", type: "panel", title: "Panel 3", subtitle: "L’avenir de l’écosystème technologique africain", zone: "", ref: "panel-3" },
      { start: "16:20", end: "17:00", type: "conference", title: "Conférence-débat", subtitle: "Souveraineté numérique africaine — défis et opportunités", zone: "", ref: "conference-debat" },
      { start: "17:00", end: "17:15", type: "cloture", title: "Cérémonie officielle de clôture et remerciements", zone: "" },
      { start: "17:15", end: "17:30", type: "networking", title: "Cocktail de clôture et networking", zone: "" },
    ],
  },
];

export interface Talk {
  id: string;
  kind: string;
  title: string | null;
  description: string | null;
  objectives?: readonly string[];
  format?: string;
  when: string;
}

export const CONFERENCES: readonly Talk[] = [
  {
    id: "conference-1",
    kind: "Conférence 1",
    title: "Intelligence artificielle & avenir du travail",
    description:
      "L’intelligence artificielle transforme profondément le marché du travail. Cette conférence explore les impacts concrets de l’IA sur les métiers, les opportunités pour les professionnels africains et les compétences clés à développer pour rester compétitif.",
    objectives: [
      "Comprendre les enjeux de l’IA sur l’emploi en Afrique",
      "Identifier les opportunités créées par l’IA",
      "Découvrir des outils IA accessibles et utilisables immédiatement",
      "Monter en compétences face à l’IA",
    ],
    format: "40 min",
    when: "Samedi 19 · 09:15",
  },
  {
    id: "conference-2",
    kind: "Conférence 2",
    title: "Entrepreneuriat tech en Afrique : défis, réussites & stratégies",
    description:
      "Des parcours d’entrepreneurs ivoiriens et africains qui ont bâti des solutions locales à fort impact. Les défis propres au contexte africain — financement, infrastructure, marché — et les stratégies pour créer et faire grandir une startup tech.",
    objectives: [
      "Donner envie de se lancer dans l’entrepreneuriat tech",
      "Partager des méthodes concrètes de croissance",
      "Mettre en lumière des réussites de l’écosystème ivoirien",
      "Identifier les ressources et réseaux disponibles",
    ],
    format: "40 min",
    when: "Samedi 19 · 09:55",
  },
  {
    id: "conference-3",
    kind: "Conférence 3",
    title: "Innovation numérique en Côte d’Ivoire : bilan & perspectives",
    description:
      "Un état des lieux de l’écosystème numérique ivoirien — politiques publiques, initiatives privées, projets structurants — et les secteurs à fort potentiel : fintech, agrotech, edtech, santé digitale. Le rôle de la jeunesse dans cette transformation est au centre.",
    objectives: [
      "Dresser un état des lieux objectif du numérique en Côte d’Ivoire",
      "Identifier les secteurs porteurs pour les jeunes",
      "Comprendre les politiques publiques et leur impact",
      "S’engager dans la transformation numérique nationale",
    ],
    format: "45 min",
    when: "Samedi 19 · 11:35",
  },
  {
    id: "conference-debat",
    kind: "Conférence-débat",
    title: "Souveraineté numérique africaine : défis et opportunités",
    description: null,
    format: "40 min",
    when: "Samedi 19 · 16:20",
  },
];

export const PANELS: readonly Talk[] = [
  {
    id: "panel-1",
    kind: "Panel 1",
    title: "Diversité & inclusion dans la tech : où en est-on en Afrique ?",
    description:
      "La représentation des femmes et des jeunes issus de milieux défavorisés dans la tech africaine, des initiatives inspirantes et des pistes concrètes pour un écosystème plus inclusif et équitable.",
    format: "40 min — présentation courte, débat modéré, questions du public",
    when: "Samedi 19 · 13:35",
  },
  {
    id: "panel-2",
    kind: "Panel 2",
    title: "Cybersécurité & Données : enjeux et bonnes pratiques",
    description: null,
    format: "45 min",
    when: "Samedi 19 · 15:00",
  },
  {
    id: "panel-3",
    kind: "Panel 3",
    title: "L’avenir de l’écosystème technologique africain",
    description: null,
    format: "35 min",
    when: "Samedi 19 · 15:45",
  },
];
