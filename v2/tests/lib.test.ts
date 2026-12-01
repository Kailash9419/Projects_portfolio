import { describe, expect, it } from 'vitest';
import { composeEnquiry, joinList, mailtoLink, whatsappLink } from '../src/lib/whatsapp';

describe('contact links', () => {
  it('builds wa.me links with encoded text', () => {
    expect(whatsappLink('+91 81685 46173', 'Hi & bye')).toBe('https://wa.me/918168546173?text=Hi%20%26%20bye');
  });
  it('builds mailto links', () => {
    expect(mailtoLink('a@b.c', 'S', 'B b')).toBe('mailto:a@b.c?subject=S&body=B%20b');
  });
});

describe('joinList', () => {
  it('joins naturally', () => {
    expect(joinList([])).toBe('');
    expect(joinList(['A'])).toBe('A');
    expect(joinList(['A', 'B'])).toBe('A and B');
    expect(joinList(['A', 'B', 'C'])).toBe('A, B and C');
  });
});

describe('composeEnquiry', () => {
  it('has a sensible default', () => {
    expect(composeEnquiry({ needs: [] })).toBe("Hi DevLabs!\nI'd like to talk about a project.");
  });
  it('includes name, business, needs and message', () => {
    expect(
      composeEnquiry({ name: ' Asha ', business: 'Asha Bakes', needs: ['Website', 'Online store'], message: 'Need it by Diwali' }),
    ).toBe("Hi DevLabs! I'm Asha from Asha Bakes.\nI need: Website and Online store.\nNeed it by Diwali");
  });
  it('handles business without name', () => {
    expect(composeEnquiry({ business: 'Kumaon Treks', needs: ['Bookings'] })).toBe("Hi DevLabs! I'm writing from Kumaon Treks.\nI need: Bookings.");
  });
  it('caps long input', () => {
    const msg = composeEnquiry({ name: 'x'.repeat(200), needs: [], message: 'y'.repeat(2000) });
    expect(msg.length).toBeLessThan(700);
  });
});
