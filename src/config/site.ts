/**
 * Central site configuration — the single place to edit organization facts,
 * navigation, contact details, and SEO defaults.
 *
 * SAFE TO EDIT: text values here (names, email, descriptions, nav labels).
 * Changing these updates the whole site without touching any layout or component.
 * Do NOT add colors, sizes, or markup here — those are governed by the design
 * system (src/styles/tokens.css). See src/config/CLAUDE.md.
 */

export const site = {
  /** Canonical production origin (no trailing slash). */
  url: 'https://sierragridteam.org',
  domain: 'sierragridteam.org',

  /** Display name — ALWAYS rendered with periods in visible copy. */
  name: 'S.I.E.R.R.A',
  /** Full legal name — must appear at least once per page (footer is fine). */
  legalName: 'Signal Integrity & Emergency Radio Response Alliance',
  /** Short tagline for meta + lockups. */
  tagline: 'Off-grid emergency communications for the Calaveras & Tuolumne foothills.',
  foundingYear: 2026,

  /**
   * Official California Secretary of State registration — a public trust signal shown in
   * the footer (the entity number is searchable on the CA SoS business registry).
   *
   * This is the STATE registration. The federal tax-exempt status is `taxStatus` below —
   * a separate fact; neither implies the other. The filing's certificate number is an internal record and is intentionally not published.
   */
  registration: {
    jurisdiction: 'California',
    type: 'nonprofit public benefit corporation',
    entityNumber: 'B2026028525',
  },
  /**
   * Federal tax-exempt status, as the organization states it in its own releases (confirmed
   * 2026-11). The EIN is not published here yet — add it beside this when the board supplies
   * it, and never invent one.
   */
  taxStatus: '501(c)(3)',

  /**
   * Contact email — the single source of truth. Override at deploy time with the
   * PUBLIC_CONTACT_EMAIL env var, or just edit the default below. Set
   * emailIsPlaceholder back to true if the inbox is ever taken offline (it adds an
   * honest "inbox being established" caveat on /contact and drops it from JSON-LD).
   */
  email: import.meta.env?.PUBLIC_CONTACT_EMAIL ?? 'info@sierragridteam.org',
  emailIsPlaceholder: false,

  /**
   * Contact-form endpoint — the Lambda Function URL that forwards submissions to
   * the contact email via SES (provisioned separately; the
   * contract is docs/architecture/contact-form.md). The form does a native POST
   * here and the Lambda 303-redirects back to /contact/thanks or /contact?error=1.
   */
  contactFormEndpoint: 'https://hs6tzb3avo6uepgi4wxo42jvgy0fzwli.lambda-url.us-west-2.on.aws/',
  address: {
    poBox: 'P.O. Box 2071',
    city: 'Murphys',
    state: 'CA',
    zip: '95247',
    /** Single-line form for footer/meta. */
    line: 'P.O. Box 2071, Murphys, CA 95247',
  },

  counties: ['Calaveras County', 'Tuolumne County'] as const,

  /** The organization's own profiles elsewhere: footer links and JSON-LD `sameAs`. */
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61597725422092',
  },

  /** Fallback OG image (per-page cards are generated at /og/<slug>.png). */
  ogImage: '/og/default.png',
} as const;

/**
 * Primary navigation. Order is intentional — Home first, then Mesh (the flagship
 * capability) ahead of the rest. This list drives both the header nav and the
 * footer "Site" list, so adding an entry here surfaces it in both places. A page that
 * belongs in the footer only goes in `footerNav` below.
 */
export const nav: ReadonlyArray<{ label: string; href: string }> = [
  { label: 'Home', href: '/' },
  { label: 'Live Feed', href: '/live' },
  { label: 'Mesh', href: '/mesh' },
  { label: 'News', href: '/news' },
  { label: 'Partners', href: '/partners' },
  { label: 'About', href: '/about' },
];

/**
 * Footer-only links, listed in the footer "Site" column after the primary nav. For pages
 * a reader goes looking for that don't earn a header slot: /contact (also reached from the
 * top of /about, the media contact on /press, and the Volunteer buttons) and /press.
 */
export const footerNav: ReadonlyArray<{ label: string; href: string }> = [
  { label: 'Contact', href: '/contact' },
  { label: 'Press', href: '/press' },
];

/**
 * Donate call-to-action. The destination is a PLACEHOLDER (the /donate page) until a
 * real donation provider is wired up — see src/pages/donate.astro and the launch
 * checklist. The header CTA is intentionally the orange accent (a sanctioned exception
 * to the "orange = risk only" rule, by org decision — see CLAUDE.md).
 */
export const donate = {
  label: 'Donate',
  href: '/donate',
} as const;

/** External destinations referenced across the site. */
export const externalLinks = {
  /**
   * The MeshCore community's own map — the upstream project behind the node adverts The
   * Grid ingests. /mesh draws its own corridor-scoped map from the feed now; this is a
   * credit + "see the wider project" link, not the source of our data.
   */
  meshcoreMap: 'https://map.meshcore.io/',
  chpCad: 'https://cad.chp.ca.gov/',
  nwsSacramento: 'https://www.weather.gov/sto/',
  calFire: 'https://www.fire.ca.gov/',
  usgsEarthquakes: 'https://earthquake.usgs.gov/earthquakes/map/',
  /** Authoritative California evacuation-zone viewer (Cal OES / county source). */
  genasysEvac: 'https://protect.genasys.com/',
} as const;

/** Timezone for the live clock + "Synced" stamps. */
export const TIMEZONE = 'America/Los_Angeles';

export type SiteConfig = typeof site;
