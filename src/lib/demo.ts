import { InterviewData, PeerGroupData, Persona, Project, Synthesis } from "./types";

// Demo-Modus: liefert plausible, variierende Beispiel-Ergebnisse ohne API-Key.
// Deterministisch pro (Persona, Durchlauf), damit Reports stabil bleiben.

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pick<T>(arr: T[], seed: number, offset = 0): T {
  return arr[(seed + offset) % arr.length];
}

function score(seed: number, offset: number, min = 3, max = 8): number {
  return min + ((seed >> offset) % (max - min + 1));
}

const STAERKEN = [
  "Die Grundidee ist sofort verständlich – ich wusste nach einem Satz, worum es geht",
  "Das Thema hat für mich persönlich einen echten Anknüpfungspunkt",
  "So etwas gibt es in dieser Form noch nicht, das macht neugierig",
  "Der Titel bleibt hängen, darüber würde man reden",
  "Ich kann mir die Bilder dazu sofort vorstellen",
  "Das könnte Gesprächsstoff im Freundeskreis werden",
];

const ABSCHALT = [
  "Ich sehe noch nicht, warum ich nach Folge 1 wiederkommen sollte",
  "Das klingt nach einer Idee, die nach 20 Minuten auserzählt ist",
  "So etwas Ähnliches habe ich schon gesehen – und das war besser gemacht",
  "Für meinen Alltag ist das zu anstrengend, das schaue ich abends nicht",
  "Die Zielgruppe, die hier angepeilt wird, bin ich auf dem Papier – aber gemeint fühle ich mich nicht",
  "Wenn die Umsetzung billig aussieht, bin ich sofort raus",
  "Ich würde es schlicht nicht finden – auf meinen Plattformen taucht so etwas nicht auf",
];

const VERGLEICHE = [
  "Erinnert mich an internationale Vorbilder – die Messlatte liegt da sehr hoch",
  "Im Vergleich zu dem, was ich sonst schaue, fehlt mir hier der klare Haken",
  "Gegen meine aktuellen Lieblingsformate würde es schwer bestehen, hat aber eine eigene Farbe",
  "Das erinnert an ein Format, das ich mochte – aber die entscheidende Zutat fehlt noch",
];

const ZITATE = [
  "Klingt erstmal gut – aber ich glaub, ich würd's mir vormerken und dann nie anschauen.",
  "Wenn das gut gemacht ist, bin ich dabei. Wenn nicht, gnadenlos weg.",
  "Kann ein Hit werden oder komplett untergehen, dazwischen seh ich wenig.",
  "Dafür müsste ich was anderes NICHT schauen. Und das müsste es erstmal schaffen.",
];

export function demoInterview(project: Project, persona: Persona, iteration: number): InterviewData {
  const seed = hash(project.id + persona.id + iteration);
  const erst = score(seed, 2);
  return {
    erstinteresse: erst,
    dranbleibfaktor: Math.max(1, erst - ((seed >> 5) % 3)),
    weiterempfehlung: Math.max(1, erst - ((seed >> 7) % 4)),
    staerken: [pick(STAERKEN, seed), pick(STAERKEN, seed, 3)],
    abschaltgruende: [pick(ABSCHALT, seed), pick(ABSCHALT, seed, 2), pick(ABSCHALT, seed, 5)].slice(0, 2 + (seed % 2)),
    vergleich: pick(VERGLEICHE, seed),
    zitat: `[DEMO] ${pick(ZITATE, seed)}`,
    fazit: `[DEMO-MODUS] Beispielhaftes Fazit von ${persona.name} (${persona.rolle}): Die Idee erzeugt Erstinteresse von ${erst}/10, aber der Dranbleib-Faktor hängt komplett an der Umsetzung. Echte Persona-Antworten erscheinen hier, sobald ein API-Key hinterlegt ist.`,
  };
}

