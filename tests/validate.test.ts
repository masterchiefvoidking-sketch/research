import { describe, it, expect, beforeEach } from 'vitest';
import { createResearchProject, resetIdCounter } from '../src/project.js';
import { createResearchQuestion } from '../src/question.js';
import { addEvidenceSource } from '../src/source.js';
import { addEvidence } from '../src/evidence.js';
import { recordFinding } from '../src/finding.js';
import { createConclusion } from '../src/conclusion.js';
import { summarizeResearch, validateResearchProject } from '../src/validate.js';

describe('summarizeResearch', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('returns accurate counts', () => {
    const project = createResearchProject({
      title: 'Summary Test',
      status: 'investigating',
    });
    const { project: p1 } = createResearchQuestion(project, {
      question: 'Q1',
    });
    const { project: p2, source } = addEvidenceSource(p1, {
      title: 'S',
      sourceType: 'document',
    });
    const { project: p3, evidence } = addEvidence(p2, {
      sourceId: source.id,
      type: 'observation',
      content: 'Data',
    });
    const { project: p4 } = recordFinding(p3, {
      statement: 'Finding',
      evidenceIds: [evidence.id],
    });
    const { project: p5 } = createConclusion(p4, {
      statement: 'Conclusion',
      supportingEvidenceIds: [evidence.id],
    });

    const summary = summarizeResearch(p5);
    expect(summary.projectId).toBe(p5.id);
    expect(summary.title).toBe('Summary Test');
    expect(summary.status).toBe('investigating');
    expect(summary.questionCount).toBe(1);
    expect(summary.sourceCount).toBe(1);
    expect(summary.evidenceCount).toBe(1);
    expect(summary.findingCount).toBe(1);
    expect(summary.conclusionCount).toBe(1);
    expect(summary.openQuestions).toBe(1);
  });
});

describe('validateResearchProject', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('passes a valid complete project', () => {
    const project = createResearchProject({ title: 'Valid Project' });
    const { project: p1 } = createResearchQuestion(project, {
      question: 'Q',
    });
    const { project: p2, source } = addEvidenceSource(p1, {
      title: 'S',
      sourceType: 'document',
    });
    const { project: p3, evidence } = addEvidence(p2, {
      sourceId: source.id,
      type: 'observation',
      content: 'Data',
    });
    const { project: p4 } = recordFinding(p3, {
      statement: 'F',
      evidenceIds: [evidence.id],
    });
    const { project: p5 } = createConclusion(p4, {
      statement: 'C',
      supportingEvidenceIds: [evidence.id],
    });

    const result = validateResearchProject(p5);
    expect(result.valid).toBe(true);
    expect(result.issues).toHaveLength(0);
  });

  it('fails for missing title', () => {
    const project = createResearchProject({ title: '   ' });
    const result = validateResearchProject(project);
    expect(result.valid).toBe(false);
    expect(result.issues.some((i) => i.code === 'MISSING_TITLE')).toBe(true);
  });

  it('fails for no questions', () => {
    const project = createResearchProject({ title: 'No Questions' });
    const result = validateResearchProject(project);
    expect(result.valid).toBe(false);
    expect(result.issues.some((i) => i.code === 'NO_QUESTIONS')).toBe(true);
  });

  it('fails for concluded status without conclusions', () => {
    const project = createResearchProject({
      title: 'Incomplete',
      status: 'concluded',
    });
    const { project: p1 } = createResearchQuestion(project, { question: 'Q' });
    const result = validateResearchProject(p1);
    expect(result.valid).toBe(false);
    expect(
      result.issues.some((i) => i.code === 'CONCLUDED_WITHOUT_CONCLUSIONS'),
    ).toBe(true);
  });

  it('detects orphan evidence source references', () => {
    const project = createResearchProject({ title: 'Orphan' });
    const { project: p1 } = createResearchQuestion(project, { question: 'Q' });

    // Manually inject orphan evidence for validation testing
    const orphanProject = {
      ...p1,
      evidence: [
        {
          id: 'ev_orphan',
          sourceId: 'src_missing',
          type: 'observation' as const,
          collectedAt: new Date().toISOString(),
          relevance: 'medium' as const,
          confidence: 'medium' as const,
          traceability: { sourceId: 'src_missing' },
          supportingHypothesisIds: [],
          opposingHypothesisIds: [],
          content: 'orphan',
        },
      ],
    };

    const result = validateResearchProject(orphanProject);
    expect(result.valid).toBe(false);
    expect(result.issues.some((i) => i.code === 'ORPHAN_EVIDENCE')).toBe(true);
  });
});
