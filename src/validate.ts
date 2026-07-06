import { countContradictoryEvidence } from './evidence.js';
import { countHypotheses } from './hypothesis.js';
import type { ResearchProject, ResearchSummary, ValidationIssue, ValidationResult } from './types.js';

/** Summarize a research project's current state. */
export function summarizeResearch(project: ResearchProject): ResearchSummary {
  const openQuestions = project.questions.filter(
    (q) => q.status === 'open' || q.status === 'investigating',
  ).length;

  return {
    projectId: project.id,
    title: project.title,
    status: project.status,
    questionCount: project.questions.length,
    hypothesisCount: countHypotheses(project),
    sourceCount: project.sources.length,
    evidenceCount: project.evidence.length,
    findingCount: project.findings.length,
    conclusionCount: project.conclusions.length,
    openQuestions,
    contradictions: countContradictoryEvidence(project),
  };
}

/** Validate a research project for structural and traceability integrity. */
export function validateResearchProject(
  project: ResearchProject,
): ValidationResult {
  const issues: ValidationIssue[] = [];

  if (!project.title.trim()) {
    issues.push({
      code: 'MISSING_TITLE',
      message: 'Research project must have a title',
      path: 'title',
    });
  }

  if (project.questions.length === 0) {
    issues.push({
      code: 'NO_QUESTIONS',
      message: 'Research project has no questions',
      path: 'questions',
    });
  }

  for (const evidence of project.evidence) {
    const sourceExists = project.sources.some(
      (s) => s.id === evidence.sourceId,
    );
    if (!sourceExists) {
      issues.push({
        code: 'ORPHAN_EVIDENCE',
        message: `Evidence ${evidence.id} references missing source ${evidence.sourceId}`,
        path: `evidence.${evidence.id}.sourceId`,
      });
    }

    if (evidence.traceability.sourceId !== evidence.sourceId) {
      issues.push({
        code: 'TRACEABILITY_MISMATCH',
        message: `Evidence ${evidence.id} traceability sourceId does not match sourceId`,
        path: `evidence.${evidence.id}.traceability`,
      });
    }
  }

  for (const finding of project.findings) {
    for (const evidenceId of finding.evidenceIds) {
      const exists = project.evidence.some((e) => e.id === evidenceId);
      if (!exists) {
        issues.push({
          code: 'ORPHAN_FINDING_EVIDENCE',
          message: `Finding ${finding.id} references missing evidence ${evidenceId}`,
          path: `findings.${finding.id}.evidenceIds`,
        });
      }
    }
  }

  for (const conclusion of project.conclusions) {
    if (conclusion.supportingEvidenceIds.length === 0) {
      issues.push({
        code: 'CONCLUSION_NO_EVIDENCE',
        message: `Conclusion ${conclusion.id} has no supporting evidence`,
        path: `conclusions.${conclusion.id}.supportingEvidenceIds`,
      });
    }

    for (const evidenceId of conclusion.supportingEvidenceIds) {
      const exists = project.evidence.some((e) => e.id === evidenceId);
      if (!exists) {
        issues.push({
          code: 'ORPHAN_CONCLUSION_EVIDENCE',
          message: `Conclusion ${conclusion.id} references missing evidence ${evidenceId}`,
          path: `conclusions.${conclusion.id}.supportingEvidenceIds`,
        });
      }
    }

    for (const findingId of conclusion.findingIds) {
      const exists = project.findings.some((f) => f.id === findingId);
      if (!exists) {
        issues.push({
          code: 'ORPHAN_CONCLUSION_FINDING',
          message: `Conclusion ${conclusion.id} references missing finding ${findingId}`,
          path: `conclusions.${conclusion.id}.findingIds`,
        });
      }
    }
  }

  const hasConcludedWithoutConclusions =
    (project.status === 'concluded' ||
      project.status === 'published' ||
      project.status === 'archived') &&
    project.conclusions.length === 0;

  if (hasConcludedWithoutConclusions) {
    issues.push({
      code: 'CONCLUDED_WITHOUT_CONCLUSIONS',
      message: `Project in ${project.status} status has no conclusions`,
      path: 'conclusions',
    });
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}
