import { describe, expect, it } from 'vitest';
import { certifications, certificationCategories } from './certifications';
import { projects } from './projects';
import { skillCategories } from './skills';
import { blogPosts } from './blog';

/**
 * Content integrity.
 *
 * These assertions encode the accuracy rules the portfolio promises: ten
 * distinct certifications, no fabricated credentials, honest project statuses
 * and no invented articles.
 */
describe('certifications', () => {
  it('lists exactly ten certifications', () => {
    expect(certifications).toHaveLength(10);
  });

  it('keeps every certification distinct', () => {
    expect(new Set(certifications.map((item) => item.id)).size).toBe(10);
    expect(new Set(certifications.map((item) => item.name)).size).toBe(10);
  });

  it('assigns every certification to a declared category', () => {
    const categoryIds = new Set(certificationCategories.map((category) => category.id));
    for (const certification of certifications) {
      expect(categoryIds.has(certification.category)).toBe(true);
    }
  });

  it('never ships a fabricated credential URL or image', () => {
    for (const certification of certifications) {
      if (certification.credentialUrl !== undefined) {
        expect(certification.credentialUrl).toMatch(/^https:\/\//u);
      }
      if (certification.imageUrl !== undefined) {
        expect(certification.imageUrl).toMatch(/^\/certificates\//u);
      }
    }
  });

  it('issues every certification from Temenos', () => {
    for (const certification of certifications) {
      expect(certification.issuer).toBe('Temenos');
    }
  });
});

describe('projects', () => {
  it('gives every project a unique slug', () => {
    expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length);
  });

  it('declares a status for every project', () => {
    for (const project of projects) {
      expect(['completed', 'in-progress', 'planned', 'learning']).toContain(project.status);
    }
  });

  it('describes every project with at least one case study section', () => {
    for (const project of projects) {
      expect(project.caseStudy?.length ?? 0).toBeGreaterThan(0);
    }
  });

  it('never claims completion for a project whose case study says otherwise', () => {
    for (const project of projects.filter((item) => item.status === 'completed')) {
      const text = (project.caseStudy ?? [])
        .flatMap((section) => section.body)
        .join(' ')
        .toLowerCase();
      expect(text).not.toContain('not deployed, and not in use');
    }
  });
});

describe('skills', () => {
  it('labels every skill with an experience level', () => {
    for (const category of skillCategories) {
      expect(category.skills.length).toBeGreaterThan(0);
      for (const skill of category.skills) {
        expect(['production', 'hands-on', 'exposure', 'learning']).toContain(skill.level);
      }
    }
  });

  it('never lists the same technology twice in one category', () => {
    for (const category of skillCategories) {
      const names = category.skills.map((skill) => skill.name);
      expect(new Set(names).size).toBe(names.length);
    }
  });
});

describe('blog', () => {
  it('publishes no fabricated articles', () => {
    expect(blogPosts).toHaveLength(0);
  });
});
