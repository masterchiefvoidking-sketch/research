# Research Model

## Overview

A `ResearchProject` is the top-level container for an investigation. It holds questions, sources, evidence, findings, and conclusions as the project moves through its lifecycle.

## Research status

| Status | Meaning |
|--------|---------|
| `proposed` | Idea registered, not yet planned |
| `planning` | Scope and questions being defined |
| `investigating` | Active investigation underway |
| `collecting_evidence` | Focused on gathering evidence |
| `analyzing` | Evidence being evaluated and synthesized |
| `concluded` | Investigation complete with conclusions |
| `published` | Findings shared externally |
| `archived` | Closed and retained for reference |

## Structure

```typescript
interface ResearchProject {
  id: string;
  title: string;
  description?: string;
  status: ResearchStatus;
  createdAt: string;
  updatedAt: string;
  questions: ResearchQuestion[];
  sources: EvidenceSource[];
  evidence: Evidence[];
  findings: Finding[];
  conclusions: Conclusion[];
  metadata?: Record<string, unknown>;
}
```

## Separation of concerns

Research strictly separates:

1. **Observations** — raw perceptions (captured as evidence content)
2. **Evidence** — structured records with source and confidence
3. **Hypotheses** — testable propositions
4. **Findings** — intermediate syntheses from evidence
5. **Conclusions** — final determinations
6. **Recommendations** — out of scope for v0.1 (future extension)

## Rules

- Unknowns remain unknown — do not infer conclusions without evidence
- Contradictory evidence must be preserved, not discarded
- Every conclusion must trace back to supporting evidence
- Confidence is separate from truth

## API

- `createResearchProject(input)` — create a new project
- `summarizeResearch(project)` — get counts and status summary
- `validateResearchProject(project)` — check structural integrity
