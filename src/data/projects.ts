import type { L } from '../i18n/strings';

export type Project = {
  id: string;
  year: string;
  title: string;
  stack: string;
  impact: L;
  summary: L;
  detail: L;
  tags: string[];
  metrics: { n: string; em: string; l: L }[];
  logo?: string;
  screenshots?: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    id: 'aziza-pay',
    year: '2024',
    title: 'Aziza Pay',
    stack: 'Spring Boot · Angular · Flutter',
    impact: { en: '4K+ users · 530 POS · 6 brands', fr: '4K+ utilisateurs · 530 PDV · 6 enseignes' },
    summary: {
      en: 'Multi-company payment platform built from scratch — operator dashboards and a Flutter app deployed across 530 POS terminals and 6 retail brands.',
      fr: 'Plateforme de paiement multi-entreprises conçue de zéro — dashboards opérateurs et application Flutter déployée sur 530 terminaux PDV et 6 enseignes.',
    },
    detail: {
      en: 'Spring Boot backend with JWT/RBAC and a modular auth model shared across 6 sub-companies. Encrypted REST APIs, Codemagic CI/CD, and 150+ automated tests holding 80%+ coverage. Firebase auth, push notifications, and realtime transaction streams.',
      fr: 'Backend Spring Boot avec JWT/RBAC et modèle d’auth modulaire partagé entre 6 enseignes. APIs REST chiffrées, CI/CD Codemagic, 150+ tests automatisés à 80%+ de couverture. Auth Firebase, notifications push, flux transactionnels temps réel.',
    },
    tags: ['Spring Boot', 'Angular', 'Flutter', 'JWT/RBAC', 'Codemagic', 'Firebase'],
    metrics: [
      { n: '4K', em: '+', l: { en: 'Active users', fr: 'Utilisateurs' } },
      { n: '530', em: '', l: { en: 'POS terminals', fr: 'Terminaux PDV' } },
      { n: '80', em: '%', l: { en: 'Test coverage', fr: 'Couverture tests' } },
    ],
  },
  {
    id: 'aziza-crm',
    year: '2024—2025',
    title: 'Aziza CRM',
    stack: 'NestJS 11 · React 18 · PostgreSQL · Redis/Bull · Oracle',
    impact: { en: 'In prod · 500+ stores · crm.aziza.tn', fr: 'En prod · 500+ magasins · crm.aziza.tn' },
    summary: {
      en: 'Loyalty & mini-CRM platform for the Aziza retail chain (500+ stores). Syncs customers from the Oracle ERP, ingests daily POS sales via CSV, automates loyalty workflows (tier upgrades, birthdays, reactivation), and serves a real-time dashboard in production at crm.aziza.tn.',
      fr: 'Plateforme de fidélité & mini-CRM pour l’enseigne Aziza (500+ magasins). Synchronise les clients depuis l’ERP Oracle, ingère les ventes POS quotidiennes via CSV, automatise les workflows fidélité (paliers, anniversaires, réactivation) et expose un dashboard temps réel en production sur crm.aziza.tn.',
    },
    detail: {
      en: 'NestJS 11 backend on PostgreSQL 15 with read-only Oracle ERP sync (oracledb pool, batched AsyncGenerator) at 04:00, CSV sales ingestion every 15 min with idempotent upsert on (ticket_id, sale_date), and 5 Bull processors (tier recalculation, birthdays, reactivation, product sync, segment evaluation). Declarative segment engine (JSONB rules → SQL), full supervision suite (audit, jobs, ingestion, system, RBAC) via JobLog, JWT + refresh httpOnly + Google OAuth + OTP. React 18 UI with TanStack Query, Zustand, Tailwind, custom design system and FR-TN i18n.',
      fr: 'Backend NestJS 11 sur PostgreSQL 15 avec sync ERP Oracle en lecture seule (pool oracledb, AsyncGenerator batché) à 04:00, ingestion CSV des ventes toutes les 15 min avec upsert idempotent sur (ticket_id, sale_date), et 5 processeurs Bull (paliers, anniversaires, réactivation, sync produits, évaluation de segments). Moteur de segments déclaratif (règles JSONB → SQL), suite de supervision complète (audit, jobs, ingestion, system, RBAC) via JobLog, JWT + refresh httpOnly + Google OAuth + OTP. UI React 18 avec TanStack Query, Zustand, Tailwind, design system custom et i18n FR-TN.',
    },
    tags: ['NestJS', 'React', 'PostgreSQL', 'Oracle', 'Redis/Bull', 'TanStack Query'],
    metrics: [
      { n: '500', em: '+', l: { en: 'Stores in prod', fr: 'Magasins en prod' } },
      { n: '5', em: '', l: { en: 'Bull processors', fr: 'Processeurs Bull' } },
      { n: '15', em: 'min', l: { en: 'Sales ingestion', fr: 'Ingestion ventes' } },
    ],
    logo: '/screenshots/aziza_fidelite.png',
    screenshots: [
      { src: '/screenshots/crm_dashboard.png', alt: 'Aziza CRM dashboard' },
      { src: '/screenshots/crm_stats.png', alt: 'Aziza CRM stats' },
      { src: '/screenshots/crm_products.png', alt: 'Aziza CRM products' },
      { src: '/screenshots/crm_stores.png', alt: 'Aziza CRM stores' },
    ],
  },
  {
    id: 'aziza-smartbon',
    year: '2024—2025',
    title: 'Aziza Smartbon',
    stack: 'Node.js · Express · MongoDB · React · TypeScript · Redis',
    impact: { en: '129 REST endpoints · 5 roles · 4 voucher programs', fr: '129 endpoints REST · 5 rôles · 4 programmes' },
    summary: {
      en: 'Secure web platform for digital voucher management, built for Aziza — a Tunisian food-security organization. Digitizes 4 food-assistance programs (CAA, BAA, BADN, RL) from request to approval, with automated PDF / XML / barcode generation and full audit traceability for regulatory compliance.',
      fr: 'Plateforme web sécurisée de gestion de bons d’achat numériques pour Aziza — organisation tunisienne de sécurité alimentaire. Digitalise 4 programmes d’aide alimentaire (CAA, BAA, BADN, RL) de la demande à l’approbation, avec génération automatique de PDF, XML et codes-barres et traçabilité d’audit complète pour la conformité réglementaire.',
    },
    detail: {
      en: 'MERN + TypeScript platform (~73K LOC) replacing a paper-based distribution process. Multi-level approval workflow with status-history, rejection/resubmission cycles (max 3) and automated generation of PDFs, XML and scannable barcodes (PDFKit, Puppeteer, bwip-js). Hardened security: JWT in HttpOnly cookies, CSRF, Helmet, mongo-sanitize, Redis-backed rate limiting (5 login attempts / 15 min), Sentry. Optimized with MongoDB aggregation pipelines (no .populate()), Redis cache-through, indexed text search, and async bulk Excel imports for 1000+ accounts. Audit middleware on 6 categories with cron-scheduled daily backups.',
      fr: 'Plateforme MERN + TypeScript (~73K LOC) remplaçant un processus papier. Workflow d’approbation multi-niveaux avec historique de statuts, cycles de rejet/resoumission (max 3) et génération automatique de PDF, XML et codes-barres scannables (PDFKit, Puppeteer, bwip-js). Sécurité durcie : JWT en cookies HttpOnly, CSRF, Helmet, mongo-sanitize, rate-limiting Redis (5 tentatives / 15 min), Sentry. Optimisée avec agrégations MongoDB (sans .populate()), cache Redis cache-through, index texte, et imports Excel asynchrones de 1000+ comptes. Middleware d’audit sur 6 catégories avec sauvegardes quotidiennes via cron.',
    },
    tags: ['Node.js', 'Express', 'MongoDB', 'React', 'TypeScript', 'Redis', 'PDFKit', 'Puppeteer'],
    metrics: [
      { n: '129', em: '', l: { en: 'REST endpoints', fr: 'Endpoints REST' } },
      { n: '73K', em: '', l: { en: 'Lines of code', fr: 'Lignes de code' } },
      { n: '4', em: '', l: { en: 'Voucher programs', fr: 'Programmes' } },
    ],
    logo: '/screenshots/aziza_smartbon.png',
    screenshots: [
      { src: '/screenshots/smartbon_admin.png', alt: 'Aziza Smartbon admin view' },
      { src: '/screenshots/smartbon_demande.png', alt: 'Aziza Smartbon voucher request' },
    ],
  },
  {
    id: 'aziza-smartflow',
    year: '2024—2025',
    title: 'Aziza Smartflow',
    stack: 'NestJS 10 · FastAPI · PostgreSQL 16 · BullMQ · React',
    impact: { en: 'Modular automation hub · extensible by design', fr: 'Hub d’automatisation modulaire · extensible' },
    summary: {
      en: 'Internal automation platform built to turn long, repetitive back-office processes into automated flows. Designed as a modular hub: each process becomes a pluggable module, and users can submit automation requests for new flows.',
      fr: 'Plateforme interne d’automatisation conçue pour transformer les processus back-office longs et répétitifs en flux automatisés. Pensée comme un hub modulaire : chaque processus devient un module branchable, et les utilisateurs peuvent soumettre des demandes d’automatisation pour de nouveaux flux.',
    },
    detail: {
      en: 'v2 splits a NestJS 10 API (Prisma, PostgreSQL 16, auth, RBAC, audit) from a FastAPI runner wrapping the Python automations (Selenium, ReportLab, openpyxl, arabic-reshaper), called over HTTP via X-Internal-Secret and orchestrated by persistent BullMQ queues on Redis. Real-time WebSocket progress with socket-bound one-time tickets and Bull Board observability. Shipped modules: withholding-tax PDF certificates (Arabic RTL + QR codes) from Excel, bulk download of STEG and SONEDE utility invoices, multi-store document checks, automation-request workflow. End-to-end security: JWT in httpOnly cookies, AES-256-GCM credential encryption, three-tier RBAC, AuditLog on every state-changing action, Helmet/CSP, throttling, magic-byte upload checks.',
      fr: 'v2 sépare une API NestJS 10 (Prisma, PostgreSQL 16, auth, RBAC, audit) d’un runner FastAPI qui encapsule les automations Python (Selenium, ReportLab, openpyxl, arabic-reshaper), appelé en HTTP via X-Internal-Secret et orchestré par des files BullMQ persistantes sur Redis. Progression temps réel par WebSocket avec tickets one-time bornés au socket et observabilité Bull Board. Modules livrés : certificats PDF de Retenue à la Source (arabe RTL + QR codes) depuis Excel, téléchargement en masse des factures STEG et SONEDE, contrôle documentaire multi-magasins, workflow de demandes d’automatisation. Sécurité de bout en bout : JWT en cookie httpOnly, chiffrement AES-256-GCM, RBAC à trois niveaux, AuditLog sur chaque action modifiante, Helmet/CSP, throttling, vérification magic-byte des uploads.',
    },
    tags: ['NestJS', 'FastAPI', 'PostgreSQL', 'BullMQ', 'Redis', 'React', 'Python', 'Selenium'],
    metrics: [
      { n: '4', em: '', l: { en: 'Shipped modules', fr: 'Modules livrés' } },
      { n: 'AES', em: '-256', l: { en: 'Credential encryption', fr: 'Chiffrement secrets' } },
      { n: '3', em: '', l: { en: 'RBAC tiers', fr: 'Niveaux RBAC' } },
    ],
    logo: '/screenshots/aziza_smartflow.png',
    screenshots: [
      { src: '/screenshots/smartflow_admin_dashboard.png', alt: 'Aziza Smartflow admin dashboard' },
      { src: '/screenshots/smartflow_role.png', alt: 'Aziza Smartflow role management' },
      { src: '/screenshots/smartflow_Steg.png', alt: 'Aziza Smartflow STEG invoice automation' },
      { src: '/screenshots/smartflow_transfert.png', alt: 'Aziza Smartflow transfer flow' },
    ],
  },
  {
    id: 'aziza-digital-workplace',
    year: '2025 — WIP',
    title: 'Aziza Digital Workplace',
    stack: 'NestJS 10 · React 18 · Prisma 7 · PostgreSQL 16 · Redis · MinIO',
    impact: { en: 'In development · ~1 500 employees · 530 stores', fr: 'En développement · ~1 500 collaborateurs · 530 magasins' },
    summary: {
      en: 'Bilingual FR/AR (native RTL) HR PWA digitizing the relationship between central HR and ~1,500 employees across the 530 Aziza stores: requests, documents, announcements, internal mobility. Mobile-first for staff without corporate email, dense back-office for HR, hosted on-premise in Tunisia.',
      fr: 'PWA RH bilingue FR/AR (RTL natif) qui digitalise toute la relation entre l’équipe RH centrale et les ~1 500 collaborateurs des 530 magasins Aziza : demandes, documents, annonces, mobilité interne. Mobile-first pour les employés sans email pro, back-office dense pour la RH, hébergé on-premise en Tunisie.',
    },
    detail: {
      en: 'On-premise HR platform for Tunisia’s leading retail group: ~1,500 employees across 530 stores, 9 regions and 89 zones. Mobile-first PWA lets staff submit HR requests (certificates, leave, transfers, internal mobility), track status in real time and receive targeted announcements; desktop back-office gives HR a unified inbox with SLA monitoring, DOCX → PDF document generation, no-code configurable workflows, analytics dashboard and an internal-mobility kanban. Matricule + OTP SMS auth (no corporate email required), full audit trail on sensitive actions, pgcrypto-encrypted data at rest (CIN, RIB, salaries) for data-sovereignty compliance. pnpm + Turborepo monorepo (NestJS 10 ESM API, React 18 + Vite web), Prisma 7, BullMQ, MinIO, Pino, Docxtemplater + headless LibreOffice.',
      fr: 'Plateforme RH on-premise pour le premier réseau de grande distribution tunisien : ~1 500 collaborateurs sur 530 magasins, 9 régions et 89 zones. PWA mobile-first permettant aux employés de soumettre leurs demandes RH (attestations, congés, mutations, mobilité interne), suivre leur statut en temps réel et recevoir des annonces ciblées ; back-office desktop avec inbox unifiée, SLA, génération DOCX → PDF, workflows configurables sans code, dashboard analytique et kanban de mobilité interne. Auth par matricule + OTP SMS (sans email pro), audit trail complet sur actions sensibles, chiffrement au repos pgcrypto (CIN, RIB, salaires) pour la conformité souveraineté. Monorepo pnpm + Turborepo (API NestJS 10 ESM, web React 18 + Vite), Prisma 7, BullMQ, MinIO, Pino, Docxtemplater + LibreOffice headless.',
    },
    tags: ['NestJS', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Redis', 'MinIO', 'BullMQ', 'PWA', 'i18n FR/AR'],
    metrics: [
      { n: '1.5K', em: '', l: { en: 'Employees', fr: 'Collaborateurs' } },
      { n: '530', em: '', l: { en: 'Stores', fr: 'Magasins' } },
      { n: '15', em: '+', l: { en: 'HR request types', fr: 'Types de demandes RH' } },
    ],
    logo: '/screenshots/aziza_digital_workplace.png',
  },
  {
    id: 'nourrico',
    year: '2022—2025',
    title: 'NourriCo (FoodTech)',
    stack: 'NestJS · MongoDB · Flutter · Angular',
    impact: { en: 'Sole engineer · zero-to-prod', fr: 'Seul ingénieur · de zéro à la prod' },
    summary: {
      en: 'End-to-end FoodTech stack as the sole engineer — NestJS backend, two Flutter apps (clients and partners), and an Angular admin with embedded BI. Contributed to the startup’s official labelling.',
      fr: 'Stack FoodTech complète en tant que seul ingénieur — backend NestJS, deux apps Flutter (clients et partenaires), et un admin Angular avec BI intégrée. Contribution à la labellisation officielle de la startup.',
    },
    detail: {
      en: 'Defined the technical vision: stacks, Clean Architecture, MVVM/BLoC, data model, API contracts. Secured REST APIs (JWT/RBAC), real-time order tracking, push notifications. +30% perf gain via MongoDB indexing, lazy loading, caching. 200+ tests, GitLab CI.',
      fr: 'Vision technique définie en solo : stacks, Clean Architecture, MVVM/BLoC, modèle de données, contrats d’API. APIs REST sécurisées (JWT/RBAC), suivi temps réel des commandes, notifications push. +30% de perf via indexation MongoDB, lazy loading, caching. 200+ tests, GitLab CI.',
    },
    tags: ['NestJS', 'MongoDB', 'Flutter', 'Angular', 'JWT/RBAC', 'GitLab CI'],
    metrics: [
      { n: '2', em: '', l: { en: 'Mobile apps', fr: 'Apps mobiles' } },
      { n: '30', em: '%', l: { en: 'Perf gain', fr: 'Gain de perf' } },
      { n: '200', em: '+', l: { en: 'Automated tests', fr: 'Tests automatisés' } },
    ],
    logo: '/screenshots/nourrico_logo.png',
  },
  {
    id: 'quale-carrefour',
    year: '2023',
    title: 'Quale @ Carrefour',
    stack: 'Java · Angular · PostgreSQL',
    impact: { en: 'All Carrefour FR warehouses · −40% time', fr: 'Tous les entrepôts Carrefour FR · −40% temps' },
    summary: {
      en: 'Final-year internship at Groupe Carrefour — built Quale, an automated supplier-penalty system rolled out across every Carrefour France warehouse.',
      fr: 'Stage de fin d’études chez Groupe Carrefour — développement de Quale, un système automatisé de pénalisation fournisseurs déployé dans tous les entrepôts Carrefour France.',
    },
    detail: {
      en: 'Java backend on PostgreSQL, Angular frontend with complex business rules and supply-chain validation workflows. 75% test coverage (Jest), GitLab + Jenkins CI/CD, Confluence documentation, full Agile/Scrum participation.',
      fr: 'Backend Java sur PostgreSQL, frontend Angular avec règles métier complexes et workflows de validation supply chain. 75% de couverture (Jest), CI/CD GitLab + Jenkins, documentation Confluence, participation complète aux cérémonies Agile/Scrum.',
    },
    tags: ['Java', 'Angular', 'PostgreSQL', 'GitLab CI', 'Jenkins'],
    metrics: [
      { n: '40', em: '%', l: { en: 'Time cut', fr: 'Temps réduit' } },
      { n: '75', em: '%', l: { en: 'Test coverage', fr: 'Couverture tests' } },
      { n: 'FR', em: '', l: { en: 'Nationwide rollout', fr: 'Déploiement national' } },
    ],
    logo: '/screenshots/carrefour_quale.png',
    screenshots: [
      { src: '/screenshots/quale_1.png', alt: 'Quale screen 1' },
      { src: '/screenshots/quale_2.png', alt: 'Quale screen 2' },
      { src: '/screenshots/quale_3.png', alt: 'Quale screen 3' },
      { src: '/screenshots/quale_4.png', alt: 'Quale screen 4' },
      { src: '/screenshots/quale_5.png', alt: 'Quale screen 5' },
    ],
  },
];