export function demoPeergroup(project: Project, personas: Persona[], iteration: number): PeerGroupData {
  const seed = hash(project.id + "pg" + iteration);
  const transcript = [
    { sprecher: "Moderation", text: `[DEMO-MODUS] Willkommen zur Gruppendiskussion über „${project.titel}“. Erste Reaktionen?` },
    ...personas.slice(0, 4).map((p, i) => ({
      sprecher: p.name,
      text: `[DEMO] ${pick(ZITATE, seed, i)} (Beispielantwort – echte Diskussion folgt mit API-Key.)`,
    })),
    { sprecher: "Moderation", text: "[DEMO] Wo widersprecht ihr euch am stärksten?" },
    { sprecher: personas[0]?.name ?? "Person 1", text: `[DEMO] ${pick(ABSCHALT, seed, 1)}.` },
    { sprecher: personas[1]?.name ?? "Person 2", text: `[DEMO] Sehe ich anders: ${pick(STAERKEN, seed, 2)}.` },
  ];
  return {
    transcript,
    konfliktlinien: ["[DEMO] Jüngere vs. ältere Personas: Auffindbarkeit auf den eigenen Plattformen", "[DEMO] Neuigkeitswert vs. Vertrautheit des Erzählrahmens"],
    dominante_argumente: ["[DEMO] Die Grundidee trägt nur mit einem klaren Fortsetzungsversprechen"],
    abschaltgruende: [pick(ABSCHALT, seed), pick(ABSCHALT, seed, 3)],
    kippmomente: ["[DEMO] Eine Persona kippt von Skepsis zu Interesse, als das Referenzformat genannt wird"],
    einzelvoten: personas.map((p, i) => ({
      name: p.name,
      votum: score(hash(p.id + iteration), 3),
      begruendung: `[DEMO] Beispielbegründung von ${p.name}.`,
    })),
  };
}

export function demoSynthesis(project: Project): Synthesis {
  return {
    gesamteinschaetzung: `[DEMO-MODUS] Dies ist eine Beispiel-Synthese für „${project.titel}“, erzeugt ohne API-Key. Sie zeigt Struktur und Tiefe des echten Reports: eine nüchterne Gesamteinschätzung, priorisierte Kernbefunde mit Konfidenz-Einstufung und die Grenzen der Methode.`,
    kernbefunde: [
      { befund: "[DEMO] Das Erstinteresse ist über die Personas hinweg vorhanden, der Dranbleib-Faktor fällt dagegen konsistent ab", konfidenz: "hoch", begruendung: "[DEMO] Muster tritt in fast allen simulierten Interviews auf" },
      { befund: "[DEMO] Die angepeilte junge Zielgruppe würde das Format auf ihren Plattformen schlicht nicht finden", konfidenz: "mittel", begruendung: "[DEMO] Von zwei jüngeren Personas genannt, nicht von allen" },
      { befund: "[DEMO] Der Titel funktioniert als Gesprächsanlass", konfidenz: "niedrig", begruendung: "[DEMO] Einzelnennung" },
    ],
    chancen: ["[DEMO] Klarer, sofort verständlicher Grundkonflikt", "[DEMO] Anschlussfähig an aktuelle Sehgewohnheiten der Kernzielgruppe"],
    risiken: ["[DEMO] Fortsetzungsversprechen (Folge 2+) noch nicht erkennbar", "[DEMO] Gefahr des Vergleichs mit besser budgetierten internationalen Vorbildern"],
    offene_fragen: [
      "Reale Einschaltbereitschaft und Quotenpotenzial – prinzipiell nicht simulierbar",
      "Wirkung von Cast, Look und Trailer – hier lag nur das Text-Briefing vor",
      "Zahlungsbereitschaft/Abo-Effekte bei Streaming-Auswertung",
    ],
    naechster_schritt: "[DEMO] API-Key hinterlegen (.env.local) und den Test mit echten Persona-Simulationen wiederholen.",
  };
}
