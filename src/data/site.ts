import type { Fact, I18n, Job, Pillar, Project, SkillGroup } from '../types'

/** Liens externes. Laisser `cv` vide pour masquer le bouton CV. */
export const links = {
  linkedin: 'https://www.linkedin.com/in/rasolofomanana-hanjasoa/',
  github: 'https://github.com/RaHanja',
  // Exemple : `${import.meta.env.BASE_URL}cv.pdf` après avoir ajouté public/cv.pdf
  cv: '',
}

export const contact = {
  email: 'rashanja05@gmail.com',
  phone: '+261 34 65 208 44',
}

/** Textes de l'interface */
export const ui = {
  navProjects: { fr: 'Projets', en: 'Projects' },
  navCareer: { fr: 'Parcours', en: 'Career' },
  available: { fr: 'Disponible · sur site, hybride ou remote', en: 'Available · on-site, hybrid or remote' },
  heroTitle: {
    fr: 'Je construis des <em>API Laravel</em> solides, du schéma à la prod.',
    en: 'I build solid <em>Laravel APIs</em>, from schema to production.',
  },
  heroSub: {
    fr: 'Je suis <b>Hanjasoa Rasolofomanana</b>, développeur Laravel senior et fullstack. Depuis 2018, je conçois des applications et des API pour la banque, la santé et le SaaS B2B.',
    en: "I'm <b>Hanjasoa Rasolofomanana</b>, a senior Laravel and fullstack developer. Since 2018, I've been building applications and APIs for banking, healthcare and B2B SaaS.",
  },
  seeProjects: { fr: 'Voir mes projets', en: 'See my projects' },
  cv: { fr: 'CV (PDF)', en: 'Resume (PDF)' },
  projectsTitle: { fr: 'Réalisations choisies', en: 'Selected work' },
  projectsSub: {
    fr: 'Des projets en production, dans des contextes où la donnée et la fiabilité comptent.',
    en: 'Production projects in contexts where data and reliability matter.',
  },
  approachTitle: { fr: 'Ma façon de travailler', en: 'How I work' },
  careerTitle: { fr: 'Parcours', en: 'Career' },
  aboutTitle: { fr: 'À propos', en: 'About' },
  aboutText: {
    fr: "Basé à Antananarivo, je travaille en remote avec des équipes en France depuis plusieurs années. J'aime les bases de données bien pensées, les API lisibles et le code qu'on peut faire évoluer sans peur.",
    en: 'Based in Antananarivo, I have worked remotely with teams in France for several years. I like well-designed databases, readable APIs and code you can evolve without fear.',
  },
  contactTitle: { fr: 'Un projet Laravel ? Parlons-en.', en: "A Laravel project? Let's talk." },
  contactSub: {
    fr: "Mission freelance, CDI ou renfort d'équipe : je réponds rapidement.",
    en: 'Freelance mission, full-time role or team reinforcement: I reply quickly.',
  },
  phone: { fr: 'Téléphone', en: 'Phone' },
  copy: { fr: 'Copier', en: 'Copy' },
  copied: { fr: 'Copié', en: 'Copied' },
  footer: { fr: 'Développeur Laravel Senior', en: 'Senior Laravel Developer' },
} satisfies Record<string, I18n>

export const stats: { value: string; label: I18n }[] = [
  { value: '8', label: { fr: 'ans de Laravel', en: 'years of Laravel' } },
  { value: '5', label: { fr: 'entreprises', en: 'companies' } },
  { value: '3', label: { fr: 'secteurs exigeants', en: 'demanding sectors' } },
]

