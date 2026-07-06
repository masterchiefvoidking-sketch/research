import { generateId, touchProject } from './project.js';
import type { AddHypothesisInput, Hypothesis, ResearchProject } from './types.js';

/** Add a hypothesis to a research question. */
export function addHypothesis(
  project: ResearchProject,
  questionId: string,
  input: AddHypothesisInput,
): { project: ResearchProject; hypothesis: Hypothesis } {
  const questionIndex = project.questions.findIndex((q) => q.id === questionId);
  if (questionIndex === -1) {
    throw new Error(`Question not found: ${questionId}`);
  }

  const hypothesis: Hypothesis = {
    id: generateId('hyp'),
    statement: input.statement,
    status: input.status ?? 'proposed',
    createdAt: new Date().toISOString(),
    ...(input.confidence !== undefined ? { confidence: input.confidence } : {}),
    ...(input.notes !== undefined ? { notes: input.notes } : {}),
  };

  const questions = [...project.questions];
  const question = questions[questionIndex];
  if (!question) {
    throw new Error(`Question not found: ${questionId}`);
  }

  questions[questionIndex] = {
    ...question,
    hypotheses: [...question.hypotheses, hypothesis],
  };

  return {
    project: touchProject({ ...project, questions }),
    hypothesis,
  };
}

/** Find a hypothesis by ID across all questions in a project. */
export function findHypothesis(
  project: ResearchProject,
  hypothesisId: string,
): { questionId: string; hypothesis: Hypothesis } | undefined {
  for (const question of project.questions) {
    const hypothesis = question.hypotheses.find((h) => h.id === hypothesisId);
    if (hypothesis) {
      return { questionId: question.id, hypothesis };
    }
  }
  return undefined;
}

/** Count total hypotheses across all questions. */
export function countHypotheses(project: ResearchProject): number {
  return project.questions.reduce((sum, q) => sum + q.hypotheses.length, 0);
}
