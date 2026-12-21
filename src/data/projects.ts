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
    stack: 'Spring Boot · Angular · Flutter · Multi-tenant',
    impact: { en: '4K+ employees · 530 stores · multi-tenant BU', fr: '4K+ collaborateurs · 530 magasins · BU multi-tenant' },
    summary: {
      en: 'An internal-wallet platform that turns employee perks into a real product. Aziza credits each of its ~4K employees a hierarchy-based budget they can spend across the 530 stores of the group; HR and managers pilot it from a dashboard instead of brittle file exchanges with the SIRH and SSIS cron jobs. Built multi-tenant from day one so sister companies and partner businesses onboard as new tenants — the foundation for a self-financing business unit Aziza is now commercializing.',
      fr: 'Plateforme de wallet interne qui transforme les avantages collaborateurs en vrai produit. Aziza crédite chacun de ses ~4K collaborateurs d’un budget selon sa position hiérarchique, dépensable dans les 530 magasins du groupe ; la RH et les managers le pilotent depuis un dashboard au lieu d’échanges de fichiers fragiles avec le SIRH et de cron jobs SSIS. Conçue multi-tenant dès le départ pour que les filiales du groupe et les sociétés partenaires s’onboardent comme nouveaux tenants — la fondation d’un BU autofinancé qu’Aziza commercialise désormais.',
    },
    detail: {
      en: 'Replaces an archaic "collaborator card" system — a barcode declared as a payment method, with all reconciliation handled by SSIS cron jobs and file drops to the SIRH. The new platform is multi-tenant: each company (Aziza and external clients alike) owns its employee base, defines hierarchy-based budget rules and streams its internal-sales flow in real time. Spring Boot backend with JWT/RBAC and a modular auth layer shared across tenants, encrypted REST APIs, Flutter app deployed across the 530 store POS, Codemagic CI/CD, 150+ automated tests holding 80%+ coverage. Firebase for auth and push, realtime transaction streams to operator dashboards.',
      fr: 'Remplace un système "carte collaborateur" archaïque — un code-barres déclaré comme moyen de paiement, toute la réconciliation gérée par des cron jobs SSIS et des dépôts de fichiers vers le SIRH. La nouvelle plateforme est multi-tenant : chaque entreprise (Aziza comme les clients externes) possède sa base de collaborateurs, définit ses règles de budget selon la hiérarchie et streame son flux de ventes internes en temps réel. Backend Spring Boot avec JWT/RBAC et couche d’auth modulaire partagée entre tenants, APIs REST chiffrées, app Flutter déployée sur les 530 POS magasins, CI/CD Codemagic, 150+ tests automatisés à 80%+ de couverture. Firebase pour l’auth et le push, flux transactionnels temps réel vers les dashboards opérateurs.',
    },
    tags: ['Spring Boot', 'Angular', 'Flutter', 'Multi-tenant', 'JWT/RBAC', 'Codemagic', 'Firebase'],
    metrics: [
      { n: '4K', em: '+', l: { en: 'Employees', fr: 'Collaborateurs' } },
      { n: '530', em: '', l: { en: 'Stores reached', fr: 'Magasins couverts' } },
      { n: '80', em: '%', l: { en: 'Test coverage', fr: 'Couverture tests' } },
    ],
    logo: '/screenshots/aziza_pay.webp',
    screenshots: [
      { src: '/screenshots/azizaPay_screenshots.webp', alt: 'Aziza Pay app screens' },
    ],
  },
  {
    id: 'aziza-crm',
    year: '2026',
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
    logo: '/screenshots/aziza_fidelite.webp',
    screenshots: [
      { src: '/screenshots/crm_dashboard.webp', alt: 'Aziza CRM dashboard' },
      { src: '/screenshots/crm_stats.webp', alt: 'Aziza CRM stats' },
      { src: '/screenshots/crm_products.webp', alt: 'Aziza CRM products' },
      { src: '/screenshots/crm_stores.webp', alt: 'Aziza CRM stores' },
    ],
  },
  {
    id: 'aziza-smartbon',
    year: '2024—2025',
    title: 'Aziza Smartbon',
    stack: 'Node.js · Express · MongoDB · React · TypeScript · Redis',
    impact: { en: 'B2B voucher sales · POS-traceable · 4 voucher types', fr: 'Vente B2B de bons · traçable POS · 4 types de bons' },
    summary: {
      en: 'A B2B voucher-sales channel: public bodies and private companies buy Aziza vouchers in bulk to hand out to their own employees or beneficiaries. Replaces a chain of hand-offs — the CFO generating vouchers on a single-station desktop app, accounting issuing the invoices in a second pass, the sales team printing them on stamped Aziza paper — with one approval-driven flow. And because every voucher is now POS-integrated, what used to be impossible to trace is fully accounted for across all 530 stores.',
      fr: 'Canal de vente B2B de bons d’achat : organismes publics et entreprises privées achètent en gros des bons Aziza à remettre à leurs propres collaborateurs ou bénéficiaires. Remplace une chaîne de mains — DAF générant les bons sur une appli monoposte, comptabilité émettant les factures en second temps, équipe commerciale imprimant sur papier Aziza tamponné — par un seul workflow piloté par validation. Et puisque chaque bon est désormais intégré au POS, ce qui était intraçable est aujourd’hui suivi sur les 530 magasins.',
    },
    detail: {
      en: 'Sales reps log incoming demands by uploading the client’s Excel file and attaching it to a customer in the base; the request waits for any of several admins to approve (no more single-station bottleneck when someone is off). On approval, workflows generate randomized vouchers signed with a private key — vouchers cannot be forged outside the platform — and push them into the POS layer so every redemption is captured across the 530 stores. PDFs ready to print, XML, scannable barcodes (PDFKit, Puppeteer, bwip-js), invoices and debit notes are generated and mailed automatically. MERN + TypeScript (~73K LOC, 129 endpoints). Hardened security: JWT in httpOnly cookies, CSRF, Helmet, mongo-sanitize, Redis rate limiting, Sentry. Hot path tuned with MongoDB aggregation pipelines (no .populate()), Redis cache-through, indexed text search; async bulk Excel imports for 1000+ accounts; audit middleware on 6 categories; cron-scheduled daily backups.',
      fr: 'Les commerciaux enregistrent les demandes entrantes en uploadant le fichier Excel du client et en le rattachant à un compte de la base ; la demande attend la validation de l’un des admins (plus de goulot monoposte en cas d’absence). À la validation, des workflows génèrent des bons randomisés signés par clé privée — impossible de les fabriquer hors de la plateforme — et les poussent dans la couche POS pour que chaque utilisation soit captée sur les 530 magasins. PDF prêts à imprimer, XML, codes-barres scannables (PDFKit, Puppeteer, bwip-js), factures et notes de débit générés et envoyés automatiquement par mail. MERN + TypeScript (~73K LOC, 129 endpoints). Sécurité durcie : JWT en cookies httpOnly, CSRF, Helmet, mongo-sanitize, rate-limiting Redis, Sentry. Chemin chaud optimisé avec agrégations MongoDB (sans .populate()), cache Redis cache-through, index full-text ; imports Excel asynchrones de 1000+ comptes ; middleware d’audit sur 6 catégories ; sauvegardes quotidiennes par cron.',
    },
    tags: ['Node.js', 'Express', 'MongoDB', 'React', 'TypeScript', 'Redis', 'PDFKit', 'Puppeteer'],
    metrics: [
      { n: '129', em: '', l: { en: 'REST endpoints', fr: 'Endpoints REST' } },
      { n: '73K', em: '', l: { en: 'Lines of code', fr: 'Lignes de code' } },
      { n: '4', em: '', l: { en: 'Voucher types', fr: 'Types de bons' } },
    ],
    logo: '/screenshots/aziza_smartbon.webp',
    screenshots: [
      { src: '/screenshots/smartbon_admin.webp', alt: 'Aziza Smartbon admin view' },
      { src: '/screenshots/smartbon_demande.webp', alt: 'Aziza Smartbon voucher request' },
    ],
  },
  {
    id: 'aziza-smartflow',
    year: '2025—2026',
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
    logo: '/screenshots/aziza_smartflow.webp',
    screenshots: [
      { src: '/screenshots/smartflow_admin_dashboard.webp', alt: 'Aziza Smartflow admin dashboard' },
      { src: '/screenshots/smartflow_role.webp', alt: 'Aziza Smartflow role management' },
      { src: '/screenshots/smartflow_Steg.webp', alt: 'Aziza Smartflow STEG invoice automation' },
      { src: '/screenshots/smartflow_transfert.webp', alt: 'Aziza Smartflow transfer flow' },
    ],
  },
  {
    id: 'aziza-digital-workplace',
    year: '2026 — WIP',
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
    logo: '/screenshots/aziza_digital_workplace.webp',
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
    logo: '/screenshots/nourrico_logo.webp',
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
    logo: '/screenshots/carrefour_quale.webp',
    screenshots: [
      { src: '/screenshots/quale_1.webp', alt: 'Quale screen 1' },
      { src: '/screenshots/quale_2.webp', alt: 'Quale screen 2' },
      { src: '/screenshots/quale_3.webp', alt: 'Quale screen 3' },
      { src: '/screenshots/quale_4.webp', alt: 'Quale screen 4' },
      { src: '/screenshots/quale_5.webp', alt: 'Quale screen 5' },
    ],
  },
];
