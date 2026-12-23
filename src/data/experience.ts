import type { L } from '../i18n/strings';

export type Experience = {
  range: L;
  location: L;
  company: string;
  role: L;
  summary: L;
  bullets: { lead: L; rest: L }[];
  stack: string[];
  focus: L[];
};

export const experience: Experience[] = [
  {
    range: { en: '2024 — NOW', fr: '2024 — AUJ.' },
    location: { en: 'Tunis · On-site / Hybrid', fr: 'Tunis · Sur site / Hybride' },
    company: 'Aziza — Groupe Slama',
    role: {
      en: 'Fullstack Engineer & Tech Lead — Retail (530+ stores)',
      fr: 'Ingénieur Fullstack & Référent Technique — Retail (530+ magasins)',
    },
    summary: {
      en: 'Tech lead on 7 systems (4 in production) across a 530-store, 6-brand retail group. Owning stack choices, architectures from scratch, technical specs, and stakeholder workshops with IT, Finance, and Operations.',
      fr: 'Référent technique sur 7 systèmes (dont 4 en production) dans un groupe de 530 magasins et 6 enseignes. Choix des stacks, architectures from scratch, spécifications techniques, et ateliers avec DSI, Finance et Opérations.',
    },
    bullets: [
      {
        lead: { en: 'Designed', fr: 'Conçu' },
        rest: { en: 'a multi-company payment platform (Spring Boot, Angular, Flutter) — 4K+ users, 530 POS, 6 brands.', fr: 'une plateforme de paiement multi-entreprises (Spring Boot, Angular, Flutter) — 4K+ utilisateurs, 530 PDV, 6 enseignes.' },
      },
      {
        lead: { en: 'Architected', fr: 'Architecturé' },
        rest: { en: 'Aziza CRM (NestJS 11, React 18, PostgreSQL, Redis/Bull, Oracle) — in production on 500+ stores at crm.aziza.tn with Oracle ERP sync, CSV sales ingestion and 5 Bull processors.', fr: 'Aziza CRM (NestJS 11, React 18, PostgreSQL, Redis/Bull, Oracle) — en production sur 500+ magasins via crm.aziza.tn avec sync ERP Oracle, ingestion CSV des ventes et 5 processeurs Bull.' },
      },
      {
        lead: { en: 'Shipped', fr: 'Livré' },
        rest: { en: 'Aziza Smartbon (NestJS 11 + Fastify + PostgreSQL 16 + Prisma + BullMQ + React) — B2B voucher-sales platform, rewritten from Express + MongoDB as a v2 live since October 2026: 150+ REST endpoints, multi-level approval workflow, automated PDF/XML/barcode generation and 80K voucher codes migrated.', fr: 'Aziza Smartbon (NestJS 11 + Fastify + PostgreSQL 16 + Prisma + BullMQ + React) — plateforme de vente B2B de bons, réécrite depuis Express + MongoDB en v2, en production depuis octobre 2026 : 150+ endpoints REST, workflow d’approbation multi-niveaux, génération auto de PDF/XML/codes-barres et 80K codes migrés.' },
      },
      {
        lead: { en: 'Built', fr: 'Construit' },
        rest: { en: 'Aziza Smartflow (NestJS 11 + FastAPI + PostgreSQL 16 + BullMQ + React) — modular internal automation hub turning long back-office processes into automated flows (RTL Arabic PDFs, STEG/SONEDE invoice downloads, multi-store doc checks).', fr: 'Aziza Smartflow (NestJS 11 + FastAPI + PostgreSQL 16 + BullMQ + React) — hub interne d’automatisation modulaire qui transforme les processus back-office longs en flux automatisés (PDF arabe RTL, téléchargement factures STEG/SONEDE, contrôle docs multi-magasins).' },
      },
      {
        lead: { en: 'Building', fr: 'En cours' },
        rest: { en: 'Aziza Digital Workplace (NestJS 10 + React 18 + Prisma 7 + PostgreSQL 16 + Redis + MinIO) — in development: bilingual FR/AR (native RTL) HR PWA for 4K+ employees across 530 stores, with matricule + OTP SMS auth, no-code workflow engine, DOCX→PDF generation and on-premise hosting.', fr: 'Aziza Digital Workplace (NestJS 10 + React 18 + Prisma 7 + PostgreSQL 16 + Redis + MinIO) — en cours de développement : PWA RH bilingue FR/AR (RTL natif) pour 4K+ collaborateurs sur 530 magasins, avec auth matricule + OTP SMS, moteur de workflows no-code, génération DOCX→PDF et hébergement on-premise.' },
      },
      {
        lead: { en: 'Set up', fr: 'Mis en place' },
        rest: { en: 'the test strategy (3.7K+ automated tests, 80%+ coverage), CI/CD pipelines, production monitoring (Grafana, Firebase), and onboarding for 2 interns/year.', fr: 'la stratégie de tests (3,7K+ tests automatisés, 80%+), pipelines CI/CD, monitoring production (Grafana, Firebase), et l’onboarding de 2 stagiaires/an.' },
      },
    ],
    stack: ['Spring Boot', 'NestJS', 'React', 'Angular', 'Flutter', 'PostgreSQL', 'MongoDB', 'Docker', 'Codemagic', 'Firebase'],
    focus: [
      { en: 'Tech Lead', fr: 'Référent Tech' },
      { en: 'Platform', fr: 'Plateforme' },
      { en: 'Mobile', fr: 'Mobile' },
      { en: 'DevOps', fr: 'DevOps' },
    ],
  },
  {
    range: { en: '2022 — 2025', fr: '2022 — 2025' },
    location: { en: 'Tunis · Remote', fr: 'Tunis · Distanciel' },
    company: 'NourriCo (FoodTech Startup)',
    role: {
      en: 'Fullstack Engineer (Freelance) — sole engineer, zero-to-prod',
      fr: 'Ingénieur Fullstack (Freelance) — seul ingénieur, de zéro à la prod',
    },
    summary: {
      en: 'Owned the full technical scope as sole engineer — NestJS/MongoDB backend, two Flutter cross-platform apps, and an Angular admin with embedded BI. Contributed directly to the startup’s official labelling.',
      fr: 'Responsabilité technique totale en tant que seul ingénieur — backend NestJS/MongoDB, deux apps Flutter cross-platform, et un admin Angular avec BI intégrée. Contribution directe à la labellisation officielle de la startup.',
    },
    bullets: [
      {
        lead: { en: 'Defined', fr: 'Défini' },
        rest: { en: 'the technical vision: stacks (NestJS, Flutter, Angular, MongoDB), Clean Architecture, MVVM/BLoC, data model, API contracts.', fr: 'la vision technique : stacks (NestJS, Flutter, Angular, MongoDB), Clean Architecture, MVVM/BLoC, modèle de données, contrats d’API.' },
      },
      {
        lead: { en: 'Built', fr: 'Développé' },
        rest: { en: 'the NestJS/MongoDB backend from scratch — secured REST APIs, complex business logic (orders, deliveries, payments, real-time tracking).', fr: 'le backend NestJS/MongoDB from scratch — APIs REST sécurisées, logique métier complexe (commandes, livraisons, paiements, suivi temps réel).' },
      },
      {
        lead: { en: 'Shipped', fr: 'Livré' },
        rest: { en: 'two cross-platform Flutter apps (clients + partners) and an Angular admin with BI. +30% perf via indexing, lazy loading, caching. 200+ tests, GitLab CI.', fr: 'deux apps Flutter cross-platform (clients + partenaires) et un admin Angular avec BI. +30% de perf via indexation, lazy loading, caching. 200+ tests, GitLab CI.' },
      },
    ],
    stack: ['NestJS', 'MongoDB', 'Flutter', 'Dart', 'Angular', 'TypeScript', 'GitLab CI'],
    focus: [
      { en: 'Sole Engineer', fr: 'Ingénieur unique' },
      { en: 'Architecture', fr: 'Architecture' },
      { en: 'Mobile', fr: 'Mobile' },
    ],
  },
  {
    range: { en: 'Apr — Sep 2023', fr: 'Avr — Sep 2023' },
    location: { en: 'Paris · On-site (Agile/Scrum)', fr: 'Paris · Sur site (Agile/Scrum)' },
    company: 'Groupe Carrefour',
    role: {
      en: 'Fullstack Engineer (Final-year Internship · PFE)',
      fr: 'Ingénieur Fullstack (Stage PFE)',
    },
    summary: {
      en: 'Built Quale (Java, Angular, PostgreSQL), an automated supplier-penalty app deployed across every Carrefour France warehouse — −40% processing time.',
      fr: 'Développement de Quale (Java, Angular, PostgreSQL), application de pénalisation automatisée des fournisseurs déployée dans tous les entrepôts Carrefour France — −40% temps de traitement.',
    },
    bullets: [
      {
        lead: { en: 'Integrated', fr: 'Intégré' },
        rest: { en: 'Java backend APIs and Angular frontends with complex supply-chain business rules and validation workflows.', fr: 'des APIs backend Java et frontends Angular avec règles métier complexes et workflows de validation supply chain.' },
      },
      {
        lead: { en: 'Hit', fr: 'Atteint' },
        rest: { en: '75% test coverage (Jest) with automated CI/CD via GitLab + Jenkins.', fr: '75% de couverture (Jest) avec CI/CD automatisé via GitLab + Jenkins.' },
      },
      {
        lead: { en: 'Worked', fr: 'Travaillé' },
        rest: { en: 'inside an Agile/Scrum cell with full ceremony participation and Confluence documentation.', fr: 'au sein d’une cellule Agile/Scrum, avec participation complète aux cérémonies et documentation Confluence.' },
      },
    ],
    stack: ['Java', 'Angular', 'PostgreSQL', 'GitLab CI', 'Jenkins', 'Jest'],
    focus: [
      { en: 'Internship', fr: 'Stage PFE' },
      { en: 'Supply Chain', fr: 'Supply Chain' },
      { en: 'Agile/Scrum', fr: 'Agile/Scrum' },
    ],
  },
];
