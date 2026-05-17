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
      en: 'A payment platform built from the ground up for a retail group of 6 brands — one consistent experience for cashiers, operators and customers across 530 POS terminals serving 4K+ daily users. Replaced a fragmented mix of legacy systems with a single, brand-aware product the business can extend on its own roadmap.',
      fr: 'Plateforme de paiement construite de zéro pour un groupe de distribution de 6 enseignes — une expérience unifiée pour les caissiers, opérateurs et clients sur 530 terminaux PDV au service de 4K+ utilisateurs quotidiens. Remplace un patchwork de systèmes legacy par un produit unique et modulaire que le métier peut faire évoluer à son propre rythme.',
    },
    detail: {
      en: 'Spring Boot backend with a modular auth layer (JWT/RBAC) shared across 6 sub-companies, so a new brand onboards as configuration — not as a fork. Encrypted REST APIs, Codemagic CI/CD for the Flutter app, 150+ automated tests holding 80%+ coverage. Firebase for auth and push, realtime transaction streams to operator dashboards.',
      fr: 'Backend Spring Boot avec couche d’auth modulaire (JWT/RBAC) partagée entre 6 sous-sociétés : onboarder une nouvelle enseigne se fait en configuration, pas en fork. APIs REST chiffrées, CI/CD Codemagic pour l’app Flutter, 150+ tests automatisés à 80%+ de couverture. Firebase pour l’auth et les notifications push, flux transactionnels temps réel vers les dashboards opérateurs.',
    },
    tags: ['Spring Boot', 'Angular', 'Flutter', 'JWT/RBAC', 'Codemagic', 'Firebase'],
    metrics: [
      { n: '4K', em: '+', l: { en: 'Active users', fr: 'Utilisateurs' } },
      { n: '530', em: '', l: { en: 'POS terminals', fr: 'Terminaux PDV' } },
      { n: '80', em: '%', l: { en: 'Test coverage', fr: 'Couverture tests' } },
    ],
    logo: '/screenshots/aziza_pay.png',
    screenshots: [
      { src: '/screenshots/azizaPay_screenshots.png', alt: 'Aziza Pay app screens' },
    ],
  },
  {
    id: 'aziza-crm',
    year: '2024—2025',
    title: 'Aziza CRM',
    stack: 'NestJS 11 · React 18 · PostgreSQL · Redis/Bull · Oracle',
    impact: { en: 'In prod · 500+ stores · crm.aziza.tn', fr: 'En prod · 500+ magasins · crm.aziza.tn' },
    summary: {
      en: 'The loyalty backbone for the Aziza retail chain (500+ stores, live in production at crm.aziza.tn). Turns 500 independent points of sale into one coordinated loyalty program: tier upgrades, birthdays and win-back campaigns run on their own, daily POS sales reconcile automatically, and marketing finally sees the whole customer base in real time — instead of stitching it together from spreadsheets.',
      fr: 'Colonne vertébrale fidélité de l’enseigne Aziza (500+ magasins, en production sur crm.aziza.tn). Transforme 500 points de vente indépendants en un programme de fidélité coordonné : paliers, anniversaires et campagnes de réactivation tournent seuls, les ventes POS quotidiennes se réconcilient automatiquement, et le marketing voit enfin toute la base client en temps réel — au lieu de la reconstituer à partir de feuilles Excel.',
    },
    detail: {
      en: 'NestJS 11 on PostgreSQL 15. Read-only Oracle ERP sync at 04:00 via an oracledb connection pool and a batched AsyncGenerator; CSV sales ingestion every 15 minutes with idempotent upsert on (ticket_id, sale_date). Five Bull processors handle tier recalculation, birthdays, reactivation, product sync and segment evaluation. Declarative segment engine compiles JSONB rules into SQL; full supervision suite (audit, jobs, ingestion, system, RBAC) on a JobLog spine. JWT + httpOnly refresh + Google OAuth + OTP. React 18 + TanStack Query + Zustand + Tailwind on a custom design system, with FR-TN i18n.',
      fr: 'NestJS 11 sur PostgreSQL 15. Sync ERP Oracle en lecture seule à 04:00 via pool oracledb et AsyncGenerator batché ; ingestion CSV des ventes toutes les 15 minutes avec upsert idempotent sur (ticket_id, sale_date). Cinq processeurs Bull pour les paliers, anniversaires, réactivation, sync produits et évaluation de segments. Moteur de segments déclaratif compilant les règles JSONB en SQL ; suite de supervision complète (audit, jobs, ingestion, system, RBAC) sur une colonne JobLog. JWT + refresh httpOnly + Google OAuth + OTP. React 18 + TanStack Query + Zustand + Tailwind sur design system custom, i18n FR-TN.',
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
      en: 'A digital voucher platform for a Tunisian food-security program — replaces a paper trail that used to cost beneficiaries days of waiting. Four assistance programs (CAA, BAA, BADN, RL) now run end-to-end online: faster, fairer access for vulnerable families, and complete audit traceability for regulators and auditors.',
      fr: 'Plateforme numérique de bons d’achat pour un programme tunisien de sécurité alimentaire — remplace un circuit papier qui coûtait des jours d’attente aux bénéficiaires. Quatre programmes d’aide (CAA, BAA, BADN, RL) tournent désormais en ligne de bout en bout : accès plus rapide et plus équitable pour les familles vulnérables, et traçabilité d’audit complète pour le régulateur.',
    },
    detail: {
      en: 'MERN + TypeScript (~73K LOC, 129 REST endpoints). Multi-level approval workflow with full status history and rejection/resubmission cycles (max 3); automated generation of PDFs, XML and scannable barcodes via PDFKit, Puppeteer and bwip-js. Hardened security: JWT in httpOnly cookies, CSRF, Helmet, mongo-sanitize, Redis-backed rate limiting (5 logins / 15 min), Sentry. Hot path tuned with MongoDB aggregation pipelines (no .populate()), Redis cache-through, indexed text search and async bulk Excel imports for 1000+ accounts. Audit middleware on 6 categories with cron-scheduled daily backups.',
      fr: 'MERN + TypeScript (~73K LOC, 129 endpoints REST). Workflow d’approbation multi-niveaux avec historique de statuts complet et cycles de rejet/resoumission (max 3) ; génération automatique de PDF, XML et codes-barres scannables via PDFKit, Puppeteer et bwip-js. Sécurité durcie : JWT en cookies httpOnly, CSRF, Helmet, mongo-sanitize, rate-limiting Redis (5 tentatives / 15 min), Sentry. Chemin chaud optimisé avec agrégations MongoDB (sans .populate()), cache Redis cache-through, index full-text et imports Excel asynchrones de 1000+ comptes. Middleware d’audit sur 6 catégories avec sauvegardes quotidiennes par cron.',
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
      en: 'An internal automation hub that gives back-office teams their time back. Long, repetitive admin tasks — fiscal certificates, utility invoice downloads, multi-store document checks — become one-click flows anyone can launch from a dashboard. Users can even submit a request for the next automation, so the platform grows with the business instead of bottlenecking on IT.',
      fr: 'Hub d’automatisation interne qui rend du temps aux équipes back-office. Les tâches admin longues et répétitives — certificats fiscaux, téléchargement de factures STEG/SONEDE, contrôles documentaires multi-magasins — deviennent des flux en un clic, lancés depuis un dashboard. Les utilisateurs peuvent même demander la prochaine automatisation, pour que la plateforme grandisse avec le métier au lieu de goulotter sur l’IT.',
    },
    detail: {
      en: 'v2 cleanly splits a NestJS 10 API (Prisma, PostgreSQL 16, auth, RBAC, audit) from a FastAPI runner wrapping the Python automations (Selenium, ReportLab, openpyxl, arabic-reshaper), called over HTTP via X-Internal-Secret and orchestrated by persistent BullMQ queues on Redis. Real-time progress over WebSocket with socket-bound one-time tickets and Bull Board observability. Shipped modules: withholding-tax PDF certificates (Arabic RTL + QR codes) from Excel, bulk download of STEG and SONEDE utility invoices, multi-store document checks, automation-request workflow. End-to-end security: JWT in httpOnly cookies, AES-256-GCM credential encryption, three-tier RBAC, AuditLog on every state-changing action, Helmet/CSP, throttling, magic-byte upload checks.',
      fr: 'v2 sépare proprement une API NestJS 10 (Prisma, PostgreSQL 16, auth, RBAC, audit) d’un runner FastAPI qui encapsule les automations Python (Selenium, ReportLab, openpyxl, arabic-reshaper), appelé en HTTP via X-Internal-Secret et orchestré par des files BullMQ persistantes sur Redis. Progression temps réel par WebSocket avec tickets one-time bornés au socket et observabilité Bull Board. Modules livrés : certificats PDF de Retenue à la Source (arabe RTL + QR codes) depuis Excel, téléchargement en masse des factures STEG et SONEDE, contrôle documentaire multi-magasins, workflow de demandes d’automatisation. Sécurité de bout en bout : JWT en cookie httpOnly, chiffrement AES-256-GCM, RBAC à trois niveaux, AuditLog sur chaque action modifiante, Helmet/CSP, throttling, vérification magic-byte des uploads.',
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
      en: 'A bilingual FR/AR HR platform that finally gives every Aziza employee — across 530 stores and 9 regions — a direct channel to HR, even those without a corporate email. Staff submit requests, track them in real time and receive targeted announcements from their phone; HR replaces a chaotic inbox with one unified queue and SLA monitoring. Builds equity into the daily employee experience.',
      fr: 'Plateforme RH bilingue FR/AR qui donne enfin à chaque collaborateur Aziza — sur 530 magasins et 9 régions — un canal direct avec la RH, même sans email pro. Les employés soumettent leurs demandes, les suivent en temps réel et reçoivent des annonces ciblées depuis leur téléphone ; la RH remplace un inbox chaotique par une file unifiée avec suivi des SLA. Apporte plus d’équité dans le quotidien des collaborateurs.',
    },
    detail: {
      en: 'On-premise for data sovereignty (~1,500 employees across 530 stores, 9 regions, 89 zones). Mobile-first PWA for staff with matricule + OTP SMS auth — no corporate email required; dense desktop back-office for HR with a unified inbox, SLA monitoring, DOCX → PDF document generation, a no-code workflow builder, an internal-mobility kanban and an analytics dashboard. Full audit trail on sensitive actions; pgcrypto-encrypted data at rest for CIN, RIB and salaries. pnpm + Turborepo monorepo, NestJS 10 ESM API, React 18 + Vite web, Prisma 7, BullMQ, MinIO, Pino, Docxtemplater + headless LibreOffice.',
      fr: 'Hébergement on-premise pour la souveraineté des données (~1 500 collaborateurs sur 530 magasins, 9 régions, 89 zones). PWA mobile-first pour les collaborateurs avec auth matricule + OTP SMS — sans email pro nécessaire ; back-office desktop dense pour la RH avec inbox unifiée, suivi SLA, génération DOCX → PDF, builder de workflows no-code, kanban de mobilité interne et dashboard analytique. Audit trail complet sur les actions sensibles ; chiffrement au repos pgcrypto pour CIN, RIB et salaires. Monorepo pnpm + Turborepo, API NestJS 10 ESM, web React 18 + Vite, Prisma 7, BullMQ, MinIO, Pino, Docxtemplater + LibreOffice headless.',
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
      en: 'Took a FoodTech startup from a blank page to a labelled product in production — alone. Backend, two Flutter apps (consumers and partners), an Angular admin with embedded BI. Contributed to the company’s official innovation labelling, which unlocked funding and credibility for the founders.',
      fr: 'Conduite d’une startup FoodTech de la page blanche au produit labellisé en production — en solo. Backend, deux apps Flutter (consommateurs et partenaires), admin Angular avec BI intégrée. Contribution à la labellisation officielle de la startup, qui a débloqué financement et crédibilité pour les fondateurs.',
    },
    detail: {
      en: 'Defined the technical vision end-to-end: stacks, Clean Architecture, MVVM/BLoC, data model, API contracts. NestJS REST APIs secured with JWT/RBAC, real-time order tracking, push notifications. +30% perf gain via MongoDB indexing, lazy loading and caching. 200+ tests under GitLab CI.',
      fr: 'Vision technique définie de bout en bout : stacks, Clean Architecture, MVVM/BLoC, modèle de données, contrats d’API. APIs REST NestJS sécurisées (JWT/RBAC), suivi temps réel des commandes, notifications push. +30% de gain de perf via indexation MongoDB, lazy loading et caching. 200+ tests sous GitLab CI.',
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
      en: 'Final-year internship at Groupe Carrefour — shipped Quale, an automated supplier-penalty system rolled out across every Carrefour France warehouse. Cuts a paper-heavy process by 40%, freeing supply-chain teams from hours of manual back-and-forth with suppliers.',
      fr: 'Stage de fin d’études chez Groupe Carrefour — livraison de Quale, un système automatisé de pénalisation fournisseurs déployé dans tous les entrepôts Carrefour France. Réduit de 40% un processus papier, libérant les équipes supply chain d’heures de va-et-vient manuel avec les fournisseurs.',
    },
    detail: {
      en: 'Java backend on PostgreSQL with an Angular frontend encoding complex business rules and supply-chain validation workflows. 75% test coverage (Jest), GitLab + Jenkins CI/CD, Confluence documentation, full Agile/Scrum participation.',
      fr: 'Backend Java sur PostgreSQL et frontend Angular encodant des règles métier complexes et des workflows de validation supply chain. 75% de couverture (Jest), CI/CD GitLab + Jenkins, documentation Confluence, participation complète aux cérémonies Agile/Scrum.',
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
