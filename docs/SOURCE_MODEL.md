# Source Model

## Overview

An `EvidenceSource` represents the origin of evidence — a document, dataset, person, institution, or other provenance anchor.

## Structure

```typescript
interface EvidenceSource {
  id: string;
  title: string;
  description?: string;
  uri?: string;
  sourceType: string;
  reliability?: ConfidenceLevel;
  accessedAt?: string;
  metadata?: Record<string, unknown>;
}
```

## Source types

`sourceType` is a free-form string. Common values:

- `peer_reviewed_article`
- `preprint`
- `book`
- `dataset`
- `interview`
- `website`
- `internal_document`
- `experiment_log`

## Reliability

`reliability` uses the same `ConfidenceLevel` scale as evidence confidence. It reflects trust in the source itself, not in any specific claim extracted from it.

## Relationship to library and archives

In future integrations:

- `library` provides cataloged resources that become sources
- `archives` provides preserved documents referenced by URI
- `citations` provides bibliographic metadata

For v0.1, sources are self-contained records added directly to the project.

## Rules

- Every evidence record must reference an existing source
- Sources should be registered before evidence is collected
- `accessedAt` defaults to creation time if not provided

## API

- `addEvidenceSource(project, input)` — register a source
- `findSource(project, sourceId)` — look up by ID
