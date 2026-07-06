import { describe, it, expect, beforeEach } from 'vitest';
import { createResearchProject, resetIdCounter } from '../src/project.js';
import { addEvidenceSource } from '../src/source.js';
import { addEvidence } from '../src/evidence.js';
import { findFinding, recordFinding } from '../src/finding.js';

describe('recordFinding', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  function buildProjectWithEvidence() {
    const project = createResearchProject({ title: 'Test' });
    const { project: p1, source } = addEvidenceSource(project, {
      title: 'Source',
      sourceType: 'document',
    });
    const { project: p2, evidence } = addEvidence(p1, {
      sourceId: source.id,
      type: 'observation',
      content: 'Key observation',
      confidence: 'high',
    });
    return { project: p2, evidence };
  }

  it('records a finding from evidence', () => {
    const { project, evidence } = buildProjectWithEvidence();
    const { project: updated, finding } = recordFinding(project, {
      statement: 'The observation confirms the expected pattern',
      evidenceIds: [evidence.id],
      confidence: 'high',
      notes: 'Based on single study',
    });

    expect(finding.id).toMatch(/^find_/);
    expect(finding.statement).toBe(
      'The observation confirms the expected pattern',
    );
    expect(finding.evidenceIds).toEqual([evidence.id]);
    expect(finding.confidence).toBe('high');
    expect(updated.findings).toHaveLength(1);
  });

  it('throws for missing evidence', () => {
    const project = createResearchProject({ title: 'Test' });
    expect(() =>
      recordFinding(project, {
        statement: 'Invalid finding',
        evidenceIds: ['missing'],
      }),
    ).toThrow('Evidence not found');
  });

  it('finds finding by id', () => {
    const { project, evidence } = buildProjectWithEvidence();
    const { project: updated, finding } = recordFinding(project, {
      statement: 'Finding',
      evidenceIds: [evidence.id],
    });
    expect(findFinding(updated, finding.id)?.statement).toBe('Finding');
  });
});
