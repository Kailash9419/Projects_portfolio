import { describe, expect, it } from 'vitest';
import { contactPage, footer, home, nav } from '../src/content/site';
import { services } from '../src/content/services';
import { projects } from '../src/content/projects';

describe('site structure', () => {
  it('has the four main pages in the nav', () => {
    expect(nav.map((n) => n.href)).toEqual(['/', '/services/', '/work/', '/contact/']);
  });
  it('keeps headline copy short', () => {
    expect(home.hero.title.join(' ').split(' ').length).toBeLessThanOrEqual(8);
    expect(contactPage.title.split(' ').length).toBeLessThanOrEqual(5);
  });
  it('answers every FAQ', () => {
    for (const f of contactPage.faq) expect(f.a.length).toBeGreaterThan(20);
  });
});

describe('links never lead nowhere', () => {
  const pages = ['/', '/services/', '/work/', '/contact/', '/privacy/'];
  const anchors: Record<string, string[]> = {
    '/services/': services.map((x) => x.id),
    '/': ['how-it-works'],
    '/contact/': ['faq'],
  };
  it('footer links point at real pages and sections', () => {
    for (const l of footer.groups.flatMap((g) => g.links)) {
      const [path, hash] = l.href.split('#');
      expect(pages).toContain(path);
      if (hash) expect(anchors[path!] ?? []).toContain(hash);
    }
  });
  it('services only reference real projects', () => {
    const slugs = projects.map((p) => p.slug);
    for (const x of services) {
      for (const s of x.seenIn) expect(slugs).toContain(s);
      if (x.visual.kind === 'project') expect(slugs).toContain(x.visual.slug);
    }
  });
});
