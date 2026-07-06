import { describe, it, expect, beforeEach } from 'vitest';
import { createResearchProject, resetIdCounter } from '../src/project.js';
import { addEvidenceSource } from '../src/source.js';
import { addEvidence } from '../src/evidence.js';
import { recordFinding } from '../src/finding.js';
import { createConclusion, findConclusion } from '../src/conclusion.js';

describe('createConclusion', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  function buildProjectWithFinding() {
    const project = createResearchProject({ title: 'Test' });
    const { project: p1, source } = addEvidenceSource(project, {
      title: 'Source',
      sourceType: 'document',
    });
    const { project: p2, evidence } = addEvidence(p1, {
      sourceId: source.id,
      type: 'experiment',
      content: 'Result data',
    });
    const { project: p3, finding } = recordFinding(p2, {
      statement: 'Intermediate finding',
      evidenceIds: [evidence.id],
    });
    return { project: p3, evidence, finding };
  }

  it('creates a conclusion with evidence traceability', () => {
    const { project, evidence, finding } = buildProjectWithFinding();
    const { project: updated, conclusion } = createConclusion(project, {
      statement: 'The hypothesis is supported by available evidence',
      supportingEvidenceIds: [evidence.id],
      findingIds: [finding.id],
      confidence: 'medium',
      limitations: ['Small sample'],
      unknowns: ['Long-term effects'],
    });

    expect(conclusion.id).toMatch(/^con_/);
    expect(conclusion.supportingEvidenceIds).toEqual([evidence.id]);
    expect(conclusion.findingIds).toEqual([finding.id]);
    expect(conclusion.limitations).toEqual(['Small sample']);
    expect(conclusion.unknowns).toEqual(['Long-term effects']);
    expect(updated.conclusions).toHaveLength(1);
  });

  it('rejects conclusion without evidence', () => {
    const project = createResearchProject({ title: 'Test' });
    expect(() =>
      createConclusion(project, {
        statement: 'Unsupported conclusion',
        supportingEvidenceIds: [],
      }),
    ).toThrow('at least one piece of evidence');
  });

  it('rejects conclusion with missing evidence reference', () => {
    const project = createResearchProject({ title: 'Test' });
    expect(() =>
      createConclusion(project, {
        statement: 'Bad reference',
        supportingEvidenceIds: ['missing'],
      }),
    ).toThrow('Evidence not found');
  });

  it('finds conclusion by id', () => {
    const { project, evidence } = buildProjectWithFinding();
    const { project: updated, conclusion } = createConclusion(project, {
      statement: 'Final answer',
      supportingEvidenceIds: [evidence.id],
    });
    expect(findConclusion(updated, conclusion.id)?.statement).toBe(
      'Final answer',
    );
  });
});