export const projects: Project[] = [
  {
    icon: 'invoice',
    big: true,
    meta: { fr: 'SaaS B2B · 2023 – auj.', en: 'B2B SaaS · 2023 – present' },
    title: { fr: 'Facturation électronique', en: 'Electronic invoicing' },
    desc: {
      fr: 'Mise en place de la facturation électronique dans une API Laravel en production, branchée sur les traitements métier existants et exécutée en tâche de fond.',
      en: 'Implemented e-invoicing in a production Laravel API, wired into existing business workflows and run in the background.',
    },
    tags: ['Laravel', 'API REST', 'Queues', 'MySQL'],
  },
  {
    icon: 'refresh',
    big: true,
    meta: { fr: 'eTech · 2021 – 2023', en: 'eTech · 2021 – 2023' },
    title: { fr: "Refonte d'une application legacy", en: 'Legacy application rebuild' },
    desc: {
      fr: "Migration progressive vers une API REST Laravel et un front Vue.js, avec optimisation des requêtes SQL (N+1, index), au sein d'une équipe Scrum complète.",
      en: 'Progressive migration to a Laravel REST API and a Vue.js front-end, with SQL query optimization (N+1, indexing), in a full Scrum team.',
    },
    tags: ['Laravel', 'Vue.js', 'SQL', 'Scrum'],
  },
  {
    icon: 'bolt',
    meta: { fr: 'SaaS B2B', en: 'B2B SaaS' },
    title: { fr: 'Traitements asynchrones', en: 'Asynchronous processing' },
    desc: {
      fr: "Jobs, queues et events supervisés avec Horizon et Redis pour sortir les traitements lourds de l'API.",
      en: 'Jobs, queues and events monitored with Horizon and Redis to move heavy work out of the API.',
    },
    tags: ['Horizon', 'Redis', 'Events'],
  },
  {
    icon: 'lock',
    meta: { fr: 'SaaS B2B', en: 'B2B SaaS' },
    title: { fr: 'Rôles et schéma de données', en: 'Roles and data schema' },
    desc: {
      fr: 'Rôles admin / super-admin, filtres avancés et reconstruction fiable du schéma à partir des migrations.',
      en: 'Admin / super-admin roles, advanced filters and a reliable schema rebuild from migrations.',
    },
    tags: ['Eloquent', 'Migrations', 'Merise'],
  },
  {
    icon: 'pulse',
    meta: { fr: 'EQIMA · 2019', en: 'EQIMA · 2019' },
    title: { fr: 'Réseau de cabinets médicaux', en: 'Medical practice network' },
    desc: {
      fr: 'Centralisation des données des médecins et synchronisation de chaque cabinet avec un serveur central.',
      en: "Centralized doctors' data and synced each practice with a central server.",
    },
    tags: ['Laravel', 'MySQL', 'Sync'],
  },
]

export const pillars: Pillar[] = [
  {
    label: '01 · API',
    title: { fr: 'Des API claires et sûres', en: 'Clear, secure APIs' },
    desc: {
      fr: 'Authentification, rôles et permissions, filtres : des endpoints REST prévisibles pour le front et les partenaires.',
      en: 'Authentication, roles and permissions, filters: predictable REST endpoints for front-ends and partners.',
    },
  },
  {
    label: '02 · ASYNC',
    title: { fr: 'Ce qui est lourd part en file', en: 'Heavy work goes to the queue' },
    desc: {
      fr: 'Jobs, events/listeners et Horizon pour garder une API rapide, même quand les traitements grossissent.',
      en: 'Jobs, events/listeners and Horizon keep the API fast as processing grows.',
    },
  },
  {
    label: '03 · TEAM',
    title: { fr: "Travail d'équipe à distance", en: 'Remote teamwork' },
    desc: {
      fr: "Revues de code sur GitHub, user stories dans Jira, daily en anglais, et l'IA pour aller plus vite.",
      en: 'Code reviews on GitHub, user stories in Jira, dailies in English, and AI to move faster.',
    },
  },
]

