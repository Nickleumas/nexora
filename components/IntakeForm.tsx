'use client';

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode
} from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { PLACEHOLDERS } from '@/lib/placeholders';
import { headlineFont } from '@/lib/typography';
import {
  INTAKE_STEPS,
  buildPayload,
  validateStep,
  visibleFields,
  visibleSteps,
  type CanonicalFields,
  type Values
} from '@/lib/intakeSchema';
import Arrow from './Arrow';
import IntakeField, { type FieldError } from './IntakeField';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const SUBMIT_TIMEOUT_MS = 20_000;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Multi-step pre-call intake form, shared by /en/intake and /he/intake.
 *
 * - Structure: `lib/intakeSchema.ts`. Copy: `messages/*.json` → `intake`.
 * - `canonical` is the English option labels; answers are always sent to the
 *   webhook in English so the team sees consistent values in either locale.
 * - On submit, a single flat JSON object is POSTed to
 *   NEXT_PUBLIC_NEXORA_WEBHOOK_URL (inlined at build time — this site is a
 *   static export, so there is no server-side proxy).
 */
export default function IntakeForm({
  canonical
}: {
  canonical: CanonicalFields;
}) {
  const t = useTranslations('intake');
  const locale = useLocale();
  const headline = headlineFont(locale);

  const [values, setValues] = useState<Values>({});
  const [stepId, setStepId] = useState<string>(INTAKE_STEPS[0].id);
  const [errors, setErrors] = useState<Record<string, FieldError>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [trap, setTrap] = useState('');

  const topRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const stepRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);

  // The property step is skipped unless Q6 / Q8 call for it, so the list (and
  // the "Step X of Y" total) is derived from the current answers.
  const steps = visibleSteps(values);
  const foundIndex = steps.findIndex((s) => s.id === stepId);
  const index = foundIndex === -1 ? 0 : foundIndex;
  const step = steps[index];
  const isLast = index === steps.length - 1;
  const isSubmitting = status === 'submitting';

  // After a step change or a successful submit, move focus (and scroll) to the
  // new content so keyboard and screen-reader users land at the top of it.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (status === 'success' ? successRef.current : headingRef.current)?.focus({
      preventScroll: true
    });
    topRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start'
    });
  }, [stepId, status]);

  const setValue = (id: string, value: string | string[]) => {
    setValues((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const focusFirstInvalid = (found: Record<string, FieldError>) => {
    const firstId = visibleFields(step, values).find((f) => found[f.id])?.id;
    if (!firstId) return;
    stepRef.current
      ?.querySelector<HTMLElement>(
        `[data-field="${firstId}"] input, [data-field="${firstId}"] textarea`
      )
      ?.focus();
  };

  const goBack = () => {
    if (index === 0) return;
    setErrors({});
    setStatus('idle');
    moveFocus.current = true;
    setStepId(steps[index - 1].id);
  };

  const submit = async () => {
    // Honeypot: real visitors never see or fill this field. If it has a value,
    // pretend everything worked and drop the submission without telling the bot.
    if (trap) {
      setStatus('success');
      moveFocus.current = true;
      return;
    }

    const url = process.env.NEXT_PUBLIC_NEXORA_WEBHOOK_URL?.trim();
    if (!url) {
      console.error(
        '[intake] NEXT_PUBLIC_NEXORA_WEBHOOK_URL is not set; submission not sent.'
      );
      setStatus('error');
      return;
    }

    setStatus('submitting');
    const controller = new AbortController();
    const timer = window.setTimeout(
      () => controller.abort(),
      SUBMIT_TIMEOUT_MS
    );
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          ...buildPayload(values, canonical),
          locale,
          source: 'nexora-intake-form',
          submittedAt: new Date().toISOString()
        })
      });
      if (!res.ok) throw new Error(`Webhook responded with ${res.status}`);
      moveFocus.current = true;
      setStatus('success');
    } catch (err) {
      console.error('[intake] Submission failed:', err);
      setStatus('error');
    } finally {
      window.clearTimeout(timer);
    }
  };

  // Enter inside a text field lands here too, so it advances the wizard the
  // same way the Next button does.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const found = validateStep(step, values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      focusFirstInvalid(found);
      return;
    }
    setErrors({});

    if (isLast) {
      void submit();
      return;
    }
    setStatus('idle');
    moveFocus.current = true;
    setStepId(steps[index + 1].id);
  };

  // ---- Thank-you state -------------------------------------------------------
  if (status === 'success') {
    return (
      <div ref={topRef} className="scroll-mt-28">
        <div
          ref={successRef}
          tabIndex={-1}
          role="status"
          className="intake-fade intake-focus-target py-8 text-center md:py-14"
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-8 h-px w-12 bg-taupe/40"
          />
          <p
            className="italic-serif mx-auto max-w-2xl text-2xl leading-snug text-ink md:text-[1.75rem]"
          >
            {t('thankYou')}
          </p>
        </div>
      </div>
    );
  }

  const percent = ((index + 1) / steps.length) * 100;

  const primaryBtn =
    'label-caps pill-arrow inline-flex items-center rounded-sharp border border-ink bg-ink px-6 py-3.5 text-bone transition-colors hover:border-clay hover:bg-clay focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay disabled:pointer-events-none disabled:opacity-60 sm:px-8';
  const secondaryBtn =
    'label-caps pill-arrow inline-flex items-center rounded-sharp border border-silver bg-transparent px-6 py-3.5 text-ink-soft transition-colors hover:border-clay hover:text-clay focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay disabled:pointer-events-none disabled:opacity-60 sm:px-8';

  const errorMessage: ReactNode =
    status === 'error'
      ? t.rich('errors.submit', {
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
    <form noValidate onSubmit={handleSubmit} aria-label={t('progress.label')}>
      {/* Progress */}
      <div ref={topRef} className="scroll-mt-28">
        <p className="text-sm text-ink-soft">
          <span className="font-medium text-ink">
            {t('progress.stepOf', {
              current: index + 1,
              total: steps.length
            })}
          </span>{' '}
          <span aria-hidden="true" className="mx-1 text-taupe">
            ·
          </span>{' '}
          <span>{t(`steps.${step.id}.title`)}</span>
        </p>
        <div
          role="progressbar"
          aria-label={t('progress.label')}
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={index + 1}
          className="mt-3 h-[2px] w-full bg-silver/40"
        >
          <div
            className="intake-progress-fill h-full bg-clay"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* Current step */}
      <div key={step.id} ref={stepRef} className="intake-fade">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className={`${headline} intake-focus-target mt-12 text-2xl leading-[1.2] tracking-tight text-ink md:text-3xl`}
        >
          {t(`steps.${step.id}.title`)}
        </h2>
        <div aria-hidden="true" className="mt-6 h-px w-12 bg-taupe/40" />

        {step.fields.some((f) => f.required) && (
          <p className="mt-6 text-sm text-ink-soft/70">{t('requiredNote')}</p>
        )}

        <div className="mt-8">
          {visibleFields(step, values).map((field) => (
            <IntakeField
              key={field.id}
              field={field}
              values={values}
              error={errors[field.id]}
              onChange={setValue}
            />
          ))}
        </div>
      </div>

      {/* Honeypot — invisible to people, tempting to bots. */}
      <div className="intake-hp" aria-hidden="true">
        <input
          type="text"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-10 text-sm leading-6 text-brick">
          {errorMessage}
        </p>
      )}

      {/* Back sits at the inline-start edge, Next/Submit at the inline-end edge
          — flex follows the page direction, so this mirrors in Hebrew. */}
      <div className="mt-12 flex items-center justify-between gap-4">
        {index > 0 ? (
          <button
            type="button"
            onClick={goBack}
            disabled={isSubmitting}
            className={secondaryBtn}
          >
            <span className="inline-flex -scale-x-100" aria-hidden="true">
              <Arrow />
            </span>
            <span>{t('nav.back')}</span>
          </button>
        ) : (
          <span />
        )}

        <button type="submit" disabled={isSubmitting} className={primaryBtn}>
          <span>
            {isLast
              ? isSubmitting
                ? t('nav.submitting')
                : t('nav.submit')
              : t('nav.next')}
          </span>
          <Arrow />
        </button>
      </div>
    </form>
  );
}
