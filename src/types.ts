/**
 * Core type definitions for the research knowledge machine.
 */

/** Lifecycle status of a research project. */
export type ResearchStatus =
  | 'proposed'
  | 'planning'
  | 'investigating'
  | 'collecting_evidence'
  | 'analyzing'
  | 'concluded'
  | 'published'
  | 'archived';

/** Confidence level — separate from truth or correctness. */
export type ConfidenceLevel =
  | 'very_low'
  | 'low'
  | 'medium'
  | 'high'
  | 'very_high'
  | 'unknown';

/** Category of evidence record. */
export type EvidenceType =
  | 'observation'
  | 'document'
  | 'experiment'
  | 'interview'
  | 'measurement'
  | 'analysis'
  | 'other';

/** Status of a research question. */
export type QuestionStatus = 'open' | 'investigating' | 'answered' | 'deferred';

/** Status of a hypothesis. */
export type HypothesisStatus =
  | 'proposed'
  | 'testing'
  | 'supported'
  | 'refuted'
  | 'inconclusive';

/** Traceability metadata linking evidence to its origin. */
export interface Traceability {
  sourceId: string;
  collectedBy?: string;
  notes?: string;
  references?: string[];
}

/** An external or internal source from which evidence is derived. */
export interface EvidenceSource {
  id: string;
  title: string;
  description?: string;
  uri?: string;
  sourceType: string;
  reliability?: ConfidenceLevel;
  accessedAt?: string;
  metadata?: Record<string, unknown>;
}

/** A single piece of collected evidence. */
export interface Evidence {
  id: string;
  sourceId: string;
  type: EvidenceType;
  collectedAt: string;
  relevance: ConfidenceLevel;
  confidence: ConfidenceLevel;
  traceability: Traceability;
  supportingHypothesisIds: string[];
  opposingHypothesisIds: string[];
  content: string;
  metadata?: Record<string, unknown>;
}

/** A testable proposition under investigation. */
export interface Hypothesis {
  id: string;
  statement: string;
  status: HypothesisStatus;
  createdAt: string;
  confidence?: ConfidenceLevel;
  notes?: string;
}

/** A question driving a research project. */
export interface ResearchQuestion {
  id: string;
  question: string;
  status: QuestionStatus;
  createdAt: string;
  hypotheses: Hypothesis[];
}

/** An intermediate finding derived from evidence. */
export interface Finding {
  id: string;
  statement: string;
  evidenceIds: string[];
  recordedAt: string;
  confidence: ConfidenceLevel;
  notes?: string;
}

/** A final conclusion traceable to supporting evidence. */
export interface Conclusion {
  id: string;
  statement: string;
  supportingEvidenceIds: string[];
  findingIds: string[];
  confidence: ConfidenceLevel;
  createdAt: string;
  limitations?: string[];
  unknowns?: string[];
}

/** Confidence assessment that always references evidence. */
export interface ConfidenceAssessment {
  level: ConfidenceLevel;
  evidenceIds: string[];
  rationale: string;
  assessedAt: string;
}

/** Top-level research project container. */
export interface ResearchProject {
  id: string;
  title: string;
  description?: string;
  status: ResearchStatus;
  createdAt: string;
  updatedAt: string;
  questions: ResearchQuestion[];
  sources: EvidenceSource[];
  evidence: Evidence[];
  findings: Finding[];
  conclusions: Conclusion[];
  metadata?: Record<string, unknown>;
}

/** Input for creating a research project. */
export interface CreateResearchProjectInput {
  title: string;
  description?: string;
  status?: ResearchStatus;
  metadata?: Record<string, unknown>;
}

/** Input for creating a research question. */
export interface CreateResearchQuestionInput {
  question: string;
  status?: QuestionStatus;
}

/** Input for adding a hypothesis. */
export interface AddHypothesisInput {
  statement: string;
  status?: HypothesisStatus;
  confidence?: ConfidenceLevel;
  notes?: string;
}

/** Input for adding evidence. */
export interface AddEvidenceInput {
  sourceId: string;
  type: EvidenceType;
  content: string;
  relevance?: ConfidenceLevel;
  confidence?: ConfidenceLevel;
  collectedAt?: string;
  traceability?: Partial<Traceability>;
  supportingHypothesisIds?: string[];
  opposingHypothesisIds?: string[];
  metadata?: Record<string, unknown>;
}

/** Input for adding an evidence source. */
export interface AddEvidenceSourceInput {
  title: string;
  description?: string;
  uri?: string;
  sourceType: string;
  reliability?: ConfidenceLevel;
  accessedAt?: string;
  metadata?: Record<string, unknown>;
}

/** Input for recording a finding. */
export interface RecordFindingInput {
  statement: string;
  evidenceIds: string[];
  confidence?: ConfidenceLevel;
  notes?: string;
}

/** Input for creating a conclusion. */
export interface CreateConclusionInput {
  statement: string;
  supportingEvidenceIds: string[];
  findingIds?: string[];
  confidence?: ConfidenceLevel;
  limitations?: string[];
  unknowns?: string[];
}

/** Summary of a research project. */
export interface ResearchSummary {
  projectId: string;
  title: string;
  status: ResearchStatus;
  questionCount: number;
  hypothesisCount: number;
  sourceCount: number;
  evidenceCount: number;
  findingCount: number;
  conclusionCount: number;
  openQuestions: number;
  contradictions: number;
}

/** Validation issue found in a research project. */
export interface ValidationIssue {
  code: string;
  message: string;
  path?: string;
}

/** Result of validating a research project. */
export interface ValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
}

/** Numeric weight for confidence level aggregation. */
export const CONFIDENCE_WEIGHTS: Record<ConfidenceLevel, number> = {
  very_low: 1,
  low: 2,
  medium: 3,
  high: 4,
  very_high: 5,
  unknown: 0,
};
