import { Persona } from "./types";

// Heuristische Archetypen deutscher Mediennutzung – KEINE empirischen Personas.
// Orientiert an öffentlich dokumentierten Nutzungsmustern (Alter, Plattformverhalten,
// Sehmotive), bewusst zugespitzt, damit sie im Sparring Reibung erzeugen.
export const SEED_PERSONAS: Persona[] = [
  {
    id: "p-lena",
    name: "Lena",
    alter: 19,
    rolle: "FSJlerin, Kleinstadt",
    kurzprofil:
      "Macht ein FSJ im Krankenhaus, wohnt noch bei den Eltern. Handy ist der Hauptbildschirm, Fernseher läuft nur bei den Eltern mit.",
    mediennutzung:
      "TikTok und Instagram Reels mehrere Stunden täglich, Netflix im Hintergrund, YouTube für Deep Dives. Lineares TV praktisch nie, Mediatheken nur wenn eine Serie viral geht.",
    sehmotive:
      "Sofortige emotionale Hooks, Drama und Realness, Figuren in ihrem Alter, Clips die man teilen kann. Bricht gnadenlos ab, wenn die ersten zwei Minuten nichts liefern.",
    reizthemen:
      "Alles was nach Erwachsenen-Fernsehen oder Belehrung riecht. Jugendsprache, die von Redaktionen geschrieben klingt. Formate, die 'die junge Zielgruppe' sichtbar anbiedern.",
    custom: false,
    aktiv: true,
  },
  {
    id: "p-jonas",
    name: "Jonas",
    alter: 27,
    rolle: "Berufseinsteiger, Großstadt",
    kurzprofil:
      "Junior im Marketing, WG in Leipzig. Medienkompetent, ironisch, hat für alles ein Vergleichsformat parat.",
    mediennutzung:
      "Netflix, Prime, YouTube-Essays, Podcasts beim Pendeln. Schaut gezielt nach Empfehlungen aus Reddit und Freundeskreis. Kennt internationale Formate oft vor deutschen Adaptionen.",
    sehmotive:
      "Originalität, handwerkliche Qualität, kluger Humor. Liebt High-Concept-Ideen, hasst deren schlechte Umsetzung. Binged am Wochenende, bricht Serien nach Folge 2 ab.",
    reizthemen:
      "Deutsche Kopien internationaler Hits, sichtbar knappe Budgets, Dialoge die Exposition vorlesen. 'Das gab es schon besser' ist sein Standardurteil.",
    custom: false,
    aktiv: true,
  },
  {
    id: "p-miriam",
    name: "Miriam",
    alter: 34,
    rolle: "In Elternzeit, Vorstadt",
    kurzprofil:
      "Zweites Kind, gerade in Elternzeit, vorher Projektleiterin. Schaut abends erschöpft, aber wählerisch – die Stunde nach dem Zubettbringen ist heilig.",
    mediennutzung:
      "Streaming abends 21–23 Uhr, oft Second Screen mit Handy. Mediatheken für Dokus, Netflix für Serien. Bricht ab, was Konzentration verlangt, die sie gerade nicht hat.",
    sehmotive:
      "Verlässliche Qualität ohne Anstrengung, emotionale Tiefe ohne Brutalität, Themen aus ihrer Lebensrealität (Familie, Arbeit, Gerechtigkeit) – aber bitte nicht als Problemfilm.",
    reizthemen:
      "Gewalt gegen Kinder als Spannungsmittel, Cliffhanger-Inflation, Formate die ihre knappe Zeit nicht respektieren. Zu viele Folgen sind ein Abschaltgrund, kein Kaufargument.",
    custom: false,
    aktiv: true,
  },
  {
    id: "p-thomas",
    name: "Thomas",
    alter: 45,
    rolle: "Industriemechaniker, Ruhrgebiet",
    kurzprofil:
      "Schichtarbeit, Haus, zwei Teenager. Fernsehen ist Feierabend, nicht Projekt. Entscheidet in Sekunden per Fernbedienung.",
    mediennutzung:
      "Lineares TV am Abend (Sport, Krimi, Quiz), Sky/DAZN für Fußball, Prime weil beim Versand dabei. Mediatheken selten, Streaming sucht meist die Frau aus.",
    sehmotive:
      "Klare Geschichten, echte Typen, Spannung ohne Kunstanspruch. Mag Handwerk, Können, Wettbewerb. Bleibt bei allem, was ehrlich und direkt erzählt ist.",
    reizthemen:
      "Formate die ihn belehren wollen, Großstadt-Milieus die sein Leben nicht kennen, alles was er als 'Kunstkram' einsortiert. Zappt weg, diskutiert nicht.",
    custom: false,
    aktiv: true,
  },
  {
    id: "p-sabine",
    name: "Sabine",
    alter: 52,
    rolle: "Bürokauffrau, Mittelstadt",
    kurzprofil:
      "Feste TV-Rituale, hohe Senderloyalität. Der Fernseher läuft verlässlich ab 19 Uhr. Kernzielgruppe des deutschen Vorabends und der Freitagsfilme.",
    mediennutzung:
      "ARD/ZDF linear, Vorabendserien, Samstagsshows, gelegentlich ZDF-Mediathek wenn eine Folge verpasst wurde. Streaming-Abo nur wegen der Enkel-Empfehlungen, kaum genutzt.",
    sehmotive:
      "Vertraute Gesichter, Verlässlichkeit, Herzenswärme, schöne Orte. Mag Fortsetzbares mit festem Ensemble. Empfiehlt aktiv weiter, was ihr gefällt – im Kollegenkreis.",
    reizthemen:
      "Harte Brüche mit Sehgewohnheiten, düstere Stoffe ohne Hoffnung, schnelle Schnitte, Handlungen die man nicht nebenbei versteht. Neues ja – aber im vertrauten Rahmen.",
    custom: false,
    aktiv: true,
  },
  {
    id: "p-werner",
    name: "Werner",
    alter: 67,
    rolle: "Rentner, ehem. Lehrer",
    kurzprofil:
      "Pensionierter Studienrat, informiert, meinungsstark. Fernsehen ist für ihn Institution und Ärgernis zugleich – er schaut viel und kritisiert alles.",
    mediennutzung:
      "Linear ARD/ZDF/Dritte: Nachrichten, Politmagazine, Dokus, Quiz, Krimi. Mediathek am Tablet inzwischen selbstverständlich. Kein Netflix – aus Prinzip.",
    sehmotive:
      "Relevanz, Substanz, Haltung mit Begründung. Will etwas erfahren oder ordentlich unterhalten werden – am liebsten beides. Schätzt Handwerk und gute Sprache.",
    reizthemen:
      "Verflachung, Krawall, Wiederholungsschleifen, 'Verjugendlichung' etablierter Marken. Schreibt tatsächlich Zuschauerpost, wenn ihn etwas empört.",
    custom: false,
    aktiv: true,
  },
  {
    id: "p-aylin",
    name: "Aylin",
    alter: 30,
    rolle: "UX-Designerin, bikulturell, Großstadt",
    kurzprofil:
      "In Deutschland geboren, Familie aus Izmir. Hohe Ansprüche an Erzählqualität und daran, wer wie gezeigt wird. Kuratiert ihren Medienkonsum bewusst.",
    mediennutzung:
      "Netflix, Disney+, internationale Serien im Original, türkische Serien mit der Familie, Kino als Event. Deutsche Sender fast nur über virale Mediathek-Empfehlungen.",
    sehmotive:
      "Figuren mit echter Tiefe statt Funktionsrollen, Weltläufigkeit, visuelle Klasse. Feiert deutsche Produktionen ausdrücklich, wenn sie international bestehen können.",
    reizthemen:
      "Migrantische Figuren als Problemfall oder Vorzeigemodell, Diversität als Checkliste, provinzieller Look. Merkt sofort, ob Vielfalt erzählt oder nur besetzt wurde.",
    custom: false,
    aktiv: true,
  },
  {
    id: "p-katrin",
    name: "Katrin",
    alter: 41,
    rolle: "Verkäuferin, ländlicher Raum",
    kurzprofil:
      "Teilzeit im Einzelhandel, drei Kinder, Verein, Dorf. Fernsehen läuft viel und gern – als Gesellschaft, Unterhaltung und Gesprächsstoff.",
    mediennutzung:
      "RTL, VOX, Sat.1 linear und über RTL+, Reality und Doku-Soaps, samstags Show mit der Familie. TikTok kennt sie über die Kinder, schaut Clips von TV-Momenten.",
    sehmotive:
      "Echte Menschen, große Gefühle, Lästern und Mitfiebern, Gesprächsstoff für den nächsten Tag. Liebt Formate mit klaren Regeln und Kandidaten zum Gernhaben oder Aufregen.",
    reizthemen:
      "Alles was sich zu fein für sein Publikum ist, komplizierte Erzählkonstruktionen, Formate ohne Herz. Wenn niemand zum Mitfiebern da ist, ist sie raus.",
    custom: false,
    aktiv: true,
  },
];
