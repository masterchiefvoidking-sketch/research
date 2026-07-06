# Hypothesis Model

## Overview

A `Hypothesis` is a testable proposition linked to a research question. Evidence can support or oppose hypotheses without deleting contradictory records.

## Structure

```typescript
interface Hypothesis {
  id: string;
  statement: string;
  status: HypothesisStatus;
  createdAt: string;
  confidence?: ConfidenceLevel;
  notes?: string;
}
```

## Hypothesis status

| Status | Meaning |
|--------|---------|
| `proposed` | Stated but not yet tested |
| `testing` | Under active evaluation |
| `supported` | Evidence predominantly supports |
| `refuted` | Evidence predominantly refutes |
| `inconclusive` | Insufficient or conflicting evidence |

## Evidence linkage

Evidence records link to hypotheses via:

- `supportingHypothesisIds` — evidence that supports the hypothesis
- `opposingHypothesisIds` — evidence that contradicts the hypothesis

Both arrays can be populated on the same evidence record when it bears on multiple hypotheses.

## Rules

- Hypotheses must be falsifiable where possible
- Status changes should follow evidence, not precede it
- Contradictory evidence is preserved — refutation does not delete supporting evidence

## API

- `addHypothesis(project, questionId, input)` — add a hypothesis to a question
- `findHypothesis(project, hypothesisId)` — look up across all questions
- `calculateConfidence(project, { type: 'hypothesis', id })` — assess confidence from evidence
