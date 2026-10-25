import { PROJECTS, SKILL_GROUPS } from './portfolio.data';

describe('verified portfolio content', () => {
  it('keeps the four resume-backed projects addressable by unique slugs', () => {
    expect(PROJECTS).toHaveLength(4);
    expect(new Set(PROJECTS.map((project) => project.slug)).size).toBe(4);
    expect(PROJECTS.map((project) => project.title)).toEqual([
      'Alpha Insights', 'SERA AI', 'Kit Design', 'Career Goals',
    ]);
  });

  it('includes Angular as a frontend skill without adding it to project claims', () => {
    const frontend = SKILL_GROUPS.find((group) => group.title === 'Frontend engineering');
    expect(frontend?.skills).toContain('Angular');
    expect(PROJECTS.every((project) => !project.technologies.includes('Angular'))).toBe(true);
  });
});
