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
  link?: string;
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
    year: '2024—2026',
    title: 'Aziza Smartbon',
    stack: 'NestJS 11 · Fastify · PostgreSQL 16 · Prisma · BullMQ · React',
    impact: { en: 'B2B voucher sales · v2 live · 80K codes migrated', fr: 'Vente B2B de bons · v2 en prod · 80K codes migrés' },
    summary: {
      en: 'A B2B voucher-sales channel: public bodies and private companies buy Aziza vouchers in bulk to hand out to their own employees or beneficiaries. Replaces a chain of hand-offs — the CFO generating vouchers on a single-station desktop app, accounting issuing the invoices in a second pass, the sales team printing them on stamped Aziza paper — with one approval-driven flow, POS-integrated so every redemption is traced across all 530 stores. Rewritten as v2 (NestJS + PostgreSQL) and live since October 2026, with a dedicated accounting view.',
      fr: 'Canal de vente B2B de bons d’achat : organismes publics et entreprises privées achètent en gros des bons Aziza à remettre à leurs propres collaborateurs ou bénéficiaires. Remplace une chaîne de mains — DAF générant les bons sur une appli monoposte, comptabilité émettant les factures en second temps, équipe commerciale imprimant sur papier Aziza tamponné — par un seul workflow piloté par validation, intégré au POS pour tracer chaque utilisation sur les 530 magasins. Réécrit en v2 (NestJS + PostgreSQL), en production depuis octobre 2026, avec une vue comptable dédiée.',
    },
    detail: {
      en: 'Sales reps log demands against a client account; any of several admins approves (no single-station bottleneck), with an age-bucketed approval queue. On approval, BullMQ workers generate unique GS1 codes, then the print-ready PDF, Excel, invoice, debit note and the XML pushed to the Cylande POS over SFTP — atomic, no-clobber drops. v2 is a full rewrite from Express + MongoDB to NestJS 11 on Fastify, Prisma and PostgreSQL 16: 26 modules, 150+ endpoints, 28 tables, 6 queues, and an idempotent ETL that migrated 906 users, 886 accounts, 770 vouchers and 79,946 codes from v1. Accounting gets its own role and page: balance per period, used / remaining / expired per order and per client, voucher-type filters and Excel export. Fine-grained RBAC (41 permission slugs, editable roles), invitation-only onboarding, single-use refresh tokens with reuse detection, login lockout, formula-safe exports, sandboxed Chromium PDF rendering, read-only containers and nightly pg_dump backups.',
      fr: 'Les commerciaux saisissent les demandes sur un compte client ; l’un des admins valide (plus de goulot monoposte), avec une file d’approbation classée par ancienneté. À la validation, des workers BullMQ génèrent des codes GS1 uniques, puis le PDF prêt à imprimer, l’Excel, la facture, la note de débit et le XML envoyé au POS Cylande en SFTP — dépôt atomique, sans écrasement. La v2 est une réécriture complète d’Express + MongoDB vers NestJS 11 sur Fastify, Prisma et PostgreSQL 16 : 26 modules, 150+ endpoints, 28 tables, 6 files de jobs, et un ETL idempotent qui a migré 906 utilisateurs, 886 comptes, 770 bons et 79 946 codes depuis la v1. La comptabilité a son rôle et sa page : solde par période, utilisé / restant / expiré par commande et par client, filtre par type de bon et export Excel. RBAC fin (41 permissions, rôles éditables), onboarding sur invitation uniquement, refresh tokens à usage unique avec détection de réutilisation, verrouillage des connexions, exports protégés contre les formules, rendu PDF Chromium isolé, conteneurs en lecture seule et sauvegardes pg_dump quotidiennes.',
    },
    tags: ['NestJS', 'Fastify', 'PostgreSQL', 'Prisma', 'BullMQ', 'React', 'TypeScript', 'Redis', 'Puppeteer'],
    metrics: [
      { n: '80', em: 'K', l: { en: 'Codes migrated from v1', fr: 'Codes migrés depuis la v1' } },
      { n: '150', em: '+', l: { en: 'REST endpoints', fr: 'Endpoints REST' } },
      { n: '41', em: '', l: { en: 'RBAC permissions', fr: 'Permissions RBAC' } },
    ],
    logo: '/screenshots/aziza_smartbon.webp',
    screenshots: [
      { src: '/screenshots/smartbon_dashboard.webp', alt: 'Smartbon dashboard with pending voucher approvals and KPI cards' },
      { src: '/screenshots/smartbon_comptabilite.webp', alt: 'Accounting view showing voucher balance by order with period and type filters' },
      { src: '/screenshots/smartbon_demandes.webp', alt: 'Voucher request list with status, type and print tracking' },
      { src: '/screenshots/smartbon_bon_detail.webp', alt: 'Approved voucher detail with generated documents and GS1 codes' },
      { src: '/screenshots/smartbon_roles.webp', alt: 'Role editor showing per-resource read/write permissions' },
    ],
  },
  {
    id: 'aziza-smartflow',
    year: '2025—2026',
    title: 'Aziza Smartflow',
    stack: 'NestJS 11 · FastAPI · PostgreSQL 16 · BullMQ · React',
    impact: { en: '7 automations in production · invite-only · per-module RBAC', fr: '7 automatisations en prod · sur invitation · RBAC par module' },
    summary: {
      en: 'An internal automation hub that gives back-office teams their time back. Long, repetitive admin tasks — withholding-tax certificates, STEG and SONEDE utility invoice exports, file drops to store tills, payment-terminal reconciliation — become one-click flows anyone can launch and follow live from a dashboard. Users can even submit a request for the next automation, so the platform grows with the business instead of bottlenecking on IT.',
      fr: 'Hub d’automatisation interne qui rend du temps aux équipes back-office. Les tâches admin longues et répétitives — certificats de retenue à la source, exports des factures STEG et SONEDE, dépôt de fichiers sur les caisses des magasins, rapprochement TPE — deviennent des flux en un clic, lancés et suivis en direct depuis un dashboard. Les utilisateurs peuvent même demander la prochaine automatisation, pour que la plateforme grandisse avec le métier au lieu de goulotter sur l’IT.',
    },
    detail: {
      en: 'A NestJS 11 API (Prisma, PostgreSQL 16, auth, RBAC, audit) drives a FastAPI runner wrapping the Python automations (Selenium, ReportLab, openpyxl), with a dedicated BullMQ worker split from the API and progress reported over HTTP — no WebSocket to keep alive. Runs can be cancelled, stuck runs resume on restart, and files are purged hourly. The STEG export handles 5 accounts in parallel, re-fetches blocked invoices up to 3 times and ships an Excel recap of every invoice; the till file drop deposits files one by one, checks sizes, drops integ.tem last, watches the batch absorb them and relaunches only the failed tills. Invite-only access (password or Google), roles with rights per automation, admin screen and module, login lockout, AES-256-GCM encrypted portal credentials and an audit log on every state-changing action. Backed by ~460 backend, ~170 front-end and ~180 Python tests.',
      fr: 'Une API NestJS 11 (Prisma, PostgreSQL 16, auth, RBAC, audit) pilote un runner FastAPI qui encapsule les automatisations Python (Selenium, ReportLab, openpyxl), avec un worker BullMQ séparé de l’API et une progression remontée en HTTP — plus de WebSocket à maintenir. Les exécutions sont annulables, reprises au redémarrage si bloquées, et les fichiers purgés toutes les heures. L’export STEG traite 5 comptes en parallèle, retélécharge jusqu’à 3 fois les factures bloquées et livre un récapitulatif Excel de chaque facture ; le dépôt sur les caisses envoie fichier par fichier, vérifie les tailles, dépose integ.tem en dernier, surveille l’absorption par le batch et ne relance que les caisses en erreur. Accès sur invitation (mot de passe ou Google), rôles avec droits par automatisation, écran d’admin et module, blocage des connexions, identifiants portail chiffrés en AES-256-GCM et journal d’audit sur chaque action modifiante. Couvert par ~460 tests back, ~170 front et ~180 Python.',
    },
    tags: ['NestJS', 'FastAPI', 'PostgreSQL', 'BullMQ', 'Redis', 'React', 'Python', 'Selenium'],
    metrics: [
      { n: '7', em: '', l: { en: 'Automations in production', fr: 'Automatisations en prod' } },
      { n: '800', em: '+', l: { en: 'Automated tests', fr: 'Tests automatisés' } },
      { n: '5', em: '×', l: { en: 'STEG accounts in parallel', fr: 'Comptes STEG en parallèle' } },
    ],
    logo: '/screenshots/aziza_smartflow.webp',
    screenshots: [
      { src: '/screenshots/smartflow_dashboard.webp', alt: 'SmartFlow dashboard with run counters, recent runs and the automation catalogue' },
      { src: '/screenshots/smartflow_steg_live.webp', alt: 'STEG invoice export running, with live progress per account' },
      { src: '/screenshots/smartflow_file_transfer.webp', alt: 'File transfer to store tills, with results per store and a relaunch option' },
      { src: '/screenshots/smartflow_roles.webp', alt: 'Role editor with permissions per automation and admin screen' },
      { src: '/screenshots/smartflow_request_form.webp', alt: 'Form for requesting a new automation, with the user’s past requests' },
    ],
  },
  {
    id: 'aziza-digital-workplace',
    year: '2026 — WIP',
    title: 'Aziza Digital Workplace',
    stack: 'NestJS 10 · React 18 · Prisma 7 · PostgreSQL 16 · Redis · MinIO · Meilisearch',
    impact: { en: 'Hardening for go-live · 4K+ employees · multi-tenant', fr: 'Durcissement avant mise en prod · 4K+ collaborateurs · multi-tenant' },
    summary: {
      en: 'A bilingual FR/AR HR platform that finally gives every Aziza employee — across 530 stores and 9 regions — a direct channel to HR, even those without a corporate email. Staff submit requests, track them in real time, sign documents and follow their trainings from their phone; HR replaces a chaotic inbox with one unified queue and SLA monitoring. Built multi-tenant so other companies of the group onboard as new entities.',
      fr: 'Plateforme RH bilingue FR/AR qui donne enfin à chaque collaborateur Aziza — sur 530 magasins et 9 régions — un canal direct avec la RH, même sans email pro. Les employés soumettent leurs demandes, les suivent en temps réel, signent leurs documents et suivent leurs formations depuis leur téléphone ; la RH remplace un inbox chaotique par une file unifiée avec suivi des SLA. Conçue multi-tenant pour que les autres sociétés du groupe s’onboardent comme nouvelles entités.',
    },
    detail: {
      en: 'On-premise for data sovereignty, sized and load-tested (k6, pgbouncer, keepalived) for 5,000+ users. Mobile-first PWA for staff with matricule + OTP SMS auth; dense HR back-office with a unified inbox, SLA monitoring, a no-code workflow builder, an internal-mobility kanban, a training module (waiting lists, sign-in sheets, PDF certificates, evaluations) and analytics. Generated documents carry a QR code and PDF fingerprint, checked on a public verification page and revocable by HR. Multi-tenant super-admin, custom roles, org hierarchy, Meilisearch search, a public API with quotas and signed webhooks via a transactional outbox, and connectors to Sage People, SuccessFactors and Google Workspace. pgcrypto encryption at rest for CIN, RIB and salaries; full audit trail. 18 ADRs, ~2,900 automated tests.',
      fr: 'Hébergement on-premise pour la souveraineté des données, dimensionné et testé en charge (k6, pgbouncer, keepalived) pour 5 000+ utilisateurs. PWA mobile-first pour les collaborateurs avec auth matricule + OTP SMS ; back-office RH dense avec inbox unifiée, suivi SLA, builder de workflows no-code, kanban de mobilité interne, module formation (listes d’attente, feuilles d’émargement, attestations PDF, évaluations) et analytique. Les documents générés portent un QR code et une empreinte PDF, vérifiables sur une page publique et révocables par la RH. Super-admin multi-tenant, rôles personnalisés, hiérarchie organisationnelle, recherche Meilisearch, API publique avec quotas et webhooks signés via outbox transactionnel, connecteurs Sage People, SuccessFactors et Google Workspace. Chiffrement au repos pgcrypto pour CIN, RIB et salaires ; audit trail complet. 18 ADR, ~2 900 tests automatisés.',
    },
    tags: ['NestJS', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Redis', 'MinIO', 'BullMQ', 'Meilisearch', 'Multi-tenant', 'PWA', 'i18n FR/AR'],
    metrics: [
      { n: '4K', em: '+', l: { en: 'Employees', fr: 'Collaborateurs' } },
      { n: '2.9K', em: '', l: { en: 'Automated tests', fr: 'Tests automatisés' } },
      { n: '15', em: '+', l: { en: 'HR request types', fr: 'Types de demandes RH' } },
    ],
    logo: '/screenshots/aziza_digital_workplace.webp',
    screenshots: [
      { src: '/screenshots/workplace_inbox.webp', alt: 'Aziza Workplace HR inbox sorted by SLA deadline' },
      { src: '/screenshots/workplace_workflow.webp', alt: 'Aziza Workplace approval workflow builder with bilingual steps' },
      { src: '/screenshots/workplace_training.webp', alt: 'Aziza Workplace training session with attendance sheet' },
      { src: '/screenshots/workplace_reports.webp', alt: 'Aziza Workplace HR analytics dashboard' },
      { src: '/screenshots/workplace_tenant.webp', alt: 'Aziza Workplace super-admin module toggles per entity' },
    ],
  },
  {
    id: 'aziza-store-locator',
    year: '2026 — WIP',
    title: 'Aziza Store Locator',
    stack: 'Next.js 16 · NestJS 12 · Payload CMS 3 · PostGIS · Redis · MapLibre',
    impact: { en: 'Launch phase · 534 stores · FR/AR', fr: 'Phase de lancement · 534 magasins · FR/AR' },
    summary: {
      en: 'An in-house store locator for Aziza’s 534 stores, replacing a paid third-party service. Head office edits stores, opening hours and promotions in one CMS; a public FR/AR (right-to-left) site, the mobile app, aziza.tn and partners all read the same API. Open-source maps (MapLibre) instead of Google Maps keep costs flat no matter how much traffic it gets.',
      fr: 'Store locator interne pour les 534 magasins Aziza, en remplacement d’un service tiers payant. Le siège gère magasins, horaires et promotions dans un seul CMS ; un site public FR/AR (droite-à-gauche), l’app mobile, aziza.tn et les partenaires lisent tous la même API. Des cartes open source (MapLibre) plutôt que Google Maps gardent un coût fixe quel que soit le trafic.',
    },
    detail: {
      en: 'pnpm + Turborepo monorepo: Next.js 16 / React 19 site, Payload CMS 3, NestJS 12 on Fastify public API, BullMQ worker. PostgreSQL 18 + PostGIS: nearest store via KNN index, accent-insensitive full-text search (unaccent, pg_trgm). Publishing writes a read model and an outbox row in one transaction; the worker invalidates a Redis response cache and fans out webhooks and a delta feed. ETags, per-key API rate limits, OpenAPI with a generated typed client, embeddable widgets for aziza.tn. OpenTelemetry, Sentry, Prometheus/Grafana/Loki/Tempo. CI enforces performance budgets (JS ≤150 KB, LCP ≤2.5 s on 4G), Lighthouse accessibility/SEO ≥95, Playwright + axe, 80% coverage on core packages.',
      fr: 'Monorepo pnpm + Turborepo : site Next.js 16 / React 19, Payload CMS 3, API publique NestJS 12 sur Fastify, worker BullMQ. PostgreSQL 18 + PostGIS : magasin le plus proche via index KNN, recherche plein texte insensible aux accents (unaccent, pg_trgm). La publication écrit un read model et une ligne d’outbox dans la même transaction ; le worker invalide un cache Redis et diffuse webhooks et flux delta. ETags, quotas par clé API, OpenAPI avec client typé généré, widgets intégrables pour aziza.tn. OpenTelemetry, Sentry, Prometheus/Grafana/Loki/Tempo. La CI impose des budgets de performance (JS ≤150 Ko, LCP ≤2,5 s en 4G), Lighthouse accessibilité/SEO ≥95, Playwright + axe, 80 % de couverture sur les packages cœur.',
    },
    tags: ['Next.js', 'NestJS', 'Payload CMS', 'PostGIS', 'Redis', 'BullMQ', 'MapLibre', 'OpenTelemetry', 'i18n FR/AR'],
    metrics: [
      { n: '534', em: '', l: { en: 'Stores', fr: 'Magasins' } },
      { n: '1.4K', em: '+', l: { en: 'Automated tests', fr: 'Tests automatisés' } },
      { n: '2.5', em: 's', l: { en: 'LCP budget on 4G', fr: 'Budget LCP en 4G' } },
    ],
    screenshots: [
      { src: '/screenshots/locator_nearest.webp', alt: 'Nearest Aziza stores sorted by distance beside a clustered map of Tunisia' },
      { src: '/screenshots/locator_search.webp', alt: 'Store locator search suggesting governorates, cities and stores' },
      { src: '/screenshots/locator_store.webp', alt: 'Store page with live opening status, weekly hours and directions' },
      { src: '/screenshots/locator_ar.webp', alt: 'Arabic right-to-left version of the store locator' },
      { src: '/screenshots/locator_cms_hours.webp', alt: 'Payload CMS editing a store’s weekly opening hours' },
    ],
  },
  {
    id: 'aziza-carte-pro',
    year: '2026 — WIP',
    title: 'Aziza Carte Pro (B2B)',
    stack: 'NestJS 12 · React 19 · PostgreSQL 16 · BullMQ · PWA',
    impact: { en: 'Pre-launch · B2B field sales · ERP-connected', fr: 'Avant lancement · vente terrain B2B · connecté à l’ERP' },
    summary: {
      en: 'A field app that lets Aziza’s B2B sales reps sign up shop owners on the spot: scan a professional card, fill the membership file, have the shop manager confirm by SMS code, hand over the card. The customer lands in Aziza’s ERP automatically, and sales managers follow their teams, client portfolios and those clients’ purchases from a back-office.',
      fr: 'Application terrain qui permet aux commerciaux B2B d’Aziza d’affilier les commerçants sur place : scan de la carte pro, saisie du dossier, confirmation par code SMS du gérant, remise de la carte. Le client est créé automatiquement dans l’ERP Aziza, et les managers suivent leurs équipes, leurs portefeuilles clients et les achats de ces clients depuis un back-office.',
    },
    detail: {
      en: 'Monorepo of 3 apps (NestJS 12 API, React 19 field PWA in Arabic, React 19 dashboard) and 4 shared packages, with Zod contracts as the single source of network types. The cloud never calls the closed ERP: customers are pushed into it and sales flow back daily from an on-prem agent, so every figure shows its coverage date. Identity is locked once the SMS is sent, with an SMS budget, proof of consent and two switchable SMS providers. Audit log written in the same transaction as each change; the API refuses to boot in production with an owning database role. CI runs reversible-migration checks, gitleaks, dependency audits and security-header checks. 41 ADRs, 25 hand-written migrations, 740+ tests.',
      fr: 'Monorepo de 3 apps (API NestJS 12, PWA terrain React 19 en arabe, dashboard React 19) et 4 packages partagés, avec des contrats Zod comme source unique des types réseau. Le cloud n’appelle jamais l’ERP fermé : les clients y sont poussés et les ventes remontent chaque jour via un agent on-prem, chaque chiffre affichant sa date de couverture. Identité verrouillée dès l’envoi du SMS, budget SMS, preuve de consentement et deux fournisseurs SMS interchangeables. Journal d’audit écrit dans la même transaction que chaque modification ; l’API refuse de démarrer en production avec un rôle propriétaire de la base. La CI vérifie les migrations réversibles, gitleaks, l’audit des dépendances et les en-têtes de sécurité. 41 ADR, 25 migrations écrites à la main, 740+ tests.',
    },
    tags: ['NestJS', 'React', 'PostgreSQL', 'TypeORM', 'BullMQ', 'Zod', 'PWA', 'Cloudflare Pages', 'i18n AR'],
    metrics: [
      { n: '41', em: '', l: { en: 'ADRs', fr: 'ADR' } },
      { n: '740', em: '+', l: { en: 'Automated tests', fr: 'Tests automatisés' } },
      { n: '3', em: '', l: { en: 'Apps in one monorepo', fr: 'Apps dans un monorepo' } },
    ],
    screenshots: [
      { src: '/screenshots/cartepro_field.webp', alt: 'Arabic field app for sales reps: home, enrollment form and SMS code step' },
      { src: '/screenshots/cartepro_clients.webp', alt: 'Back-office client portfolio with card numbers, reps and status' },
      { src: '/screenshots/cartepro_client_detail.webp', alt: 'Client detail panel with shop identity, manager contact and consent' },
      { src: '/screenshots/cartepro_team.webp', alt: 'Team view to block reps and reassign their portfolios' },
    ],
  },
  {
    id: 'ambre',
    year: '2026',
    title: 'Ambre',
    stack: 'Swift · SwiftUI · WidgetKit',
    impact: { en: 'Open source · macOS menu bar · 214 tests', fr: 'Open source · barre de menus macOS · 214 tests' },
    summary: {
      en: 'A macOS menu bar app that shows the live state of every Claude Code session: which ones wait for an answer, which hit an error, which are working, which are done. One click opens the exact terminal tab of a session, or resumes a closed one. Also hooks into Codex and Gemini CLI. Built for my own daily work, released as open source under MIT.',
      fr: 'App de barre de menus macOS qui montre l’état de chaque session Claude Code en direct : celles qui attendent une réponse, celles en erreur, celles qui travaillent, celles qui ont fini. Un clic ouvre l’onglet exact du terminal de la session, ou relance une session fermée. Se branche aussi sur Codex et Gemini CLI. Construite pour mon travail quotidien, publiée en open source sous licence MIT.',
    },
    detail: {
      en: 'A small Swift hook, registered in Claude Code’s settings with a dated backup (left untouched if the JSON is invalid), writes each session’s state; the SwiftUI app reads it and shows it in the menu bar, with a distinct shape per state so it stays readable without color. "Open" drives Terminal and iTerm2 by AppleScript down to the exact tab, and brings the right window forward in VS Code, Cursor, Windsurf and Zed. Gauges show the 5-hour and weekly usage limits with a projection at the current pace; a history window and a WidgetKit widget break down the cost per week and per project, read incrementally from the local conversation logs. Nothing leaves the Mac: state files are readable by the user only. About 7.4K lines of Swift, 214 tests, signed releases on GitHub.',
      fr: 'Un petit hook Swift, ajouté aux réglages de Claude Code avec une sauvegarde datée (aucune modification si le JSON est invalide), écrit l’état de chaque session ; l’app SwiftUI le lit et l’affiche dans la barre de menus, avec une forme différente par état pour rester lisible sans les couleurs. « Ouvrir » pilote Terminal et iTerm2 par AppleScript jusqu’à l’onglet exact, et ramène la bonne fenêtre dans VS Code, Cursor, Windsurf et Zed. Des jauges montrent les limites d’usage sur 5 heures et sur la semaine, avec une projection au rythme actuel ; une fenêtre d’historique et un widget WidgetKit détaillent le coût par semaine et par projet, lu au fil de l’eau depuis les conversations locales. Rien ne sort du Mac : les fichiers d’état ne sont lisibles que par l’utilisateur. Environ 7 400 lignes de Swift, 214 tests, versions signées publiées sur GitHub.',
    },
    link: 'https://github.com/samitfifha/ambre',
    tags: ['Swift', 'SwiftUI', 'WidgetKit', 'AppleScript', 'macOS', 'Claude Code', 'Open source'],
    metrics: [
      { n: '3', em: '', l: { en: 'AI CLIs supported', fr: 'CLI d’IA supportées' } },
      { n: '6', em: '', l: { en: 'Terminals & editors', fr: 'Terminaux et éditeurs' } },
      { n: '214', em: '', l: { en: 'Automated tests', fr: 'Tests automatisés' } },
    ],
    screenshots: [
      { src: '/screenshots/ambre_states.webp', alt: 'Ambre panel listing Claude Code sessions: waiting, error, working and done, above the usage limit gauges' },
      { src: '/screenshots/ambre_resume.webp', alt: 'Closed sessions with a Resume button next to a running one' },
      { src: '/screenshots/ambre_widget.webp', alt: 'Desktop widget with weekly and 5-hour limits and the top projects' },
      { src: '/screenshots/ambre_limits.webp', alt: '5-hour and weekly usage gauges with a projection at the current pace' },
    ],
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
