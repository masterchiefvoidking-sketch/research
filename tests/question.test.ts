import { describe, it, expect, beforeEach } from 'vitest';
import { createResearchProject, resetIdCounter } from '../src/project.js';
import {
  createResearchQuestion,
  findQuestion,
  updateQuestionStatus,
} from '../src/question.js';

describe('createResearchQuestion', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('adds a question to a project', () => {
    const project = createResearchProject({ title: 'Test' });
    const { project: updated, question } = createResearchQuestion(project, {
      question: 'What is the effect of X on Y?',
    });

    expect(updated.questions).toHaveLength(1);
    expect(question.id).toMatch(/^q_/);
    expect(question.question).toBe('What is the effect of X on Y?');
    expect(question.status).toBe('open');
    expect(question.hypotheses).toEqual([]);
    expect(updated.updatedAt).toBeDefined();
    expect(updated.questions).toHaveLength(1);
  });

  it('accepts custom status', () => {
    const project = createResearchProject({ title: 'Test' });
    const { question } = createResearchQuestion(project, {
      question: 'Deferred question',
      status: 'deferred',
    });
    expect(question.status).toBe('deferred');
  });
});

describe('question lifecycle', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('transitions through statuses', () => {
    let project = createResearchProject({ title: 'Test' });
    const { project: p1, question } = createResearchQuestion(project, {
      question: 'How does it work?',
    });
    project = p1;

    expect(findQuestion(project, question.id)?.status).toBe('open');

    project = updateQuestionStatus(project, question.id, 'investigating');
    expect(findQuestion(project, question.id)?.status).toBe('investigating');

    project = updateQuestionStatus(project, question.id, 'answered');
    expect(findQuestion(project, question.id)?.status).toBe('answered');
  });

  it('supports multiple questions', () => {
    const project = createResearchProject({ title: 'Test' });
    const { project: p1 } = createResearchQuestion(project, { question: 'Q1' });
    const { project: p2 } = createResearchQuestion(p1, { question: 'Q2' });
    expect(p2.questions).toHaveLength(2);
  });
});
