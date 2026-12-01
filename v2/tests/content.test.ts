import { describe, expect, it } from 'vitest';
import { contactPage, home, nav } from '../src/content/site';

describe('site structure', () => {
  it('has exactly three pages in the nav', () => {
    expect(nav.map((n) => n.href)).toEqual(['/', '/work/', '/contact/']);
  });
  it('keeps headline copy short', () => {
    expect(home.hero.title.join(' ').split(' ').length).toBeLessThanOrEqual(8);
    expect(contactPage.title.split(' ').length).toBeLessThanOrEqual(5);
  });
  it('answers every FAQ', () => {
    for (const f of contactPage.faq) expect(f.a.length).toBeGreaterThan(20);
  });
});
