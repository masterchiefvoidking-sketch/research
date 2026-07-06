import {
  getOpposingEvidence,
  getSupportingEvidence,
} from './evidence.js';
import type { ConfidenceAssessment, ConfidenceLevel, ResearchProject } from './types.js';
import { CONFIDENCE_WEIGHTS as WEIGHTS } from './types.js';

const LEVEL_ORDER: ConfidenceLevel[] = [
  'very_low',
  'low',
  'medium',
  'high',
  'very_high',
];

/** Convert a numeric weight to a confidence level. */
export function weightToLevel(weight: number): ConfidenceLevel {
  if (weight <= 0) {
    return 'unknown';
  }
  const index = Math.min(
    LEVEL_ORDER.length - 1,
    Math.max(0, Math.round(weight) - 1),
  );
  return LEVEL_ORDER[index] ?? 'unknown';
}

/** Calculate confidence for a hypothesis based on supporting and opposing evidence. */
export function calculateHypothesisConfidence(
  project: ResearchProject,
  hypothesisId: string,
): ConfidenceAssessment {
  const supporting = getSupportingEvidence(project, hypothesisId);
  const opposing = getOpposingEvidence(project, hypothesisId);
  const allEvidence = [...supporting, ...opposing];

  if (allEvidence.length === 0) {
    return {
      level: 'unknown',
      evidenceIds: [],
      rationale: 'No evidence linked to this hypothesis',
      assessedAt: new Date().toISOString(),
    };
  }

  let supportWeight = 0;
  for (const ev of supporting) {
    supportWeight += WEIGHTS[ev.confidence] * WEIGHTS[ev.relevance];
  }

  let opposeWeight = 0;
  for (const ev of opposing) {
    opposeWeight += WEIGHTS[ev.confidence] * WEIGHTS[ev.relevance];
  }

  const netWeight =
    allEvidence.length > 0
      ? (supportWeight - opposeWeight * 0.5) / allEvidence.length
      : 0;

  const level = weightToLevel(Math.max(1, netWeight));

  const rationale =
    opposing.length > 0
      ? `Based on ${supporting.length} supporting and ${opposing.length} opposing evidence records`
      : `Based on ${supporting.length} supporting evidence record(s)`;

  return {
    level,
    evidenceIds: allEvidence.map((e) => e.id),
    rationale,
    assessedAt: new Date().toISOString(),
  };
}

/** Calculate confidence for a conclusion based on its supporting evidence. */
export function calculateConclusionConfidence(
  project: ResearchProject,
  conclusionId: string,
): ConfidenceAssessment {
  const conclusion = project.conclusions.find((c) => c.id === conclusionId);
  if (!conclusion) {
    throw new Error(`Conclusion not found: ${conclusionId}`);
  }

  const evidence = project.evidence.filter((e) =>
    conclusion.supportingEvidenceIds.includes(e.id),
  );

  if (evidence.length === 0) {
    return {
      level: 'unknown',
      evidenceIds: [],
      rationale: 'No supporting evidence found for conclusion',
      assessedAt: new Date().toISOString(),
    };
  }

  const totalWeight = evidence.reduce(
    (sum, ev) => sum + WEIGHTS[ev.confidence] * WEIGHTS[ev.relevance],
    0,
  );
  const avgWeight = totalWeight / evidence.length;
  const level = weightToLevel(avgWeight);

  return {
    level,
    evidenceIds: evidence.map((e) => e.id),
    rationale: `Aggregated from ${evidence.length} supporting evidence record(s)`,
    assessedAt: new Date().toISOString(),
  };
}

/** Calculate confidence — dispatches to hypothesis or conclusion assessment. */
export function calculateConfidence(
  project: ResearchProject,
  target: { type: 'hypothesis'; id: string } | { type: 'conclusion'; id: string },
): ConfidenceAssessment {
  if (target.type === 'hypothesis') {
    return calculateHypothesisConfidence(project, target.id);
  }
  return calculateConclusionConfidence(project, target.id);
}
