# Evidence Model

## Overview

`Evidence` is the core unit of an evidence-first research system. Every evidence record captures what was observed, where it came from, how relevant and confident we are, and which hypotheses it bears on.

## Required fields

Every evidence record includes:

| Field | Purpose |
|-------|---------|
| `source` | Reference to an `EvidenceSource` via `sourceId` |
| `type` | Category of evidence (observation, document, experiment, etc.) |
| `collectedAt` | ISO timestamp of collection |
| `relevance` | How relevant to the investigation (`ConfidenceLevel`) |
| `confidence` | Confidence in this evidence (`ConfidenceLevel`) |
| `traceability` | Provenance chain back to source |
| `supportingHypothesisIds` | Hypotheses this evidence supports |
| `opposingHypothesisIds` | Hypotheses this evidence opposes |

## Evidence types

- `observation` — direct observation
- `document` — extracted from a document
- `experiment` — result of a controlled experiment
- `interview` — statement from an interview
- `measurement` — quantitative measurement
- `analysis` — result of analysis
- `other` — other category

## Traceability

```typescript
interface Traceability {
  sourceId: string;
  collectedBy?: string;
  notes?: string;
  references?: string[];
}
```

`traceability.sourceId` must match `evidence.sourceId`.

## Rules

- Evidence without a source is invalid
- Contradictory evidence must be preserved — never delete opposing records
- Confidence on evidence is separate from confidence on conclusions
- Unknown confidence (`unknown`) is valid when assessment is not yet possible

## API

- `addEvidence(project, input)` — add evidence (requires existing source)
- `findEvidence(project, evidenceId)` — look up by ID
- `getSupportingEvidence(project, hypothesisId)` — filter by supporting link
- `getOpposingEvidence(project, hypothesisId)` — filter by opposing link
- `countContradictoryEvidence(project)` — count evidence supporting and opposing
