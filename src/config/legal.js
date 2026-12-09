// Business and legal identity.
//
// Single source of truth for every legal page, the site footer and the contact
// page. Rules for this file:
//
//  - Nothing here may be guessed. A value the business has not confirmed stays
//    as a `{{TOKEN}}` string and is rendered by <LegalValue> as a visible
//    "to be confirmed" marker — never as raw braces on a live page.
//  - Kept free of `import.meta.env`, the DOM and JSX, so that Node scripts
//    (scripts/generate-seo.mjs, scripts/check-placeholders.mjs) can import it
//    directly — the same constraint src/seo/routes.js carries.
//  - Every unresolved token is listed in docs/OPEN_ITEMS.md, and
//    `npm run check:legal` prints the ones still outstanding.
//
// Confirmed current status (updated 2026-12-09):
//  - Yuvaraj Dudukuru is currently operating as an independent freelancer
//    (unincorporated, no corporate entity registered yet) under the trading
//    name Lumora Space.
//  - Not yet GST-registered (`gst.registered: false`).
//  - Payments are currently handled via PayPal after direct confirmation.
//  - Fraylon Technologies is a past role and is never a contracting party.

/** A value that has not been confirmed yet. */
export const PLACEHOLDER_PATTERN = /^\{\{[A-Z0-9_]+\}\}$/;

/**
 * @param {unknown} value
 * @returns {boolean} true when the value is an unconfirmed `{{TOKEN}}`.
 */
export function isPlaceholder(value) {
  return typeof value === 'string' && PLACEHOLDER_PATTERN.test(value);
}

/**
 * @param {unknown} value
 * @returns {string} a human label for a token, e.g. "{{GSTIN}}" → "GSTIN".
 */
export function placeholderLabel(value) {
  return isPlaceholder(value)
    ? String(value).slice(2, -2).toLowerCase().replace(/_/g, ' ')
    : '';
}

export const legal = {
  /**
   * Currently operated independently by Yuvaraj Dudukuru as a freelancer
   * (unincorporated — formal entity registration pending).
   */
  entity: {
    tradingName: 'Lumora Space',
    legalName: 'Yuvaraj Dudukuru',
    type: 'Independent Freelancer (Unincorporated)',
    /** @type {string | null} Null until an incorporated entity is registered. */
    registrationNumber: null,
    registeredAddress: 'Hyderabad, Telangana, India',
  },

  /**
   * Not currently GST-registered while operating as an early-stage freelancer.
   * Update `registered`, `gstin`, `pricesIncludeGst` and `ratePercent` once
   * GST registration is obtained.
   */
  gst: {
    registered: false,
    /** @type {string | null} */
    gstin: null,
    /** @type {boolean | null} */
    pricesIncludeGst: null,
    /** @type {number | null} */
    ratePercent: null,
  },

  /**
   * No dedicated business mailbox exists yet, so email affordances route
   * safely to `/contact` via EmailJS without exposing a personal address.
   */
  contact: {
    /** @type {string | null} */
    businessEmail: null,
    /** @type {string | null} Optional under the E-Commerce Rules; omitted when null. */
    phone: null,
    /**
     * Split into parts so the full number is not a single greppable string, and
     * only ever assembled client-side by <WhatsAppLink>. It is a personal
     * mobile, so it must not appear in a prerendered document.
     */
    whatsapp: { countryCode: '91', national: '6305017247' },
    fallbackPath: '/contact',
  },

  /** Required by DPDP s.13 and Consumer Protection guidance. */
  grievanceOfficer: {
    name: 'Yuvaraj Dudukuru',
    /** @type {string | null} Routed via `/contact` until a dedicated address is set. */
    email: null,
    /** Working days to acknowledge a grievance. */
    acknowledgeDays: 2,
    /** Days to resolve. */
    resolveDays: 30,
  },

  /** Days to respond to a data-principal rights request (access/correction/erasure). */
  rightsResponseDays: 30,

  jurisdiction: {
    country: 'India',
    city: 'Hyderabad',
  },

  refund: {
    windowDays: 7,
    processingDays: 7,
  },

  privacy: {
    /** How long an enquiry sent through the contact form is kept. */
    contactRetentionMonths: 24,
    /**
     * Processors that receive personal data. Derived from the live code and
     * payment flow — add nothing here that is not actually used.
     */
    processors: [
      {
        name: 'EmailJS',
        purpose: 'Delivers the contact form to Yuvaraj Dudukuru as email.',
        data: 'Name, email address, topic, message, plus the IP address and browser user agent of the request.',
        location: 'United States',
        url: 'https://www.emailjs.com/legal/privacy-policy/',
      },
      {
        name: 'PayPal',
        purpose:
          'Processes voluntary payments for confirmed courses or mentoring sessions when you choose to enrol. Never loaded or called while browsing this website.',
        data: 'Payment details and billing information you provide directly to PayPal.',
        location: 'United States and international jurisdictions',
        url: 'https://www.paypal.com/webapps/mpp/ua/privacy-full',
      },
      {
        name: 'Vercel',
        purpose: 'Hosts and serves this website.',
        data: 'IP address and browser user agent, in standard server request logs.',
        location: 'United States',
        url: 'https://vercel.com/legal/privacy-policy',
      },
      {
        name: 'Google Fonts',
        purpose:
          'Serves the two typefaces this site uses. Being migrated to self-hosted files, after which no request reaches Google at all.',
        data: 'IP address and browser user agent, received when the font files are requested.',
        location: 'United States and other countries',
        url: 'https://policies.google.com/privacy',
      },
    ],
  },

  /**
   * Policy versions. Bump `version` and `lastUpdated` together whenever the
   * substance of a page changes — the date is printed on the page, and the
   * version is what a stored consent record would be pinned to.
   */
  policies: {
    privacy: { version: '0.2.0', lastUpdated: '2026-12-09' },
    terms: { version: '0.2.0', lastUpdated: '2026-12-09' },
    refund: { version: '0.2.0', lastUpdated: '2026-12-09' },
    cookies: { version: '0.2.0', lastUpdated: '2026-12-09' },
  },
};

/** Every token in this module, for the placeholder checker and OPEN_ITEMS.md. */
export function unresolvedPlaceholders(node = legal, path = 'legal') {
  /** @type {{ path: string, token: string }[]} */
  const found = [];
  if (isPlaceholder(node)) return [{ path, token: node }];
  if (Array.isArray(node)) {
    node.forEach((item, i) => found.push(...unresolvedPlaceholders(item, `${path}[${i}]`)));
    return found;
  }
  if (node && typeof node === 'object') {
    for (const [key, value] of Object.entries(node)) {
      found.push(...unresolvedPlaceholders(value, `${path}.${key}`));
    }
  }
  return found;
}

export default legal;
