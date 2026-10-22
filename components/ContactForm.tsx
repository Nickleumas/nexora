'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { PLACEHOLDERS, whatsappUrl } from '@/lib/placeholders';
import { isValidEmail, isValidPhone } from '@/lib/validation';
import { bodyFont, headlineFont } from '@/lib/typography';
import Arrow from './Arrow';

type Status = 'idle' | 'submitting' | 'success' | 'error';
type FieldId = 'name' | 'email' | 'phone' | 'message';
type FieldError = 'required' | 'email' | 'phone';

// Mirrors components/IntakeForm.tsx's own guard — Enter in a single-line
// input should never submit the form early; a textarea still gets a normal
// line break (this handler is only attached to the three single-line inputs).
const preventEnterSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
    e.preventDefault();
  }
};

function validate(values: Record<FieldId, string>): Partial<Record<FieldId, FieldError>> {
  const errors: Partial<Record<FieldId, FieldError>> = {};
  for (const id of ['name', 'email', 'phone', 'message'] as const) {
    if (!values[id]) {
      errors[id] = 'required';
    }
  }
  if (values.email && !errors.email && !isValidEmail(values.email)) {
    errors.email = 'email';
  }
  if (values.phone && !errors.phone && !isValidPhone(values.phone)) {
    errors.phone = 'phone';
  }
  return errors;
}

/**
 * Contact form. Submissions POST as JSON to its own n8n webhook
 * (`PLACEHOLDERS.formWebhookUrl`) — separate from the Intake form's
 * webhook (`PLACEHOLDERS.beforeYouCallWebhookUrl`).
 */
