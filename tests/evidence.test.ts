import { describe, it, expect, beforeEach } from 'vitest';
import { createResearchProject, resetIdCounter } from '../src/project.js';
import { createResearchQuestion } from '../src/question.js';
import { addHypothesis } from '../src/hypothesis.js';
import { addEvidenceSource } from '../src/source.js';
import {
  addEvidence,
  countContradictoryEvidence,
  findEvidence,
  getOpposingEvidence,
  getSupportingEvidence,
} from '../src/evidence.js';

describe('addEvidence', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  function buildProjectWithSource() {
    const project = createResearchProject({ title: 'Test' });
    const { project: p1, source } = addEvidenceSource(project, {
      title: 'Study A',
      sourceType: 'peer_reviewed_article',
    });
    return { project: p1, source };
  }

  it('adds evidence with required fields', () => {
    const { project, source } = buildProjectWithSource();
    const { project: updated, evidence } = addEvidence(project, {
      sourceId: source.id,
      type: 'measurement',
      content: 'Value increased by 15%',
      relevance: 'high',
      confidence: 'medium',
    });

    expect(evidence.id).toMatch(/^ev_/);
    expect(evidence.sourceId).toBe(source.id);
    expect(evidence.type).toBe('measurement');
    expect(evidence.collectedAt).toBeDefined();
    expect(evidence.relevance).toBe('high');
    expect(evidence.confidence).toBe('medium');
    expect(evidence.traceability.sourceId).toBe(source.id);
    expect(updated.evidence).toHaveLength(1);
  });

  it('throws for missing source', () => {
    const project = createResearchProject({ title: 'Test' });
    expect(() =>
      addEvidence(project, {
        sourceId: 'missing',
        type: 'observation',
        content: 'test',
      }),
    ).toThrow('Source not found');
  });

  it('links evidence to hypotheses', () => {
    const project = createResearchProject({ title: 'Test' });
    const { project: p1, question } = createResearchQuestion(project, {
      question: 'Q',
    });
    const { project: p2, hypothesis: h1 } = addHypothesis(p1, question.id, {
      statement: 'H1',
    });
    const { project: p3, hypothesis: h2 } = addHypothesis(p2, question.id, {
      statement: 'H2',
    });
    const { project: p4, source } = addEvidenceSource(p3, {
      title: 'S',
      sourceType: 'document',
    });

    const { project: p5, evidence } = addEvidence(p4, {
      sourceId: source.id,
      type: 'analysis',
      content: 'Mixed results',
      supportingHypothesisIds: [h1.id],
      opposingHypothesisIds: [h2.id],
    });

    expect(evidence.supportingHypothesisIds).toContain(h1.id);
    expect(evidence.opposingHypothesisIds).toContain(h2.id);
    expect(getSupportingEvidence(p5, h1.id)).toHaveLength(1);
    expect(getOpposingEvidence(p5, h2.id)).toHaveLength(1);
    expect(countContradictoryEvidence(p5)).toBe(1);
  });

  it('finds evidence by id', () => {
    const { project, source } = buildProjectWithSource();
    const { project: updated, evidence } = addEvidence(project, {
      sourceId: source.id,
      type: 'observation',
      content: 'Observed phenomenon',
    });
    expect(findEvidence(updated, evidence.id)?.content).toBe(
      'Observed phenomenon',
    );
  });
});

describe('evidence collection', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('preserves contradictory evidence', () => {
    const project = createResearchProject({ title: 'Test' });
    const { project: p1, question } = createResearchQuestion(project, {
      question: 'Q',
    });
    const { project: p2, hypothesis } = addHypothesis(p1, question.id, {
      statement: 'H',
    });
    const { project: p3, source } = addEvidenceSource(p2, {
      title: 'S',
      sourceType: 'document',
    });

    const { project: p4 } = addEvidence(p3, {
      sourceId: source.id,
      type: 'document',
      content: 'Supports H',
      supportingHypothesisIds: [hypothesis.id],
    });
    const { project: p5 } = addEvidence(p4, {
      sourceId: source.id,
      type: 'document',
      content: 'Opposes H',
      opposingHypothesisIds: [hypothesis.id],
    });

    expect(p5.evidence).toHaveLength(2);
    expect(getSupportingEvidence(p5, hypothesis.id)).toHaveLength(1);
    expect(getOpposingEvidence(p5, hypothesis.id)).toHaveLength(1);
  });
});
