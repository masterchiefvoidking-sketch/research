import { describe, it, expect, beforeEach } from 'vitest';
import { createResearchProject, resetIdCounter } from '../src/project.js';
import { createResearchQuestion } from '../src/question.js';
import { addHypothesis } from '../src/hypothesis.js';
import { addEvidenceSource } from '../src/source.js';
import { addEvidence } from '../src/evidence.js';
import { createConclusion } from '../src/conclusion.js';
import {
  calculateConfidence,
  calculateConclusionConfidence,
  calculateHypothesisConfidence,
  weightToLevel,
} from '../src/confidence.js';

describe('calculateConfidence', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('returns unknown when no evidence linked to hypothesis', () => {
    const project = createResearchProject({ title: 'Test' });
    const { project: p1, question } = createResearchQuestion(project, {
      question: 'Q',
    });
    const { project: p2, hypothesis } = addHypothesis(p1, question.id, {
      statement: 'H',
    });

    const assessment = calculateHypothesisConfidence(p2, hypothesis.id);
    expect(assessment.level).toBe('unknown');
    expect(assessment.evidenceIds).toEqual([]);
  });

  it('calculates hypothesis confidence from supporting evidence', () => {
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
      type: 'measurement',
      content: 'Strong support',
      relevance: 'high',
      confidence: 'high',
      supportingHypothesisIds: [hypothesis.id],
    });

    const assessment = calculateConfidence(p4, {
      type: 'hypothesis',
      id: hypothesis.id,
    });
    expect(assessment.level).not.toBe('unknown');
    expect(assessment.evidenceIds).toHaveLength(1);
    expect(assessment.rationale).toContain('supporting');
  });

  it('lowers confidence with opposing evidence', () => {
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
      type: 'measurement',
      content: 'Support',
      relevance: 'high',
      confidence: 'high',
      supportingHypothesisIds: [hypothesis.id],
    });
    const { project: p5 } = addEvidence(p4, {
      sourceId: source.id,
      type: 'measurement',
      content: 'Oppose',
      relevance: 'high',
      confidence: 'high',
      opposingHypothesisIds: [hypothesis.id],
    });

    const withSupport = calculateHypothesisConfidence(p4, hypothesis.id);
    const withBoth = calculateHypothesisConfidence(p5, hypothesis.id);
    expect(withBoth.level).not.toBe('unknown');
    expect(withBoth.evidenceIds).toHaveLength(2);
    expect(withBoth.rationale).toContain('opposing');
    expect(withSupport.evidenceIds).toHaveLength(1);
  });

  it('calculates conclusion confidence from supporting evidence', () => {
    const project = createResearchProject({ title: 'Test' });
    const { project: p1, source } = addEvidenceSource(project, {
      title: 'S',
      sourceType: 'document',
    });
    const { project: p2, evidence } = addEvidence(p1, {
      sourceId: source.id,
      type: 'analysis',
      content: 'Analysis result',
      relevance: 'very_high',
      confidence: 'very_high',
    });
    const { project: p3, conclusion } = createConclusion(p2, {
      statement: 'Conclusion',
      supportingEvidenceIds: [evidence.id],
    });

    const assessment = calculateConclusionConfidence(p3, conclusion.id);
    expect(assessment.level).toBe('very_high');
    expect(assessment.evidenceIds).toEqual([evidence.id]);
  });

  it('always references evidence in assessment', () => {
    const project = createResearchProject({ title: 'Test' });
    const { project: p1, source } = addEvidenceSource(project, {
      title: 'S',
      sourceType: 'document',
    });
    const { project: p2, evidence } = addEvidence(p1, {
      sourceId: source.id,
      type: 'observation',
      content: 'Data',
    });
    const { project: p3, conclusion } = createConclusion(p2, {
      statement: 'C',
      supportingEvidenceIds: [evidence.id],
    });

    const assessment = calculateConfidence(p3, {
      type: 'conclusion',
      id: conclusion.id,
    });
    expect(assessment.evidenceIds.length).toBeGreaterThan(0);
  });
});

describe('weightToLevel', () => {
  it('maps weights to confidence levels', () => {
    expect(weightToLevel(0)).toBe('unknown');
    expect(weightToLevel(1)).toBe('very_low');
    expect(weightToLevel(3)).toBe('medium');
    expect(weightToLevel(5)).toBe('very_high');
  });
});
