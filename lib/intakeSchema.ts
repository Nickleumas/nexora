/**
 * Structure of the pre-call intake form — NO user-facing copy lives here.
 *
 * Every label, hint, option and error is looked up in `messages/*.json` under
 * the `intake` namespace:
 *
 *   intake.steps.<stepId>.title
 *   intake.fields.<fieldId>.label | hint | placeholder | toggle
 *   intake.fields.<fieldId>.options.<optionId>
 *
 * To reword the form, edit the messages files. To add / remove / reorder a
 * question or option, edit this file (and add the matching message keys).
 *
 * Field ids double as the JSON keys in `buildPayload`'s output below.
 */

export type Values = Record<string, string | string[]>;

export type FieldType =
  | 'text'
  | 'textarea'
  | 'email'
  | 'tel'
  | 'radio'
  | 'checkbox-group';

export type Field = {
  /** Payload key and message key. */
  id: string;
  type: FieldType;
  required?: boolean;
  /** Option ids for radio / checkbox-group. Labels: `fields.<id>.options.<optionId>`. */
  options?: string[];
  /** Adds a free-text input when the `other` option is chosen; stored at `<id>_other`. */
  hasOther?: boolean;
  /** A single yes/no checkbox rendered under a text field (e.g. "not sure yet"). */
  toggleId?: string;
  /** Rendered directly under its parent question, indented. */
  followUpOf?: string;
  /** Hide the field (and drop its value from the payload) unless this returns true. */
  showIf?: (v: Values) => boolean;
  inputMode?: 'numeric' | 'tel' | 'email' | 'text';
  autoComplete?: string;
  /** Extra format check on top of `required`. */
  format?: 'email' | 'phone';
};

export type Step = {
  id: string;
  fields: Field[];
  /** Skip the whole step unless this returns true. */
  showIf?: (v: Values) => boolean;
};

const asArray = (v: string | string[] | undefined): string[] =>
  Array.isArray(v) ? v : [];

const asString = (v: string | string[] | undefined): string =>
  typeof v === 'string' ? v : '';

/**
 * Step D (property) is only relevant when the person picks a property-related
 * situation in Q6 or a property-related support area in Q8.
 */
const PROPERTY_SITUATIONS = [
  'looking_property',
  'found_property',
  'own_property'
];
const PROPERTY_SUPPORT = [
  'finding_property',
  'representation',
  'property_management'
];

export const needsPropertyStep = (v: Values): boolean =>
  asArray(v.situation).some((o) => PROPERTY_SITUATIONS.includes(o)) ||
  asArray(v.support_areas).some((o) => PROPERTY_SUPPORT.includes(o));

export const INTAKE_STEPS: Step[] = [
  {
    id: 'about',
    fields: [
      {
        id: 'full_name',
        type: 'text',
        required: true,
        autoComplete: 'name'
      },
      { id: 'age', type: 'text', inputMode: 'numeric' },
      {
        id: 'family_status',
        type: 'radio',
        options: ['single', 'couple', 'family_with_children', 'other'],
        hasOther: true
      },
      {
        id: 'children_ages',
        type: 'text',
        followUpOf: 'family_status',
        showIf: (v) => v.family_status === 'family_with_children'
      },
      {
        id: 'country',
        type: 'text',
        required: true,
        autoComplete: 'country-name'
      },
      {
        id: 'city',
        type: 'text',
        required: true,
        autoComplete: 'address-level2'
      },
      {
        id: 'occupation',
        type: 'radio',
        options: [
          'employed',
          'self_employed',
          'entrepreneur',
          'investor',
          'retired',
          'other'
        ],
        hasOther: true
      },
      { id: 'field_of_work', type: 'text', followUpOf: 'occupation' },
      {
        id: 'reason_for_israel',
        type: 'radio',
        options: [
          'aliyah',
          'family',
          'work_business',
          'investment',
          'lifestyle_change',
          'part_of_year',
          'other'
        ],
        hasOther: true
      },
      {
        id: 'community_in_israel',
        type: 'radio',
        options: ['yes', 'no', 'few']
      },
      {
        id: 'community_area',
        type: 'text',
        followUpOf: 'community_in_israel',
        showIf: (v) => v.community_in_israel === 'yes' || v.community_in_israel === 'few'
      }
    ]
  },
  {
    id: 'process',
    fields: [
      {
        id: 'situation',
        type: 'checkbox-group',
        options: [
          'planning_aliyah',
          'in_aliyah_process',
          'made_aliyah',
          'looking_property',
          'found_property',
          'own_property',
          'exploring'
        ]
      },
      {
        id: 'move_timeline',
        type: 'radio',
        options: [
          'asap',
          'within_3_months',
          '3_to_6_months',
          '6_to_12_months',
          'over_a_year',
          'undecided'
        ]
      }
    ]
  },
  {
    id: 'help',
    fields: [
      {
        id: 'support_areas',
        type: 'checkbox-group',
        options: [
          'aliyah_documents',
          'government_authorities',
          'oleh_benefits',
          'bank_account',
          'health_fund',
          'home_utilities',
          'schools',
          'finding_property',
          'representation',
          'property_management',
          'not_sure'
        ]
      }
    ]
  },
  {
    id: 'property',
    showIf: needsPropertyStep,
    fields: [
      {
        id: 'find_property',
        type: 'radio',
        options: ['yes', 'found_need_representation', 'already_own', 'not_relevant']
      },
      {
        id: 'property_purpose',
        type: 'radio',
        options: [
          'primary_residence',
          'investment',
          'second_home',
          'rental',
          'undecided'
        ]
      },
      { id: 'preferred_area', type: 'text', toggleId: 'area_guidance' },
      { id: 'budget', type: 'text', toggleId: 'budget_discuss' }
    ]
  },
  {
    id: 'lifestyle',
    fields: [
      {
        id: 'priorities',
        type: 'checkbox-group',
        options: [
          'family',
          'community',
          'schools',
          'beach',
          'city_life',
          'quiet_neighborhood',
          'culture_social',
          'synagogues',
          'business_access',
          'nature',
          'public_transport',
          'other'
        ],
        hasOther: true
      },
      { id: 'lifestyle', type: 'textarea' },
      { id: 'excitement', type: 'textarea' },
      { id: 'concerns', type: 'textarea' },
      { id: 'off_plate', type: 'textarea' },
      { id: 'about_you', type: 'textarea' }
    ]
  },
  {
    id: 'contact',
    fields: [
      {
        id: 'phone',
        type: 'tel',
        required: true,
        inputMode: 'tel',
        autoComplete: 'tel',
        format: 'phone'
      },
      {
        id: 'email',
        type: 'email',
        required: true,
        inputMode: 'email',
        autoComplete: 'email',
        format: 'email'
      },
      {
        id: 'contact_method',
        type: 'radio',
        required: true,
        options: ['whatsapp', 'phone', 'email']
      }
    ]
  }
];

