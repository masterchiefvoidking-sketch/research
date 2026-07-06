export {
  createResearchProject,
  generateId,
  resetIdCounter,
  touchProject,
} from './project.js';

export {
  createResearchQuestion,
  findQuestion,
  updateQuestionStatus,
} from './question.js';

export {
  addHypothesis,
  countHypotheses,
  findHypothesis,
} from './hypothesis.js';

export {
  addEvidenceSource,
  findSource,
} from './source.js';

export {
  addEvidence,
  countContradictoryEvidence,
  findEvidence,
  getOpposingEvidence,
  getSupportingEvidence,
} from './evidence.js';

export { findFinding, recordFinding } from './finding.js';

export { createConclusion, findConclusion } from './conclusion.js';

export {
  calculateConfidence,
  calculateConclusionConfidence,
  calculateHypothesisConfidence,
  weightToLevel,
} from './confidence.js';

export { summarizeResearch, validateResearchProject } from './validate.js';

export type {
  AddEvidenceInput,
  AddEvidenceSourceInput,
  AddHypothesisInput,
  ConfidenceAssessment,
  ConfidenceLevel,
  Conclusion,
  CreateConclusionInput,
  CreateResearchProjectInput,
  CreateResearchQuestionInput,
  Evidence,
  EvidenceSource,
  EvidenceType,
  Finding,
  Hypothesis,
  HypothesisStatus,
  QuestionStatus,
  RecordFindingInput,
  ResearchProject,
  ResearchQuestion,
  ResearchStatus,
  ResearchSummary,
  Traceability,
  ValidationIssue,
  ValidationResult,
} from './types.js';

export { CONFIDENCE_WEIGHTS } from './types.js';
