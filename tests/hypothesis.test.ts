import { describe, it, expect, beforeEach } from 'vitest';
import { createResearchProject, resetIdCounter } from '../src/project.js';
import { createResearchQuestion } from '../src/question.js';
import {
  addHypothesis,
  countHypotheses,
  findHypothesis,
} from '../src/hypothesis.js';

describe('addHypothesis', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('adds a hypothesis to a question', () => {
    let project = createResearchProject({ title: 'Test' });
    const { project: p1, question } = createResearchQuestion(project, {
      question: 'Does X cause Y?',
    });
    project = p1;

    const { project: p2, hypothesis } = addHypothesis(project, question.id, {
      statement: 'X increases Y by 20%',
    });

    expect(hypothesis.id).toMatch(/^hyp_/);
    expect(hypothesis.statement).toBe('X increases Y by 20%');
    expect(hypothesis.status).toBe('proposed');
    expect(p2.questions[0]?.hypotheses).toHaveLength(1);
  });

  it('throws for unknown question', () => {
    const project = createResearchProject({ title: 'Test' });
    expect(() =>
      addHypothesis(project, 'nonexistent', { statement: 'test' }),
    ).toThrow('Question not found');
  });

  it('finds hypothesis across questions', () => {
    let project = createResearchProject({ title: 'Test' });
    const { project: p1, question } = createResearchQuestion(project, {
      question: 'Q1',
    });
    project = p1;
    const { project: p2, hypothesis } = addHypothesis(project, question.id, {
      statement: 'H1',
      status: 'testing',
      confidence: 'low',
    });

    const found = findHypothesis(p2, hypothesis.id);
    expect(found?.hypothesis.statement).toBe('H1');
    expect(found?.questionId).toBe(question.id);
  });

  it('counts hypotheses across questions', () => {
    const project = createResearchProject({ title: 'Test' });
    const { project: p1, question: q1 } = createResearchQuestion(project, {
      question: 'Q1',
    });
    const { project: p2, question: q2 } = createResearchQuestion(p1, {
      question: 'Q2',
    });
    const { project: p3 } = addHypothesis(p2, q1.id, { statement: 'H1' });
    const { project: p4 } = addHypothesis(p3, q2.id, { statement: 'H2' });

    expect(countHypotheses(p4)).toBe(2);
  });
});
