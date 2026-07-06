# Architecture Decisions

## ADR-001: Evidence-first design

**Decision:** Every conclusion must reference supporting evidence. Creation APIs reject conclusions without evidence.

**Rationale:** Prevents untraceable assertions. Aligns with the mission of evidence-first research.

## ADR-002: Confidence separate from truth

**Decision:** Use `ConfidenceLevel` for assessments without implying correctness.

**Rationale:** A well-supported but wrong conclusion is possible. Confidence tracks evidentiary strength, not factual accuracy.

## ADR-003: Preserve contradictory evidence

**Decision:** Evidence can simultaneously support and oppose hypotheses. No deletion of opposing records.

**Rationale:** Contradictions are informative. Hiding them inflates confidence artificially.

## ADR-004: Immutable-style mutations

**Decision:** All mutation functions return new project objects rather than modifying in place.

**Rationale:** Enables predictable state management, easier testing, and future serialization snapshots.

## ADR-005: Local-first, no persistence

**Decision:** v0.1 has no built-in storage. Projects are plain objects.

**Rationale:** Persistence strategy depends on `memory` and host application. Keeps the library focused on modeling.

## ADR-006: No UI or server

**Decision:** Library-only TypeScript package.

**Rationale:** UI belongs in `workbench` (future). Server deployment is a host concern.

## ADR-007: Simple confidence aggregation

**Decision:** Weighted average of evidence confidence × relevance for v0.1.

**Rationale:** Sufficient for baseline. Bayesian or statistical models can be added later without breaking the API.

## ADR-008: Free-form source types

**Decision:** `sourceType` is a string, not an enum.

**Rationale:** Source taxonomy will evolve. Strict enums would require frequent breaking changes.

## ADR-009: Unknowns remain unknown

**Decision:** `unknowns` field on conclusions; `unknown` confidence level; no auto-inference.

**Rationale:** Explicit gaps are more valuable than filled-in assumptions.

## ADR-010: Flat project structure

**Decision:** All entities nested under `ResearchProject` rather than separate stores.

**Rationale:** Simplifies validation, summarization, and local-first usage. Cross-project queries are out of scope for v0.1.
