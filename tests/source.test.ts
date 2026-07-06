import { describe, it, expect, beforeEach } from 'vitest';
import { createResearchProject, resetIdCounter } from '../src/project.js';
import { addEvidenceSource, findSource } from '../src/source.js';

describe('addEvidenceSource', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('registers a source on the project', () => {
    const project = createResearchProject({ title: 'Test' });
    const { project: updated, source } = addEvidenceSource(project, {
      title: 'Smith et al. 2020',
      sourceType: 'peer_reviewed_article',
      uri: 'https://example.org/paper',
      reliability: 'high',
      description: 'A landmark study',
    });

    expect(source.id).toMatch(/^src_/);
    expect(source.title).toBe('Smith et al. 2020');
    expect(source.sourceType).toBe('peer_reviewed_article');
    expect(source.reliability).toBe('high');
    expect(source.accessedAt).toBeDefined();
    expect(updated.sources).toHaveLength(1);
  });

  it('finds source by id', () => {
    const project = createResearchProject({ title: 'Test' });
    const { project: updated, source } = addEvidenceSource(project, {
      title: 'Dataset A',
      sourceType: 'dataset',
    });

    const found = findSource(updated, source.id);
    expect(found?.title).toBe('Dataset A');
  });
});

describe('source tracking', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('tracks multiple sources independently', () => {
    const project = createResearchProject({ title: 'Test' });
    const { project: p1, source: s1 } = addEvidenceSource(project, {
      title: 'Source 1',
      sourceType: 'book',
    });
    const { project: p2, source: s2 } = addEvidenceSource(p1, {
      title: 'Source 2',
      sourceType: 'website',
    });

    expect(p2.sources).toHaveLength(2);
    expect(s1.id).not.toBe(s2.id);
  });
});
