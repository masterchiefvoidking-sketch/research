import { generateId, touchProject } from './project.js';
import type { AddEvidenceSourceInput, EvidenceSource, ResearchProject } from './types.js';

/** Add an evidence source to a research project. */
export function addEvidenceSource(
  project: ResearchProject,
  input: AddEvidenceSourceInput,
): { project: ResearchProject; source: EvidenceSource } {
  const source: EvidenceSource = {
    id: generateId('src'),
    title: input.title,
    ...(input.description !== undefined ? { description: input.description } : {}),
    ...(input.uri !== undefined ? { uri: input.uri } : {}),
    sourceType: input.sourceType,
    ...(input.reliability !== undefined ? { reliability: input.reliability } : {}),
    accessedAt: input.accessedAt ?? new Date().toISOString(),
    ...(input.metadata !== undefined ? { metadata: input.metadata } : {}),
  };

  return {
    project: touchProject({
      ...project,
      sources: [...project.sources, source],
    }),
    source,
  };
}

/** Find a source by ID within a project. */
export function findSource(
  project: ResearchProject,
  sourceId: string,
): EvidenceSource | undefined {
  return project.sources.find((s) => s.id === sourceId);
}
