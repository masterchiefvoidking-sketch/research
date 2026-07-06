import { generateId, touchProject } from './project.js';
import type { Finding, RecordFindingInput, ResearchProject } from './types.js';

/** Record a finding derived from evidence. */
export function recordFinding(
  project: ResearchProject,
  input: RecordFindingInput,
): { project: ResearchProject; finding: Finding } {
  for (const evidenceId of input.evidenceIds) {
    const exists = project.evidence.some((e) => e.id === evidenceId);
    if (!exists) {
      throw new Error(`Evidence not found: ${evidenceId}`);
    }
  }

  const finding: Finding = {
    id: generateId('find'),
    statement: input.statement,
    evidenceIds: input.evidenceIds,
    recordedAt: new Date().toISOString(),
    confidence: input.confidence ?? 'medium',
    ...(input.notes !== undefined ? { notes: input.notes } : {}),
  };

  return {
    project: touchProject({
      ...project,
      findings: [...project.findings, finding],
    }),
    finding,
  };
}

/** Find a finding by ID within a project. */
export function findFinding(
  project: ResearchProject,
  findingId: string,
): Finding | undefined {
  return project.findings.find((f) => f.id === findingId);
}
