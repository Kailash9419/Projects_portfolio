import { composeEnquiry, mailtoLink, whatsappLink } from '../lib/whatsapp';

type Config = { phone: string; email: string; subject: string };

/**
 * Contact composer: keeps the WhatsApp / email links and the preview bubble in sync
 * with the visitor's choices. Nothing is sent or stored by the site itself.
 */
export function initComposer(root: HTMLElement): () => void {
  let cfg: Config;
  try {
    cfg = JSON.parse(root.dataset.config ?? '') as Config;
  } catch {
    return () => {};
  }
  const wa = root.querySelector<HTMLAnchorElement>('[data-wa]');
  const mail = root.querySelector<HTMLAnchorElement>('[data-mail]');
  const preview = root.querySelector<HTMLElement>('[data-preview]');
  const field = (n: string) => root.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${n}"]`)?.value;
  if (!wa || !mail || !preview) return () => {};

  const update = () => {
    const needs = Array.from(root.querySelectorAll<HTMLInputElement>('input[name="need"]:checked')).map((i) => i.value);
    const text = composeEnquiry({ name: field('name'), business: field('business'), needs, message: field('message') });
    preview.textContent = text;
    wa.href = whatsappLink(cfg.phone, text);
    mail.href = mailtoLink(cfg.email, cfg.subject, text);
  };

  root.addEventListener('input', update);
  root.addEventListener('change', update);
  update();
  return () => {
    root.removeEventListener('input', update);
    root.removeEventListener('change', update);
  };
}
