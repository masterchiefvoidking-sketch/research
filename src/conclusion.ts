import { generateId, touchProject } from './project.js';
import type {
  Conclusion,
  CreateConclusionInput,
  ResearchProject,
} from './types.js';

/** Create a conclusion traceable to supporting evidence. */
export function createConclusion(
  project: ResearchProject,
  input: CreateConclusionInput,
): { project: ResearchProject; conclusion: Conclusion } {
  if (input.supportingEvidenceIds.length === 0) {
    throw new Error('Conclusion must reference at least one piece of evidence');
  }

  for (const evidenceId of input.supportingEvidenceIds) {
    const exists = project.evidence.some((e) => e.id === evidenceId);
    if (!exists) {
      throw new Error(`Evidence not found: ${evidenceId}`);
    }
  }

  for (const findingId of input.findingIds ?? []) {
    const exists = project.findings.some((f) => f.id === findingId);
    if (!exists) {
      throw new Error(`Finding not found: ${findingId}`);
    }
  }

  const conclusion: Conclusion = {
    id: generateId('con'),
    statement: input.statement,
    supportingEvidenceIds: input.supportingEvidenceIds,
    findingIds: input.findingIds ?? [],
    confidence: input.confidence ?? 'medium',
    createdAt: new Date().toISOString(),
    ...(input.limitations !== undefined ? { limitations: input.limitations } : {}),
    ...(input.unknowns !== undefined ? { unknowns: input.unknowns } : {}),
  };

  return {
    project: touchProject({
      ...project,
      conclusions: [...project.conclusions, conclusion],
    }),
    conclusion,
  };
}

/** Find a conclusion by ID within a project. */
export function findConclusion(
  project: ResearchProject,
  conclusionId: string,
): Conclusion | undefined {
  return project.conclusions.find((c) => c.id === conclusionId);
}
