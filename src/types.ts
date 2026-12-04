export type SectionId =
  | 'home'
  | 'start'
  | 'install'
  | 'configure'
  | 'skills'
  | 'use-cases'
  | 'resources'
  | 'troubleshooting'
  | 'glossary'
  | 'sources'

export type PacingMode = '5min' | 'quickstart' | 'deepdive'

export type SourceTier = 'primary' | 'secondary' | 'community'

export type VerificationStatus =
  | 'verified'
  | 'recommendation'
  | 'version-dependent'
  | 'community'
  | 'portable'

export interface SourceEntry {
  id: number
  key: string
  title: string
  publisher: string
  url: string
  tier: SourceTier
  dateNote: string
  supports: string
}

export interface ConflictItem {
  topic: string
  finding: string
  status: VerificationStatus
  sourceKeys: string[]
}

export interface ChecklistItemData {
  id: string
  label: string
  detail?: string
  critical?: boolean
}

export interface SnippetMetadata {
  targetFile: string
  prerequisites: string
  whatToReplace?: string
  expectedResult: string
  rollback: string
  securityNote: string
}

export interface CustomSkill {
  id: string
  name: string
  category: string
  title: string
  summary: string
  purpose: string
  whenToUse: string
  requiredToolsets: string[]
  permissionsNote: string
  expectedInput: string
  expectedOutput: string
  limitations: string[]
  safeTestPrompt: string
  safeTestCommand: string
  targetPath: string
  rollbackCommand: string
  status: VerificationStatus
  skillMarkdown: string
}

export interface UseCaseWorkflowStep {
  step: number
  title: string
  actor: 'human' | 'hermes' | 'checkpoint'
  detail: string
}

export interface UseCasePricingTier {
  tier: string
  scope: string
  illustrativeRange: string
  notes: string
}

export interface UseCase {
  id: string
  number: number
  title: string
  shortTitle: string
  tagline: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  setupEffort: 'Low' | 'Medium' | 'Higher'
  monetizationType: 'Client Service' | 'Retainer / Recurring' | 'Productized Pack' | 'Internal Ops'
  isMonetizable: boolean
  isCoreRequired?: boolean
  estimatedFirstTestTime: string
  whoItHelps: string
  problemSolved: string
  realisticDeliverable: string
  monetizationPath: string
  requiredTools: string[]
  bundledSkills: string[]
  optionalIntegrations: string[]
  prerequisites: string[]
  recurringCosts: string[]
  privacyAndRights: string[]
  ethicsGuardrail: string
  capabilityBoundary?: string
  verifiedConfig: {
    profileName: string
    summary: string
    commands: string
    configYaml: string
    sourceKeys: string[]
  }
  workflow: UseCaseWorkflowStep[]
  qcChecklist: ChecklistItemData[]
  failureRecovery: { issue: string; fix: string }[]
  starterPrompt: string
  testProject: {
    title: string
    timeEstimate: string
    steps: string[]
    successCriteria: string
  }
  pricingToInvestigate: UseCasePricingTier[]
  relatedSkillId?: string
}

export interface ResourceAsset {
  id: string
  title: string
  category:
    | 'Checklist'
    | 'Policy & Intake'
    | 'Workflow Template'
    | 'Verified Config'
    | 'CLI Recipe'
  description: string
  status: VerificationStatus
  sourceKeys: string[]
  format: 'markdown' | 'yaml' | 'bash' | 'text'
  content: string
  metadata: SnippetMetadata
}

export interface GlossaryTerm {
  term: string
  category: 'Core Concept' | 'Bots & Profiles' | 'Tools & Skills' | 'Security' | 'Storage & Ops'
  plainEnglish: string
  analogy?: string
  relatedSection: SectionId
  sourceKeys?: string[]
}

export interface DiagnosticFlow {
  id: string
  symptom: string
  category: string
  severity: 'routine' | 'cost' | 'urgent'
  quickSummary: string
  steps: {
    title: string
    action: string
    command?: string
    ifItFails: string
  }[]
  whenToStop: string
  sourceKeys: string[]
}

export interface GuideProgressState {
  pacing: PacingMode
  checkedItems: Record<string, boolean>
  completedSections: Record<string, boolean>
  visitedSections: Record<string, boolean>
  lastRoute: string
  lastRouteLabel: string
  lastVisitedAt: string | null
  theme: 'light' | 'dark'
  focusMode: boolean
  dismissedResumeBanner: boolean
}
