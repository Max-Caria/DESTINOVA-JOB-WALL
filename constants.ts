import { Job } from './types';

export const JOB_DATA: Job[] = [
  {
    id: 1,
    title_translated: "Destination Manager (Junior)",
    title_official: "Istruttore Direttivo Amministrativo Cat. D",
    organization: "GAL Terra d'Otranto",
    location: "Lecce, Puglia",
    type: "Determinato (36 mesi)",
    salary_range: "€ 24.000 - € 28.000",
    tags: ["PNRR", "Governance", "Ibrido"],
    posted_ago: "2 giorni fa",
    destinova_tip: "Richiesta competenza specifica rendicontazione fondi EU. Corso consigliato: 'Project Management PNRR'.",
    is_hot: true
  },
  {
    id: 2,
    title_translated: "Esperto Marketing Territoriale",
    title_official: "Avviso pubblico per incarico professionale supporto RUP",
    organization: "DMO Visit Piemonte",
    location: "Torino (con trasferte)",
    type: "Consulenza P.IVA",
    salary_range: "€ 35.000 - € 42.000",
    tags: ["Marketing", "Consulenza", "Alto Impatto"],
    posted_ago: "5 giorni fa",
    destinova_tip: "Bando complesso nascosto in Albo Pretorio. Richiede 3 anni di esperienza documentata.",
    is_hot: false
  },
  {
    id: 3,
    title_translated: "Direttore Tecnico GAL",
    title_official: "Selezione Direttore Tecnico Art. 19",
    organization: "Consorzio Turistico Dolomiti",
    location: "Belluno, Veneto",
    type: "Indeterminato",
    salary_range: "€ 55.000+",
    tags: ["Executive", "In Sede", "Management"],
    posted_ago: "1 settimana fa",
    destinova_tip: "Ruolo apicale. Fondamentale conoscere le dinamiche dei CDA misti pubblico-privati.",
    is_hot: true
  },
  {
    id: 4,
    title_translated: "Community Manager del Territorio",
    title_official: "Borsa di studio ricerca-intervento",
    organization: "Fondazione PromoTuscia",
    location: "Viterbo, Lazio",
    type: "Stage / Borsa",
    salary_range: "€ 12.000 (Rimborso)",
    tags: ["Entry Level", "Community", "Smart Working"],
    posted_ago: "Oggi",
    destinova_tip: "Ottimo punto d'ingresso per Alumni neodiplomati. Focus su animazione territoriale.",
    is_hot: false
  }
];

export const ALL_TAGS = Array.from(new Set(JOB_DATA.flatMap(job => job.tags)));