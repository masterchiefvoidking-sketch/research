# Confidence Model

## Overview

Confidence represents how strongly evidence supports a hypothesis or conclusion. **Confidence is separate from truth** — high confidence does not mean correct, and low confidence does not mean wrong.

## Confidence levels

| Level | Meaning |
|-------|---------|
| `very_low` | Minimal evidentiary support |
| `low` | Weak support |
| `medium` | Moderate support |
| `high` | Strong support |
| `very_high` | Very strong support |
| `unknown` | Cannot assess yet |

## ConfidenceAssessment

```typescript
interface ConfidenceAssessment {
  level: ConfidenceLevel;
  evidenceIds: string[];
  rationale: string;
  assessedAt: string;
}
```

**Confidence must always reference evidence.** An assessment with no `evidenceIds` returns `unknown`.

## Aggregation

### Hypothesis confidence

Calculated from supporting and opposing evidence linked to the hypothesis:

- Supporting evidence increases confidence (weighted by evidence confidence × relevance)
- Opposing evidence decreases confidence (at 50% weight)
- Result normalized across total linked evidence

### Conclusion confidence

Calculated from supporting evidence referenced by the conclusion:

- Average of (evidence confidence × relevance) across supporting evidence
- Mapped to a confidence level

## Rules

- Never assign confidence without evidence references
- `unknown` is the correct level when no evidence exists
- Confidence on evidence, sources, hypotheses, findings, and conclusions are independent assessments
- Contradictory evidence lowers hypothesis confidence rather than being ignored

## API

- `calculateConfidence(project, target)` — assess hypothesis or conclusion
- `calculateHypothesisConfidence(project, hypothesisId)` — hypothesis-specific
- `calculateConclusionConfidence(project, conclusionId)` — conclusion-specific
- `weightToLevel(weight)` — convert numeric weight to level
