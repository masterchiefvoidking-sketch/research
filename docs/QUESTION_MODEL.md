# Question Model

## Overview

A `ResearchQuestion` defines what an investigation seeks to answer. Questions drive hypothesis formation and evidence collection.

## Structure

```typescript
interface ResearchQuestion {
  id: string;
  question: string;
  status: QuestionStatus;
  createdAt: string;
  hypotheses: Hypothesis[];
}
```

## Question status

| Status | Meaning |
|--------|---------|
| `open` | Not yet under active investigation |
| `investigating` | Currently being explored |
| `answered` | Sufficient evidence and conclusions exist |
| `deferred` | Set aside for later |

## Lifecycle

1. Question created when project is scoped
2. Hypotheses added to frame testable angles
3. Evidence collected to support or oppose hypotheses
4. Status updated as investigation progresses

## Rules

- A project should have at least one question
- Questions should be specific and falsifiable where possible
- Answering a question requires evidence-backed conclusions, not assumptions

## API

- `createResearchQuestion(project, input)` — add a question to a project
- `updateQuestionStatus(project, questionId, status)` — update question status
- `findQuestion(project, questionId)` — look up a question by ID
