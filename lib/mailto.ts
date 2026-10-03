/**
 * Builds a `mailto:` URL with an encoded subject and body.
 *
 * Temporary fallback for the Contact and Intake forms while no webhook is
 * connected (see lib/placeholders.ts) — submitting opens the visitor's email
 * client with the message pre-filled instead of posting anywhere.
 */
export function buildMailto(to: string, subject: string, body: string): string {
  const params = new URLSearchParams({ subject, body });
  // URLSearchParams encodes spaces as '+'. Some mail clients render a mailto
  // body's literal '+' instead of decoding it back to a space, so swap to the
  // unambiguous %20 form.
  return `mailto:${to}?${params.toString().replace(/\+/g, '%20')}`;
}
