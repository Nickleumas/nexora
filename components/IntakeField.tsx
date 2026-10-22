'use client';

import { useTranslations } from 'next-intl';
import type { Field, Values } from '@/lib/intakeSchema';

export type FieldError = 'required' | 'email' | 'phone';

type Props = {
  field: Field;
  values: Values;
  error?: FieldError;
  onChange: (id: string, value: string | string[]) => void;
};

const asArray = (v: string | string[] | undefined): string[] =>
  Array.isArray(v) ? v : [];
const asString = (v: string | string[] | undefined): string =>
  typeof v === 'string' ? v : '';

const inputBase =
  'w-full border-0 border-b bg-transparent px-0 py-3 text-base text-ink placeholder:text-ink-soft/40 focus:border-clay focus:shadow-[0_1px_0_0_#8C7252] focus:outline-none focus:ring-0';
const inputOk = 'border-silver/70';
const inputBad = 'border-brick';

// This is a multi-step wizard with one submit button shared by every step —
// without this, pressing Enter in any single-line input submits the form
// natively, silently skipping to the next step (or submitting early on the
// last one) before the visitor meant to. Textareas are left alone: Enter
// there should just add a line break, as visitors expect.
const preventEnterSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
    e.preventDefault();
  }
};

/**
 * Renders one question of the intake form. All copy comes from
 * `messages/*.json` (`intake.fields.<id>.*`); structure comes from the field
 * definition in `lib/intakeSchema.ts`.
 */
export default function IntakeField({ field, values, error, onChange }: Props) {
  const t = useTranslations('intake');
  const { id, type } = field;

  const label = t(`fields.${id}.label`);
  const hint = t.has(`fields.${id}.hint`) ? t(`fields.${id}.hint`) : null;
  const hintId = hint ? `intake-${id}-hint` : undefined;
  const errorId = error ? `intake-${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  const errorText = error
    ? error === 'required'
      ? t(type === 'radio' ? 'errors.choose' : 'errors.required')
      : t(`errors.${error}`)
    : null;

  const requiredMark = field.required ? (
    <span aria-hidden="true" className="ms-1 text-clay">
      *
    </span>
  ) : null;

  const wrapperClass = field.followUpOf
    ? 'mt-6 border-s border-silver/50 ps-5 intake-fade'
    : 'mt-10 first:mt-0';

  const errorEl = errorText ? (
    <p id={errorId} className="mt-2 text-sm text-brick">
      {errorText}
    </p>
  ) : null;

  // ---- Single-line and multi-line text --------------------------------------
  if (type === 'text' || type === 'email' || type === 'tel' || type === 'textarea') {
    // Deliberately UNCONTROLLED (defaultValue, not value): a React-controlled
    // input re-asserts its state value on every re-render, which silently
    // wipes out a value the browser set directly (autofill, a password
    // manager) the moment anything ELSE on the page causes a re-render —
    // confirmed with a real repro, not just a theoretical risk. Leaving the
    // DOM as the source of truth means nothing ever fights the browser; we
    // just read the DOM back into state on change/input and again right
    // before validating (see syncStepFromDom in IntakeForm.tsx).
    const common = {
      id: `intake-${id}`,
      name: id,
      defaultValue: asString(values[id]),
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => onChange(id, e.target.value),
      onInput: (
        e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => onChange(id, e.currentTarget.value),
      'aria-required': field.required || undefined,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': describedBy,
      className: `${inputBase} ${error ? inputBad : inputOk}`
    };
    // Emails and phone numbers are always LTR text; keep them visually
    // aligned to the start edge of an RTL page.
    const ltrValue = type === 'email' || type === 'tel';

    return (
      <div className={wrapperClass} data-field={id}>
        <label
          htmlFor={`intake-${id}`}
          className="block text-[15px] leading-6 text-ink"
        >
          {label}
          {requiredMark}
        </label>
        {hint && (
          <p id={hintId} className="mt-1 text-sm text-ink-soft/70">
            {hint}
          </p>
        )}
        {type === 'textarea' ? (
          <textarea
            {...common}
            rows={4}
            className={`${common.className} mt-1 resize-y`}
          />
        ) : (
          <input
            {...common}
            type={type}
            inputMode={field.inputMode}
            autoComplete={field.autoComplete}
            dir={ltrValue ? 'ltr' : undefined}
            onKeyDown={preventEnterSubmit}
            className={`${common.className}${ltrValue ? ' rtl:text-right' : ''}`}
          />
        )}
        {errorEl}

        {field.toggleId && (
          <label className="mt-3 flex cursor-pointer items-start gap-3 py-1.5">
            <input
              type="checkbox"
              name={field.toggleId}
              className="intake-choice"
              checked={values[field.toggleId] === 'yes'}
              onChange={(e) =>
                onChange(field.toggleId as string, e.target.checked ? 'yes' : '')
              }
            />
            <span className="text-[15px] leading-6 text-ink-soft">
              {t(`fields.${id}.toggle`)}
            </span>
          </label>
        )}
      </div>
    );
  }

  // ---- Radio and checkbox groups --------------------------------------------
  const isRadio = type === 'radio';
  const selected = isRadio ? [asString(values[id])] : asArray(values[id]);

  const toggleOption = (optionId: string, checked: boolean) => {
    if (isRadio) {
      onChange(id, optionId);
      return;
    }
    const current = asArray(values[id]);
    onChange(
      id,
      checked ? [...current, optionId] : current.filter((o) => o !== optionId)
    );
  };

  return (
    <div className={wrapperClass} data-field={id}>
      <fieldset aria-describedby={describedBy}>
        <legend className="text-[15px] leading-6 text-ink">
          {label}
          {requiredMark}
        </legend>
        {hint && (
          <p id={hintId} className="mt-1 text-sm text-ink-soft/70">
            {hint}
          </p>
        )}
        <div className="mt-2">
          {(field.options ?? []).map((optionId) => {
            const checked = selected.includes(optionId);
            const showOther = field.hasOther && optionId === 'other' && checked;
            return (
              <div key={optionId}>
                <label className="flex cursor-pointer items-start gap-3 py-1.5">
                  <input
                    type={isRadio ? 'radio' : 'checkbox'}
                    name={id}
                    value={optionId}
                    className="intake-choice"
                    required={isRadio && field.required}
                    checked={checked}
                    onChange={(e) => toggleOption(optionId, e.target.checked)}
                  />
                  <span className="text-[15px] leading-6 text-ink-soft">
                    {t(`fields.${id}.options.${optionId}`)}
                  </span>
                </label>
                {showOther && (
                  <div className="intake-fade ps-[1.875rem]">
                    <input
                      type="text"
                      name={`${id}_other`}
                      aria-label={`${label} — ${t(`fields.${id}.options.other`)}`}
                      placeholder={t('otherPlaceholder')}
                      defaultValue={asString(values[`${id}_other`])}
                      onChange={(e) => onChange(`${id}_other`, e.target.value)}
                      onInput={(e) => onChange(`${id}_other`, e.currentTarget.value)}
                      onKeyDown={preventEnterSubmit}
                      className={`${inputBase} ${inputOk} py-2`}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </fieldset>
      {errorEl}
    </div>
  );
}
