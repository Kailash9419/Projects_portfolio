/** Pure helpers that build contact links and messages. No network, no storage. */

export function whatsappLink(phoneE164: string, message: string): string {
  const digits = phoneE164.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export type Enquiry = {
  name?: string;
  business?: string;
  needs: string[];
  message?: string;
};

const clean = (v: string | undefined, max: number) => (v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

/** Join items as "A, B and C". */
export function joinList(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

/** Compose a friendly, readable enquiry message. */
export function composeEnquiry(e: Enquiry): string {
  const name = clean(e.name, 60);
  const business = clean(e.business, 80);
  const message = (e.message ?? '').trim().slice(0, 500);
  let intro = 'Hi DevLabs!';
  if (name && business) intro += ` I'm ${name} from ${business}.`;
  else if (name) intro += ` I'm ${name}.`;
  else if (business) intro += ` I'm writing from ${business}.`;
  const lines = [intro];
  lines.push(e.needs.length ? `I need: ${joinList(e.needs)}.` : "I'd like to talk about a project.");
  if (message) lines.push(message);
  return lines.join('\n');
}