export const skillGroups: SkillGroup[] = [
  {
    title: { fr: 'Back-end', en: 'Back-end' },
    items: [
      { name: 'Laravel 10+', highlight: true },
      { name: 'PHP 8', highlight: true },
      { name: { fr: 'API REST', en: 'REST API' } },
      { name: 'Queues & Events' },
      { name: 'Eloquent' },
      { name: 'Redis' },
    ],
  },
  {
    title: { fr: 'Données', en: 'Data' },
    items: [
      { name: 'MySQL', highlight: true },
      { name: { fr: 'Modélisation', en: 'Data modeling' } },
      { name: 'Migrations' },
      { name: 'Merise' },
      { name: { fr: 'Optimisation SQL', en: 'SQL optimization' } },
    ],
  },
  {
    title: { fr: 'Front & CMS', en: 'Front & CMS' },
    items: [
      { name: 'Vue.js', highlight: true },
      { name: 'TypeScript' },
      { name: 'HTML/CSS' },
      { name: 'jQuery/AJAX' },
      { name: 'Drupal' },
      { name: 'October CMS' },
    ],
  },
  {
    title: { fr: 'Outils', en: 'Tools' },
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'GitLab' },
      { name: 'Docker' },
      { name: 'Jira' },
      { name: 'Trello' },
      { name: 'Agile' },
      { name: { fr: 'Outils IA', en: 'AI tools' } },
    ],
  },
]

export const jobs: Job[] = [
  {
    years: { fr: '2023 → auj.', en: '2023 → now' },
    role: { fr: 'Développeur Fullstack Laravel', en: 'Fullstack Laravel Developer' },
    company: { fr: 'SaaS B2B français · freelance remote', en: 'French B2B SaaS · remote freelance' },
    desc: {
      fr: 'API Laravel, facturation électronique, refonte legacy, Horizon, revues de code.',
      en: 'Laravel API, e-invoicing, legacy refactoring, Horizon, code reviews.',
    },
  },
  {
    years: { fr: '2021 → 2023', en: '2021 → 2023' },
    role: { fr: 'Ingénieur Full stack', en: 'Fullstack Software Engineer' },
    company: { fr: 'eTech · hybride', en: 'eTech · hybrid' },
    desc: {
      fr: 'Refonte legacy vers API Laravel + Vue.js, optimisation SQL, Scrum.',
      en: 'Legacy rebuild to Laravel API + Vue.js, SQL optimization, Scrum.',
    },
  },
  {
    years: { fr: '2020 → 2021', en: '2020 → 2021' },
    role: { fr: 'Développeur web', en: 'Web Developer' },
    company: 'Apiqa Communication',
    desc: {
      fr: "Sites et applications pour les clients de l'agence : Laravel, Drupal, October CMS.",
      en: 'Websites and apps for agency clients: Laravel, Drupal, October CMS.',
    },
  },
  {
    years: { fr: '2019', en: '2019' },
    role: { fr: 'Développeur Laravel', en: 'Laravel Developer' },
    company: 'EQIMA',
    desc: {
      fr: 'Application pour un réseau de cabinets médicaux.',
      en: 'Application for a network of medical practices.',
    },
  },
  {
    years: { fr: '2018', en: '2018' },
    role: { fr: 'Développeur Laravel', en: 'Laravel Developer' },
    company: 'brain2soft',
    desc: {
      fr: "Refonte d'une application bancaire en production.",
      en: 'Rebuilt a live banking application.',
    },
  },
]

export const facts: Fact[] = [
  { label: { fr: 'Formation', en: 'Education' }, value: { fr: 'Master informatique · CNTEMAD', en: "Master's in CS · CNTEMAD" } },
  { label: { fr: 'Langues', en: 'Languages' }, value: { fr: 'Malgache · Français · Anglais', en: 'Malagasy · French · English' } },
  { label: { fr: 'Basé à', en: 'Based in' }, value: 'Antananarivo (UTC+3)' },
  { label: { fr: 'Mode', en: 'Work mode' }, value: { fr: 'Sur site · Hybride · Remote', en: 'On-site · Hybrid · Remote' } },
]
