import type { CreateResearchProjectInput, ResearchProject } from './types.js';

let projectCounter = 0;

/** Generate a unique identifier with an optional prefix. */
export function generateId(prefix: string): string {
  projectCounter += 1;
  return `${prefix}_${Date.now()}_${projectCounter}`;
}

/** Reset the ID counter — for testing only. */
export function resetIdCounter(): void {
  projectCounter = 0;
}

/** Create a new research project in proposed status. */
export function createResearchProject(
  input: CreateResearchProjectInput,
): ResearchProject {
  const now = new Date().toISOString();
  return {
    id: generateId('proj'),
    title: input.title,
    ...(input.description !== undefined ? { description: input.description } : {}),
    status: input.status ?? 'proposed',
    createdAt: now,
    updatedAt: now,
    questions: [],
    sources: [],
    evidence: [],
    findings: [],
    conclusions: [],
    ...(input.metadata !== undefined ? { metadata: input.metadata } : {}),
  };
}

/** Update the timestamp on a project after mutation. */
export function touchProject(project: ResearchProject): ResearchProject {
  return {
    ...project,
    updatedAt: new Date().toISOString(),
  };
}
