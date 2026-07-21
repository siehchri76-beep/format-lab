export type Persona = {
  id: string;
  name: string;
  alter: number;
  rolle: string;
  kurzprofil: string;
  mediennutzung: string;
  sehmotive: string;
  reizthemen: string;
  custom: boolean;
  aktiv: boolean;
};

export type Project = {
  id: string;
  titel: string;
  genre: string;
  logline: string;
  beschreibung: string;
  zielgruppe: string;
  plattform: string;
  usp: string;
  referenzformate: string;
  createdAt: string;
};

export type InterviewData = {
  erstinteresse: number;
  dranbleibfaktor: number;
  weiterempfehlung: number;
  staerken: string[];
  abschaltgruende: string[];
  vergleich: string;
  zitat: string;
  fazit: string;
};

export type InterviewResult = {
  personaId: string;
  iteration: number;
  data: InterviewData;
};

export type PeerGroupData = {
  transcript: { sprecher: string; text: string }[];
  konfliktlinien: string[];
  dominante_argumente: string[];
  abschaltgruende: string[];
  kippmomente: string[];
  einzelvoten: { name: string; votum: number; begruendung: string }[];
};

export type Kernbefund = {
  befund: string;
  konfidenz: "hoch" | "mittel" | "niedrig";
  begruendung: string;
};

export type Synthesis = {
  gesamteinschaetzung: string;
  kernbefunde: Kernbefund[];
  chancen: string[];
  risiken: string[];
  offene_fragen: string[];
  naechster_schritt: string;
};

export type RunMode = "interview" | "peergroup";

export type Run = {
  id: string;
  projectId: string;
  mode: RunMode;
  personaIds: string[];
  durchlaeufe: number;
  status: "running" | "done" | "error";
  demo: boolean;
  progress: string;
  error?: string;
  createdAt: string;
  finishedAt?: string;
  interviews?: InterviewResult[];
  peergroups?: PeerGroupData[];
  synthesis?: Synthesis;
};

export type DB = {
  projects: Project[];
  personas: Persona[];
  runs: Run[];
};