export const visibleSteps = (v: Values): Step[] =>
  INTAKE_STEPS.filter((s) => !s.showIf || s.showIf(v));

export const visibleFields = (step: Step, v: Values): Field[] =>
  step.fields.filter((f) => !f.showIf || f.showIf(v));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns `{ fieldId: 'required' | 'email' | 'phone' }` for every failing field in the step. */
export function validateStep(
  step: Step,
  v: Values
): Record<string, 'required' | 'email' | 'phone'> {
  const errors: Record<string, 'required' | 'email' | 'phone'> = {};
  for (const f of visibleFields(step, v)) {
    const raw = v[f.id];
    const value = typeof raw === 'string' ? raw.trim() : '';
    if (f.required && !value) {
      errors[f.id] = 'required';
      continue;
    }
    if (value && f.format === 'email' && !EMAIL_RE.test(value)) {
      errors[f.id] = 'email';
    }
    if (value && f.format === 'phone' && value.replace(/\D/g, '').length < 7) {
      errors[f.id] = 'phone';
    }
  }
  return errors;
}

/**
 * Builds a flat key/value payload: one key per field, always present so a
 * receiving sheet (or the temporary mailto fallback — see
 * components/IntakeForm.tsx) has stable columns. Answers are built as the
 * ENGLISH option labels (via `canonical`, the `en` messages) whichever
 * language the visitor used, so the team sees consistent values. Multi-select
 * answers are joined with "; ". Skipped / hidden fields are empty strings.
 */
export type CanonicalFields = Record<
  string,
  { options?: Record<string, string> }
>;

export function buildPayload(
  values: Values,
  canonical: CanonicalFields
): Record<string, string> {
  const shown = new Set(visibleSteps(values));
  const payload: Record<string, string> = {};
  const label = (fieldId: string, optionId: string) =>
    canonical[fieldId]?.options?.[optionId] ?? optionId;

  for (const step of INTAKE_STEPS) {
    const stepShown = shown.has(step);
    for (const f of step.fields) {
      const active = stepShown && (!f.showIf || f.showIf(values));

      if (f.type === 'radio') {
        const chosen = active ? asString(values[f.id]) : '';
        payload[f.id] = chosen ? label(f.id, chosen) : '';
      } else if (f.type === 'checkbox-group') {
        const chosen = active ? asArray(values[f.id]) : [];
        // Keep the schema's option order, not click order.
        payload[f.id] = (f.options ?? [])
          .filter((o) => chosen.includes(o))
          .map((o) => label(f.id, o))
          .join('; ');
      } else {
        payload[f.id] = active ? asString(values[f.id]).trim() : '';
      }

      if (f.hasOther) {
        const otherPicked =
          f.type === 'radio'
            ? values[f.id] === 'other'
            : asArray(values[f.id]).includes('other');
        payload[`${f.id}_other`] =
          active && otherPicked ? asString(values[`${f.id}_other`]).trim() : '';
      }

      if (f.toggleId) {
        payload[f.toggleId] =
          active && values[f.toggleId] === 'yes' ? 'Yes' : '';
      }
    }
  }
  return payload;
}
