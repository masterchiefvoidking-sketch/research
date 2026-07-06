# Baseline Result

**Repository:** research  
**Version:** 0.1.0  
**Date:** 2026-07-06  
**Branch:** cursor/research-knowledge-machine-deb2

## What Was Built

A local-first TypeScript library that models the research lifecycle for the personal digital ecosystem.

### Source modules (`src/`)

| Module | Responsibility |
|--------|----------------|
| `types.ts` | Core type definitions and confidence weights |
| `project.ts` | `createResearchProject()`, ID generation |
| `question.ts` | `createResearchQuestion()`, question status updates |
| `hypothesis.ts` | `addHypothesis()`, hypothesis lookup and counting |
| `source.ts` | `addEvidenceSource()`, source lookup |
| `evidence.ts` | `addEvidence()`, supporting/opposing evidence queries |
| `finding.ts` | `recordFinding()`, finding lookup |
| `conclusion.ts` | `createConclusion()`, conclusion lookup |
| `confidence.ts` | `calculateConfidence()`, weighted aggregation |
| `validate.ts` | `validateResearchProject()`, `summarizeResearch()` |
| `index.ts` | Public API exports |

### Core entities

- `ResearchProject` — investigation container with status lifecycle
- `ResearchQuestion` — driving questions with hypothesis nesting
- `Hypothesis` — testable propositions
- `EvidenceSource` — provenance anchors
- `Evidence` — structured evidence with traceability, relevance, confidence, and hypothesis linkage
- `Finding` — intermediate syntheses from evidence
- `Conclusion` — final determinations with evidence traceability
- `ConfidenceAssessment` — evidence-referenced confidence levels

### Research status lifecycle

`proposed` → `planning` → `investigating` → `collecting_evidence` → `analyzing` → `concluded` → `published` → `archived`

### Documentation (`docs/`)

- `RESEARCH_MODEL.md` — project model and separation of concerns
- `QUESTION_MODEL.md` — question lifecycle
- `HYPOTHESIS_MODEL.md` — hypothesis and evidence linkage
- `EVIDENCE_MODEL.md` — evidence-first requirements
- `SOURCE_MODEL.md` — source provenance
- `CONCLUSION_MODEL.md` — traceable conclusions
- `CONFIDENCE_MODEL.md` — confidence separate from truth
- `NON_GOALS.md` — explicit exclusions
- `DECISIONS.md` — architecture decision records

### Tests (`tests/`)

9 test files, 39 tests covering:

- Research project lifecycle and status progression
- Question creation and status transitions
- Hypothesis creation and lookup
- Evidence collection with supporting/opposing links
- Source tracking
- Finding creation with evidence references
- Conclusion generation with traceability enforcement
- Confidence calculation for hypotheses and conclusions
- Project validation and summarization

## Exact Verification Results

```
> npm install
added 154 packages, and audited 155 packages
found 0 vulnerabilities

> npm test
Test Files  9 passed (9)
     Tests  39 passed (39)
  Duration  574ms

> npm run build
> tsc
(exit 0)

> npm run typecheck
> tsc --noEmit
(exit 0)

> npm run lint
> eslint src tests
(exit 0, 0 errors)

> npm audit
found 0 vulnerabilities
```

All quality bar checks pass.

## Known Limitations

1. **No persistence** — projects are in-memory plain objects; serialization is the caller's responsibility
2. **No identity integration** — `collectedBy` is a free-form string, not linked to the `identity` repository
3. **No contract validation** — does not validate against `contracts` schemas
4. **Simple confidence model** — weighted aggregation only; not Bayesian or statistical
5. **No cross-project queries** — all entities nested under a single `ResearchProject`
6. **No recommendations entity** — recommendations mentioned in research rules but not yet modeled
7. **No status transition enforcement** — project status can be set to any value without validating prerequisites
8. **No experiment entity** — experiments referenced in ecosystem but not separately modeled in v0.1

## Intentionally Excluded

| Capability | Delegated to |
|------------|-------------|
| Web search | `search` |
| Document archiving | `archives` |
| Encyclopedia articles | `encyclopedia` |
| AI reasoning / inference | `reasoning` |
| Citation management | `citations` |
| Document catalog | `library` |
| Persistent memory | `memory` |
| Identity / provenance | `identity` |
| Publishing pipeline | `publishing` |
| UI / workbench | `workbench` |
| Schema contracts | `contracts` (future integration) |
| Qualification / peer review | `qualification` (future) |

research models research. It does not search, archive, reason, or publish.

## Next Recommended Knowledge Machine

**citations** — bibliographic reference and citation management.

Rationale: research already produces `EvidenceSource` records with titles, URIs, and source types. The natural next step is a dedicated machine that:

- Resolves DOIs and bibliographic metadata
- Formats citations in standard styles (APA, MLA, Chicago)
- Links research sources to library catalog entries
- Provides the bibliographic layer that research deliberately omits

After citations, **workbench** would provide the UI layer to orchestrate research, search, library, and reasoning workflows across the ecosystem.