export default function ContactForm() {
  const t = useTranslations('contact.form');
  const locale = useLocale();
  const headline = headlineFont(locale);
  const body = bodyFont(locale);

  const [errors, setErrors] = useState<Partial<Record<FieldId, FieldError>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const isSubmitting = status === 'submitting';
  const hasErrors = Object.keys(errors).length > 0;

  const clearError = (id: FieldId) =>
    setErrors((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });

  const submit = async (values: Record<FieldId, string>, form: HTMLFormElement) => {
    setStatus('submitting');
    try {
      const res = await fetch(PLACEHOLDERS.formWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          subject: t('subjectLine'),
          locale,
          source: 'nexora-contact-form',
          submittedAt: new Date().toISOString()
        })
      });
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      setStatus('success');
      // Inputs are uncontrolled (see render below), so clear them the native
      // way — resets every field back to its defaultValue ('').
      form.reset();
    } catch {
      // Never silent, and never lose what the visitor typed: the form is
      // never reset here, so everything stays on screen with a retry option.
      setStatus('error');
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Read straight from the DOM before validating, so autofilled values
    // that never reached React state (a real browser quirk, not just a
    // hypothetical) are still caught.
    const form = e.currentTarget;
    const read = (id: FieldId) =>
      (form.elements.namedItem(id) as HTMLInputElement | HTMLTextAreaElement | null)
        ?.value.trim() ?? '';
    const values: Record<FieldId, string> = {
      name: read('name'),
      email: read('email'),
      phone: read('phone'),
      message: read('message')
    };

    const found = validate(values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      const firstId = (['name', 'email', 'phone', 'message'] as const).find(
        (id) => found[id]
      );
      (form.elements.namedItem(firstId ?? '') as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    void submit(values, form);
  };

  const inputClass = (hasError: boolean) =>
    `${body} w-full border-0 border-b bg-transparent px-0 py-3 text-[15px] text-ink placeholder:text-ink-soft/40 focus:border-clay focus:outline-none focus:ring-0 disabled:opacity-60 ${hasError ? 'border-brick' : 'border-silver/70'}`;

  const fieldError = (id: FieldId): ReactNode => {
    const kind = errors[id];
    if (!kind) return null;
    const text =
      kind === 'required'
        ? t('fieldErrors.required')
        : kind === 'email'
          ? t('fieldErrors.email')
          : t('fieldErrors.phone');
    return (
      <p id={`contact-${id}-error`} role="alert" className="mt-2 text-sm text-brick">
        {text}
      </p>
    );
  };

  const errorMessage: ReactNode =
    status === 'error'
      ? t.rich('error', {
          email: PLACEHOLDERS.contactEmail,
          mail: (chunks) => (
            <a
              href={`mailto:${PLACEHOLDERS.contactEmail}`}
              dir="ltr"
              className="underline underline-offset-4"
            >
              {chunks}
            </a>
          )
        })
      : null;

  return (
    <section id="contact-form" className="bg-bone text-ink scroll-mt-24">
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-28 lg:px-10">
        <div className="text-center">
          <h2
            className={`${headline} text-ink text-3xl leading-[1.15] tracking-tight md:text-4xl lg:text-[44px]`}
          >
            {t('heading')}
          </h2>
          <p className={`italic-serif mt-4 text-lg text-ink-soft md:text-xl`}>
            {t('italic')}
          </p>
          <div aria-hidden="true" className="mx-auto mt-8 h-px w-12 bg-taupe/40" />
        </div>

        <form noValidate onSubmit={handleSubmit} className="mt-14 space-y-8">
          <div>
            <label
              htmlFor="contact-name"
              className={`${body} label-caps block text-ink-soft/80`}
            >
              {t('fields.name')}
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              disabled={isSubmitting}
              defaultValue=""
              onChange={() => clearError('name')}
              onInput={() => clearError('name')}
              onKeyDown={preventEnterSubmit}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className={inputClass(!!errors.name)}
            />
            {fieldError('name')}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className={`${body} label-caps block text-ink-soft/80`}
            >
              {t('fields.email')}
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              disabled={isSubmitting}
              defaultValue=""
              onChange={() => clearError('email')}
              onInput={() => clearError('email')}
              onKeyDown={preventEnterSubmit}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className={inputClass(!!errors.email)}
            />
            {fieldError('email')}
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className={`${body} label-caps block text-ink-soft/80`}
            >
              {t('fields.phone')}
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              disabled={isSubmitting}
              defaultValue=""
              onChange={() => clearError('phone')}
              onInput={() => clearError('phone')}
              onKeyDown={preventEnterSubmit}
              dir="ltr"
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
              className={`${inputClass(!!errors.phone)} rtl:text-right`}
            />
            {fieldError('phone')}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className={`${body} label-caps block text-ink-soft/80`}
            >
              {t('fields.message')}
            </label>
            <textarea
              id="contact-message"
              name="message"
              disabled={isSubmitting}
              rows={5}
              defaultValue=""
              onChange={() => clearError('message')}
              onInput={() => clearError('message')}
              placeholder={t('fields.messagePlaceholder')}
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className={`${inputClass(!!errors.message)} mt-1 resize-none`}
            />
            {fieldError('message')}
          </div>

          {status === 'error' && (
            <div>
              <p role="alert" className={`${body} text-sm text-brick`}>
                {errorMessage}
              </p>
              <p className={`${body} mt-2 text-sm text-ink-soft`}>
                <a
                  href={whatsappUrl(t('whatsappMessage'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  {t('whatsappFallback')}
                </a>
              </p>
            </div>
          )}

          {hasErrors && (
            <p role="alert" className={`${body} text-sm text-brick`}>
              {t('fieldErrors.fixHighlighted')}
            </p>
          )}

          <div className="flex flex-col items-start gap-5 pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`${body} label-caps pill-arrow rounded-sharp inline-flex items-center border border-ink bg-ink px-8 py-3.5 text-bone transition-colors hover:border-clay hover:bg-clay disabled:pointer-events-none disabled:opacity-60`}
            >
              <span>{status === 'error' ? t('tryAgain') : t('submit')}</span>
              <Arrow />
            </button>

            {status === 'success' && (
              <p className={`${body} text-sm text-clay`} role="status">
                {t('success')}
              </p>
            )}
            {status === 'idle' && !hasErrors && (
              <p className={`${body} text-xs italic text-ink-soft/60`}>
                {t('note')}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
