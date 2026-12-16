/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  /** Live data feed base URL. Default: https://data.sierragridteam.org/api/v1 */
  readonly PUBLIC_GRID_API_BASE?: string;
  /** Override the public contact email (default: info@sierragridteam.org). */
  readonly PUBLIC_CONTACT_EMAIL?: string;
  /** PostHog project key. Unset (CI, local builds), the site has no analytics. */
  readonly PUBLIC_POSTHOG_KEY?: string;
  /** Comma-separated hostnames analytics runs on. Default: the production hosts. */
  readonly PUBLIC_POSTHOG_HOSTS?: string;
  /** Where analytics events go. Default: PostHog US. */
  readonly PUBLIC_POSTHOG_API_HOST?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
