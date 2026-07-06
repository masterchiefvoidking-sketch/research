# Conclusion Model

## Overview

A `Conclusion` is a final determination that must be traceable to supporting evidence. Conclusions may also reference findings as intermediate syntheses.

## Structure

```typescript
interface Conclusion {
  id: string;
  statement: string;
  supportingEvidenceIds: string[];
  findingIds: string[];
  confidence: ConfidenceLevel;
  createdAt: string;
  limitations?: string[];
  unknowns?: string[];
}
```

## Traceability

Every conclusion requires at least one `supportingEvidenceIds` entry. Validation fails if:

- No supporting evidence is referenced
- Referenced evidence does not exist in the project
- Referenced findings do not exist in the project

## Limitations and unknowns

- `limitations` — caveats on the conclusion (sample size, methodology, scope)
- `unknowns` — explicitly acknowledged gaps that remain unresolved

Unknowns remain unknown. Do not fill gaps with assumptions.

## Relationship to findings

Findings are optional intermediate steps. A conclusion can reference:

- Evidence directly via `supportingEvidenceIds`
- Findings via `findingIds` (which themselves reference evidence)

## Rules

- Conclusions without evidence are rejected at creation time
- Projects in `concluded`, `published`, or `archived` status should have at least one conclusion
- Confidence on conclusions is assessed separately via `calculateConfidence`

## API

- `createConclusion(project, input)` — create a traceable conclusion
- `findConclusion(project, conclusionId)` — look up by ID
- `calculateConfidence(project, { type: 'conclusion', id })` — assess from supporting evidence
