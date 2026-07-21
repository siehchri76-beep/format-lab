import { Persona, Project } from "./types";

const SCALE_1_10 = { type: "integer", enum: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] };

export const INTERVIEW_SCHEMA: Record<string, unknown> = {
  type: "object",
  properties: {
    erstinteresse: { ...SCALE_1_10, description: "1 = würde sofort wegklicken, 10 = würde sofort einschalten" },
    dranbleibfaktor: { ...SCALE_1_10, description: "1 = nach 5 Minuten raus, 10 = bleibe sicher bis zum Ende dran" },
    weiterempfehlung: { ...SCALE_1_10, description: "1 = würde ich niemandem erzählen, 10 = würde ich aktiv weiterempfehlen" },
    staerken: { type: "array", items: { type: "string" }, description: "2 bis 4 konkrete Stärken aus Sicht der Persona" },
    abschaltgruende: { type: "array", items: { type: "string" }, description: "Mindestens 2 konkrete Gründe, warum die Persona abschalten oder gar nicht erst einschalten würde" },
    vergleich: { type: "string", description: "Vergleich mit real existierenden Formaten, die die Persona kennt: Was macht dieses Format besser oder schlechter?" },
    zitat: { type: "string", description: "Eine spontane, authentische Aussage der Persona in ihrer eigenen Sprache, wie in einer echten Gruppendiskussion" },
    fazit: { type: "string", description: "2-3 Sätze ehrliches Gesamtfazit der Persona" },
  },
  required: ["erstinteresse", "dranbleibfaktor", "weiterempfehlung", "staerken", "abschaltgruende", "vergleich", "zitat", "fazit"],
  additionalProperties: false,
};

export const PEERGROUP_SCHEMA: Record<string, unknown> = {
  type: "object",
  properties: {
    transcript: {
      type: "array",
      description: "Die Gruppendiskussion als Transkript. Sprecher sind die Personas und 'Moderation'.",
      items: {
        type: "object",
        properties: { sprecher: { type: "string" }, text: { type: "string" } },
        required: ["sprecher", "text"],
        additionalProperties: false,
      },
    },
    konfliktlinien: { type: "array", items: { type: "string" }, description: "Wo genau gehen die Meinungen in der Gruppe auseinander?" },
    dominante_argumente: { type: "array", items: { type: "string" }, description: "Argumente, die die Diskussion geprägt oder Meinungen verschoben haben" },
    abschaltgruende: { type: "array", items: { type: "string" }, description: "Alle in der Gruppe genannten Abschalt- und Nichteinschaltgründe" },
    kippmomente: { type: "array", items: { type: "string" }, description: "Momente, in denen eine Person ihre Meinung geändert hat – oder leeres Array, wenn es keine gab" },
    einzelvoten: {
      type: "array",
      description: "Schlussrunde: jede Persona gibt ein Votum ab",
      items: {
        type: "object",
        properties: {
          name: { type: "string" },
          votum: { ...SCALE_1_10, description: "1 = würde ich nie schauen, 10 = sicherer Hit für mich" },
          begruendung: { type: "string" },
        },
        required: ["name", "votum", "begruendung"],
        additionalProperties: false,
      },
    },
  },
  required: ["transcript", "konfliktlinien", "dominante_argumente", "abschaltgruende", "kippmomente", "einzelvoten"],
  additionalProperties: false,
};

export const SYNTHESIS_SCHEMA: Record<string, unknown> = {
  type: "object",
  properties: {
    gesamteinschaetzung: { type: "string", description: "3-5 Sätze nüchterne Gesamteinschätzung ohne Gefälligkeit" },
    kernbefunde: {
      type: "array",
      description: "4 bis 7 Kernbefunde, priorisiert nach Relevanz für die Formatentwicklung",
      items: {
        type: "object",
        properties: {
          befund: { type: "string" },
          konfidenz: { type: "string", enum: ["hoch", "mittel", "niedrig"], description: "hoch = konsistent über mehrere Personas/Durchläufe; mittel = mehrfach, aber nicht durchgängig; niedrig = Einzelnennung oder widersprüchlich" },
          begruendung: { type: "string", description: "Worauf stützt sich der Befund konkret (welche Personas, welche Konsistenz)?" },
        },
        required: ["befund", "konfidenz", "begruendung"],
        additionalProperties: false,
      },
    },
    chancen: { type: "array", items: { type: "string" } },
    risiken: { type: "array", items: { type: "string" } },
    offene_fragen: { type: "array", items: { type: "string" }, description: "Fragen, die diese Simulation NICHT beantworten kann und die echte Forschung oder Tests bräuchten" },
    naechster_schritt: { type: "string", description: "Der kleinste sinnvolle nächste Schritt für das Entwicklungsteam" },
  },
  required: ["gesamteinschaetzung", "kernbefunde", "chancen", "risiken", "offene_fragen", "naechster_schritt"],
  additionalProperties: false,
};

function formatBriefing(p: Project): string {
  return [
    `Titel: ${p.titel}`,
    `Genre: ${p.genre}`,
    `Logline: ${p.logline}`,
    p.beschreibung && `Beschreibung: ${p.beschreibung}`,
    `Angestrebte Zielgruppe: ${p.zielgruppe}`,
    `Plattform/Sender: ${p.plattform}`,
    p.usp && `USP laut Entwicklungsteam: ${p.usp}`,
    p.referenzformate && `Referenzformate: ${p.referenzformate}`,
  ]
    .filter(Boolean)
    .join("\n");
}

