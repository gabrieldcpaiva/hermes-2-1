import type { PacingMode, SectionId } from '../types'

export interface NavItem {
  id: SectionId
  label: string
  shortLabel: string
  moduleTag: string
  description: string
  estMinutes: number
  isCourseModule: boolean
  routesIncluded: PacingMode[]
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Overview & Choose Path',
    shortLabel: 'Overview',
    moduleTag: 'Home',
    description: 'Pick a pacing route, resume where you left off, and view the full course map.',
    estMinutes: 2,
    isCourseModule: false,
    routesIncluded: ['5min', 'quickstart', 'deepdive'],
  },
  {
    id: 'start',
    label: '1. Start Here',
    shortLabel: 'Start Here',
    moduleTag: 'Module 1',
    description: 'What Hermes Agent & “Hermes Bots” are, simple analogy, architecture diagram, and honest expectations.',
    estMinutes: 6,
    isCourseModule: true,
    routesIncluded: ['5min', 'quickstart', 'deepdive'],
  },
  {
    id: 'install',
    label: '2. Install & First Run',
    shortLabel: 'Install',
    moduleTag: 'Module 2',
    description: 'Verified OS steps, safe official downloads, provider billing caveats, and your first chat.',
    estMinutes: 10,
    isCourseModule: true,
    routesIncluded: ['5min', 'quickstart', 'deepdive'],
  },
  {
    id: 'configure',
    label: '3. Safe Configuration',
    shortLabel: 'Configure',
    moduleTag: 'Module 3',
    description: 'Minimal config.yaml, 8 security layers, memory rules, backups, and a 7-day learning plan.',
    estMinutes: 10,
    isCourseModule: true,
    routesIncluded: ['quickstart', 'deepdive'],
  },
  {
    id: 'skills',
    label: '4. Skills, Plugins & MCP',
    shortLabel: 'Skills & MCP',
    moduleTag: 'Module 4',
    description: 'Clear terminology, trust checklist, verified bundled skills, and 6 copy-ready SKILL.md files.',
    estMinutes: 12,
    isCourseModule: true,
    routesIncluded: ['deepdive'],
  },
  {
    id: 'use-cases',
    label: '5. Ten Practical Use Cases',
    shortLabel: '10 Use Cases',
    moduleTag: 'Module 5',
    description: 'UGC, video editing, and 8 more complete workflows with prompts, QC checklists, and test projects.',
    estMinutes: 25,
    isCourseModule: true,
    routesIncluded: ['quickstart', 'deepdive'],
  },
  {
    id: 'resources',
    label: '6. Copy-Ready Library',
    shortLabel: 'Library',
    moduleTag: 'Module 6',
    description: 'Checklists, operating policy, client intake form, verified config snippets, and companion downloads.',
    estMinutes: 8,
    isCourseModule: true,
    routesIncluded: ['quickstart', 'deepdive'],
  },
  {
    id: 'troubleshooting',
    label: '7. Troubleshooting & Safety',
    shortLabel: 'Troubleshoot',
    moduleTag: 'Module 7',
    description: 'Interactive symptom diagnostic flows, emergency credential rotation, storage recovery, and legal ethics.',
    estMinutes: 8,
    isCourseModule: true,
    routesIncluded: ['deepdive'],
  },
  {
    id: 'glossary',
    label: 'Glossary (A–Z)',
    shortLabel: 'Glossary',
    moduleTag: 'Reference',
    description: 'Plain-English definitions of every technical term used in the Hermes ecosystem.',
    estMinutes: 5,
    isCourseModule: false,
    routesIncluded: ['5min', 'quickstart', 'deepdive'],
  },
  {
    id: 'sources',
    label: 'Sources & Verification',
    shortLabel: 'Sources',
    moduleTag: 'Reference',
    description: 'Full research ledger (Dec 4, 2026), clickable citations, version conflicts, and caveats.',
    estMinutes: 4,
    isCourseModule: false,
    routesIncluded: ['5min', 'quickstart', 'deepdive'],
  },
]

export interface PacingRouteInfo {
  id: PacingMode
  title: string
  badge: string
  duration: string
  audience: string
  stops: { section: SectionId; note: string }[]
}

export const PACING_ROUTES: Record<PacingMode, PacingRouteInfo> = {
  '5min': {
    id: '5min',
    title: 'I have 5 minutes',
    badge: 'Low energy / Fast scan',
    duration: '~5 min',
    audience: 'Great when attention is short. Understand what Hermes & Bot Mode are, avoid phishing & billing traps, and bookmark your install command.',
    stops: [
      { section: 'start', note: 'Read the Desk Analogy + “Hermes Bots” 3-way disambiguation' },
      { section: 'install', note: 'Grab your verified official installer link & check the safety banner' },
      { section: 'glossary', note: 'Keep the plain-English glossary open whenever a term sounds weird' },
    ],
  },
  quickstart: {
    id: 'quickstart',
    title: 'Quick start path',
    badge: 'Recommended for beginners',
    duration: '~25 min',
    audience: 'Go from zero to one safe working conversation, minimal config, one starter use case, and a copy-ready checklist.',
    stops: [
      { section: 'start', note: 'Core mental model & expectations' },
      { section: 'install', note: 'Install, pick a provider, verify one clean chat' },
      { section: 'configure', note: 'Apply minimal safe config & Day 1 checklist' },
      { section: 'use-cases', note: 'Try one beginner test project (e.g., UGC or Repurposing)' },
      { section: 'resources', note: 'Copy the First-Run Checklist & Safe Operating Policy' },
    ],
  },
  deepdive: {
    id: 'deepdive',
    title: 'I want the deep dive',
    badge: 'Full curriculum',
    duration: '~75 min (at your pace)',
    audience: 'Everything: Bot Mode architecture, 8-layer security, custom SKILL.md authoring, MCP servers, all 10 use cases, diagnostics, and source ledger.',
    stops: [
      { section: 'start', note: 'Architecture & full ecosystem map' },
      { section: 'install', note: 'All platforms including Docker & Termux' },
      { section: 'configure', note: 'Memory, frozen snapshots, autonomy ladder, 7-day plan' },
      { section: 'skills', note: 'Bundled skills, plugins, MCP, trust audit & 6 custom SKILL.md files' },
      { section: 'use-cases', note: 'All 10 practical & monetizable workflows' },
      { section: 'resources', note: 'Complete template & config library + downloadable pack' },
      { section: 'troubleshooting', note: 'Diagnostics, emergency recovery & ethics' },
    ],
  },
}

export const COURSE_ORDER: SectionId[] = [
  'start',
  'install',
  'configure',
  'skills',
  'use-cases',
  'resources',
  'troubleshooting',
]
