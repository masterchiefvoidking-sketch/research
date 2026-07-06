import { describe, it, expect, beforeEach } from 'vitest';
import {
  createResearchProject,
  resetIdCounter,
  touchProject,
} from '../src/project.js';

describe('createResearchProject', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('creates a project with proposed status by default', () => {
    const project = createResearchProject({ title: 'Test Project' });

    expect(project.id).toMatch(/^proj_/);
    expect(project.title).toBe('Test Project');
    expect(project.status).toBe('proposed');
    expect(project.questions).toEqual([]);
    expect(project.sources).toEqual([]);
    expect(project.evidence).toEqual([]);
    expect(project.findings).toEqual([]);
    expect(project.conclusions).toEqual([]);
    expect(project.createdAt).toBeDefined();
    expect(project.updatedAt).toBe(project.createdAt);
  });

  it('accepts optional description and status', () => {
    const project = createResearchProject({
      title: 'Active Study',
      description: 'A detailed study',
      status: 'investigating',
      metadata: { domain: 'health' },
    });

    expect(project.description).toBe('A detailed study');
    expect(project.status).toBe('investigating');
    expect(project.metadata).toEqual({ domain: 'health' });
  });

  it('updates timestamp on touch', () => {
    const project = createResearchProject({ title: 'Test' });
    const touched = touchProject(project);
    expect(touched.updatedAt).toBeDefined();
    expect(touched.id).toBe(project.id);
  });
});

describe('research project lifecycle', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it('supports full status progression', () => {
    const statuses = [
      'proposed',
      'planning',
      'investigating',
      'collecting_evidence',
      'analyzing',
      'concluded',
      'published',
      'archived',
    ] as const;

    for (const status of statuses) {
      const project = createResearchProject({
        title: `Project ${status}`,
        status,
      });
      expect(project.status).toBe(status);
    }
  });
});