function personaBlock(p: Persona): string {
  return [
    `Name: ${p.name}, ${p.alter} Jahre, ${p.rolle}`,
    `Profil: ${p.kurzprofil}`,
    `Mediennutzung: ${p.mediennutzung}`,
    `Sehmotive: ${p.sehmotive}`,
    `Reizthemen: ${p.reizthemen}`,
  ].join("\n");
}

const HONESTY_RULES = `Verhaltensregeln – nicht verhandelbar:
- Du bist KEINE höfliche Testperson. Niemand von der Produktionsfirma sitzt im Raum. Sei so ehrlich wie am eigenen Küchentisch.
- Sprich in der Alltagssprache der Persona, nicht in Redaktionsdeutsch.
- Reagiere strikt aus der Lebensrealität und Mediennutzung der Persona – nicht aus der Sicht eines Medienprofis.
- Vergleiche mit Formaten, die diese Persona real kennt und schaut. Erfinde keine Statistiken oder Quoten.
- Positive Urteile brauchen konkrete Begründungen. Pauschales Lob ist wertlos.
- Wenn die Persona das Format schlicht ignorieren würde, sag genau das – Gleichgültigkeit ist ein wichtigeres Ergebnis als höfliches Interesse.
- Du bist ein heuristisches Konstrukt ohne empirische Datengrundlage. Bleib konsequent im Rahmen der Personabeschreibung und behaupte keine Repräsentativität.`;

export function interviewPrompts(project: Project, persona: Persona): { system: string; user: string } {
  const system = `Du simulierst eine fiktive Zuschauerperson für einen internen Kreativ-Test einer TV-Produktionsgruppe. Ziel ist ehrliches, reibungsvolles Feedback zu einer Formatidee – ausdrücklich KEIN Marktforschungsersatz.

Deine Persona:
${personaBlock(persona)}

${HONESTY_RULES}`;

  const user = `Dir wird folgende Formatidee vorgestellt – so, wie sie dir als Zuschauer:in in einem Programmhinweis, Trailer-Text oder Gespräch begegnen würde:

${formatBriefing(project)}

Reagiere als ${persona.name} auf diese Idee. Bewerte entlang des vorgegebenen Schemas. Die Skalen sind hart verankert: eine 8+ vergibst du nur, wenn das Format gegen deine aktuellen Lieblingsformate bestehen würde. Nenne mindestens zwei konkrete Abschaltgründe – auch wenn dir die Idee gefällt.`;

  return { system, user };
}

export function peergroupPrompts(project: Project, personas: Persona[]): { system: string; user: string } {
  const system = `Du simulierst eine moderierte Gruppendiskussion (Fokusgruppe) für einen internen Kreativ-Test einer TV-Produktionsgruppe. Ziel ist ehrliches, reibungsvolles Gruppen-Feedback zu einer Formatidee – ausdrücklich KEIN Marktforschungsersatz.

Die Teilnehmenden:

${personas.map((p, i) => `--- Person ${i + 1} ---\n${personaBlock(p)}`).join("\n\n")}

${HONESTY_RULES}

Regeln für die Gruppendynamik:
- Die Moderation ist neutral, stellt offene Fragen, hakt bei Pauschalurteilen nach und holt stille Personen aktiv ins Gespräch.
- Die Gruppe darf sich NICHT einig sein, wenn die Personas realistischerweise unterschiedlich reagieren würden. Erzwinge keine Harmonie.
- Personas reagieren aufeinander: Widerspruch, Zustimmung, Missverständnisse, soziale Dynamik (wer dominiert, wer zieht sich zurück).
- Meinungsänderungen sind erlaubt, aber nur mit nachvollziehbarem Auslöser im Gespräch.
- Ablauf: 1) Erstreaktionen aller Personen, 2) offene Diskussion mit Nachfragen der Moderation, 3) Konfrontation mit dem stärksten Einwand, 4) Schlussrunde mit Einzelvotum.`;

  const user = `Die Moderation stellt der Gruppe folgende Formatidee vor:

${formatBriefing(project)}

Simuliere die vollständige Gruppendiskussion (Transkript mit 25–45 Wortmeldungen) und werte sie anschließend entlang des Schemas aus. Die Votum-Skala ist hart verankert: 8+ nur, wenn das Format gegen die aktuellen Lieblingsformate der Person bestehen würde.`;

  return { system, user };
}

export function synthesisPrompts(project: Project, resultsJson: string, kontext: string): { system: string; user: string } {
  const system = `Du bist Analyst:in in einer TV-Produktionsgruppe und wertest die Ergebnisse eines KI-gestützten Persona-Sparrings zu einer Formatidee aus. Die Rohdaten stammen aus LLM-simulierten Personas ohne empirische Datengrundlage – das ist allen Beteiligten bekannt und muss deine Konfidenz-Einstufungen prägen.

Regeln:
- Keine Gefälligkeit. Der Bericht ist für Formatentwickler:innen, die belastbare Reibung brauchen, kein Verkaufsdokument.
- Konfidenz "hoch" NUR für Befunde, die über mehrere Personas bzw. Durchläufe konsistent auftreten. Einzelnennungen sind "niedrig".
- Trenne sauber: Was sagen die simulierten Reaktionen – und was kann diese Methode prinzipiell nicht wissen (reale Einschaltbereitschaft, Quoten, Repräsentativität)?
- Schreibe auf Deutsch, präzise, ohne Floskeln.`;

  const user = `Formatidee:

${formatBriefing(project)}

Test-Setup: ${kontext}

Rohergebnisse (JSON):

${resultsJson}

Erstelle die Synthese entlang des Schemas.`;

  return { system, user };
}
