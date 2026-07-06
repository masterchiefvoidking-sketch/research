import { generateId, touchProject } from './project.js';
import type {
  CreateResearchQuestionInput,
  ResearchProject,
  ResearchQuestion,
} from './types.js';

/** Create a research question and attach it to a project. */
export function createResearchQuestion(
  project: ResearchProject,
  input: CreateResearchQuestionInput,
): { project: ResearchProject; question: ResearchQuestion } {
  const question: ResearchQuestion = {
    id: generateId('q'),
    question: input.question,
    status: input.status ?? 'open',
    createdAt: new Date().toISOString(),
    hypotheses: [],
  };

  const updatedProject = touchProject({
    ...project,
    questions: [...project.questions, question],
  });

  return { project: updatedProject, question };
}

/** Find a question by ID within a project. */
export function findQuestion(
  project: ResearchProject,
  questionId: string,
): ResearchQuestion | undefined {
  return project.questions.find((q) => q.id === questionId);
}

/** Update a question's status within a project. */
export function updateQuestionStatus(
  project: ResearchProject,
  questionId: string,
  status: ResearchQuestion['status'],
): ResearchProject {
  const questions = project.questions.map((q) =>
    q.id === questionId ? { ...q, status } : q,
  );
  return touchProject({ ...project, questions });
}
