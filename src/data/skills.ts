import type { L } from '../i18n/strings';

export type Skill = { name: string; lvl: number };
export type SkillCat = { cat: L; count: string; title: L; items: Skill[] };

export const skills: SkillCat[] = [
  {
    cat: { en: '01 — Backend', fr: '01 — Backend' },
    count: '7',
    title: { en: 'Server & APIs', fr: 'Serveur & APIs' },
    items: [
      { name: 'Java · Spring Boot', lvl: 5 },
      { name: 'Node.js · NestJS', lvl: 5 },
      { name: 'REST · OpenAPI / Swagger', lvl: 5 },
      { name: 'JWT · OAuth2 · RBAC', lvl: 5 },
      { name: 'Microservices · Clean Arch', lvl: 4 },
      { name: 'PostgreSQL · MongoDB', lvl: 4 },
      { name: 'Python · Express', lvl: 3 },
    ],
  },
  {
    cat: { en: '02 — Frontend & Mobile', fr: '02 — Frontend & Mobile' },
    count: '6',
    title: { en: 'Web & Mobile UI', fr: 'Web & UI Mobile' },
    items: [
      { name: 'React · Vite · Redux · Zustand', lvl: 5 },
      { name: 'TypeScript', lvl: 5 },
      { name: 'Flutter · Dart · BLoC · MVVM', lvl: 5 },
      { name: 'Angular', lvl: 4 },
      { name: 'Tailwind · CSS', lvl: 4 },
      { name: 'A11y · WCAG', lvl: 3 },
    ],
  },
  {
    cat: { en: '03 — Data & DevOps', fr: '03 — Data & DevOps' },
    count: '8',
    title: { en: 'Persistence & Pipelines', fr: 'Persistance & Pipelines' },
    items: [
      { name: 'PostgreSQL · SQL Server', lvl: 5 },
      { name: 'MongoDB · Firebase', lvl: 4 },
      { name: 'Power BI · Metabase · SSIS', lvl: 4 },
      { name: 'Docker', lvl: 4 },
      { name: 'GitLab CI · GitHub Actions', lvl: 5 },
      { name: 'Jenkins · Codemagic', lvl: 4 },
      { name: 'Grafana · Prometheus', lvl: 3 },
      { name: 'SonarQube', lvl: 3 },
    ],
  },
  {
    cat: { en: '04 — Architecture & Quality', fr: '04 — Architecture & Qualité' },
    count: '6',
    title: { en: 'Patterns & Testing', fr: 'Patterns & Tests' },
    items: [
      { name: 'Clean Architecture · DDD', lvl: 4 },
      { name: 'Design Patterns', lvl: 4 },
      { name: 'Jest · Mockito · Cypress', lvl: 5 },
      { name: 'Flutter Test', lvl: 5 },
      { name: 'Puppeteer · Playwright · n8n', lvl: 4 },
      { name: 'Coverage 75–80%+', lvl: 5 },
    ],
  },
];
