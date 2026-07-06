# research

The canonical research machine for the personal digital ecosystem.

**research** manages the lifecycle of investigation, evidence, hypotheses, experiments, conclusions, and confidence. It models research — it does not perform it automatically.

## What research is

research is a local-first TypeScript library that structures how investigations are planned, evidence is collected, hypotheses are tested, findings are recorded, and conclusions are drawn with explicit confidence.

It is **evidence-first**: every conclusion must trace back to supporting evidence, contradictory evidence is preserved, and unknowns remain unknown.

### Core entities

| Entity | Purpose |
|--------|---------|
| `ResearchProject` | Container for an investigation |
| `ResearchQuestion` | A question driving the investigation |
| `Hypothesis` | A testable proposition |
| `EvidenceSource` | Origin of evidence (document, person, dataset) |
| `Evidence` | A collected observation or datum |
| `Finding` | An intermediate synthesis from evidence |
| `Conclusion` | A final determination with traceability |
| `ConfidenceAssessment` | Confidence level backed by evidence references |

### Research status lifecycle

```
proposed → planning → investigating → collecting_evidence → analyzing → concluded → published → archived
```

## What research is not

research is **not**:

- A **search engine** — use `search` to find information
- An **AI assistant** — use `reasoning` for automated inference
- An **encyclopedia** — use `encyclopedia` for synthesized articles
- An **archive** — use `archives` for document preservation
- A **citation manager** — use `citations` for bibliographic references
- A **notebook** or **CMS**

research **models** research. It does not search the web, archive documents, generate articles, or perform AI reasoning.

## Relationship to other repositories

### Consumes

| Repository | Role |
|------------|------|
| `identity` | Actor and provenance attribution |
| `contracts` | Shared type contracts |
| `knowledge` | Structured knowledge references |
| `library` | Document and resource catalog |
| `search` | Discovery of relevant material |
| `memory` | Persistent recall across sessions |
| `reasoning` | Automated inference (external) |

### Produces

`ResearchProject`, `ResearchQuestion`, `Hypothesis`, `Evidence`, `Source`, `Finding`, `Conclusion`, `ConfidenceAssessment`

### Future integrations

`citations`, `encyclopedia`, `archives`, `publishing`, `qualification`, `workbench`

## research vs. related systems

| System | Focus | research relationship |
|--------|-------|----------------------|
| **research** | Investigation lifecycle, evidence, confidence | — |
| **reasoning** | Automated inference and logic | research consumes; does not replace |
| **search** | Finding information across sources | research consumes results as evidence sources |
| **encyclopedia** | Synthesized reference articles | research produces findings that may feed articles |
| **archives** | Long-term document preservation | research references archived sources |
| **library** | Resource catalog and access | research cites library items as sources |

## Example usage

```typescript
import {
  createResearchProject,
  createResearchQuestion,
  addHypothesis,
  addEvidenceSource,
  addEvidence,
  recordFinding,
  createConclusion,
  calculateConfidence,
  summarizeResearch,
  validateResearchProject,
} from 'research';

// Start a project
let project = createResearchProject({
  title: 'Impact of intermittent fasting on metabolic markers',
  description: 'Systematic investigation of published clinical data',
});

// Define the question
const { project: p1, question } = createResearchQuestion(project, {
  question: 'Does intermittent fasting improve HbA1c in adults with prediabetes?',
});
project = p1;

// Propose hypotheses
const { project: p2, hypothesis } = addHypothesis(project, question.id, {
  statement: '16:8 fasting reduces HbA1c by ≥0.3% over 12 weeks',
});
project = p2;

// Register a source and collect evidence
const { project: p3, source } = addEvidenceSource(project, {
  title: 'Barnosky et al. 2014 — Cell Metabolism',
  sourceType: 'peer_reviewed_article',
  uri: 'https://example.org/barnosky-2014',
  reliability: 'high',
});
project = p3;

const { project: p4, evidence } = addEvidence(project, {
  sourceId: source.id,
  type: 'measurement',
  content: 'HbA1c decreased 0.4% (p<0.05) in fasting group vs control',
  relevance: 'high',
  confidence: 'high',
  supportingHypothesisIds: [hypothesis.id],
});
project = p4;

// Record finding and conclusion
const { project: p5, finding } = recordFinding(project, {
  statement: 'Clinical trial shows statistically significant HbA1c reduction',
  evidenceIds: [evidence.id],
  confidence: 'high',
});
project = p5;

const { project: p6, conclusion } = createConclusion(project, {
  statement: 'Moderate evidence supports intermittent fasting for HbA1c improvement',
  supportingEvidenceIds: [evidence.id],
  findingIds: [finding.id],
  limitations: ['Single study; replication needed'],
  unknowns: ['Long-term adherence effects'],
});
project = p6;

// Assess confidence
const assessment = calculateConfidence(project, {
  type: 'conclusion',
  id: conclusion.id,
});

const summary = summarizeResearch(project);
const validation = validateResearchProject(project);
```

## Current limitations

- **No persistence** — projects exist in memory; serialization is the caller's responsibility
- **No identity integration** — `collectedBy` is a free-form string, not linked to `identity`
- **No contract validation** — does not validate against `contracts` schemas yet
- **Simple confidence model** — weighted aggregation, not Bayesian or statistical inference
- **No UI or server** — library only
- **No web search or document retrieval** — evidence must be added explicitly

## Development

```bash
npm install
npm test
npm run build
npm run typecheck
npm run lint
npm audit
```

## Documentation

See `docs/` for detailed model specifications:

- [RESEARCH_MODEL.md](docs/RESEARCH_MODEL.md)
- [QUESTION_MODEL.md](docs/QUESTION_MODEL.md)
- [HYPOTHESIS_MODEL.md](docs/HYPOTHESIS_MODEL.md)
- [EVIDENCE_MODEL.md](docs/EVIDENCE_MODEL.md)
- [SOURCE_MODEL.md](docs/SOURCE_MODEL.md)
- [CONCLUSION_MODEL.md](docs/CONCLUSION_MODEL.md)
- [CONFIDENCE_MODEL.md](docs/CONFIDENCE_MODEL.md)
- [NON_GOALS.md](docs/NON_GOALS.md)
- [DECISIONS.md](docs/DECISIONS.md)

## License

MIT
