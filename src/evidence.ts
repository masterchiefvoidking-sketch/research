import { generateId, touchProject } from './project.js';
import { findSource } from './source.js';
import type { AddEvidenceInput, Evidence, ResearchProject, Traceability } from './types.js';

/** Add evidence to a research project. */
export function addEvidence(
  project: ResearchProject,
  input: AddEvidenceInput,
): { project: ResearchProject; evidence: Evidence } {
  const source = findSource(project, input.sourceId);
  if (!source) {
    throw new Error(`Source not found: ${input.sourceId}`);
  }

  const traceability: Traceability = {
    sourceId: input.sourceId,
    ...(input.traceability?.collectedBy !== undefined
      ? { collectedBy: input.traceability.collectedBy }
      : {}),
    ...(input.traceability?.notes !== undefined
      ? { notes: input.traceability.notes }
      : {}),
    ...(input.traceability?.references !== undefined
      ? { references: input.traceability.references }
      : {}),
  };

  const evidence: Evidence = {
    id: generateId('ev'),
    sourceId: input.sourceId,
    type: input.type,
    collectedAt: input.collectedAt ?? new Date().toISOString(),
    relevance: input.relevance ?? 'medium',
    confidence: input.confidence ?? 'medium',
    traceability,
    supportingHypothesisIds: input.supportingHypothesisIds ?? [],
    opposingHypothesisIds: input.opposingHypothesisIds ?? [],
    content: input.content,
    ...(input.metadata !== undefined ? { metadata: input.metadata } : {}),
  };

  return {
    project: touchProject({
      ...project,
      evidence: [...project.evidence, evidence],
    }),
    evidence,
  };
}

/** Find evidence by ID within a project. */
export function findEvidence(
  project: ResearchProject,
  evidenceId: string,
): Evidence | undefined {
  return project.evidence.find((e) => e.id === evidenceId);
}

/** Count evidence records that both support and oppose hypotheses (contradictions). */
export function countContradictoryEvidence(project: ResearchProject): number {
  return project.evidence.filter(
    (e) =>
      e.supportingHypothesisIds.length > 0 &&
      e.opposingHypothesisIds.length > 0,
  ).length;
}

/** Get all evidence supporting a specific hypothesis. */
export function getSupportingEvidence(
  project: ResearchProject,
  hypothesisId: string,
): Evidence[] {
  return project.evidence.filter((e) =>
    e.supportingHypothesisIds.includes(hypothesisId),
  );
}

/** Get all evidence opposing a specific hypothesis. */
export function getOpposingEvidence(
  project: ResearchProject,
  hypothesisId: string,
): Evidence[] {
  return project.evidence.filter((e) =>
    e.opposingHypothesisIds.includes(hypothesisId),
  );
}
