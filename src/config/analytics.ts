/**
 * Visit counting and error reports, to PostHog. One PostHog project serves every
 * S.I.E.R.R.A site; this one's events carry `site: "website"`. The shared module is the
 * design system's `lib/analytics` (the only thing this site takes from that package);
 * `CookieNotice` asks the cookie question in this site's own design.
 *
 * It runs only in a build that was given the key, and only on the hosts listed: the
 * deploy passes the key, so CI, local builds and previews send nothing. The two overrides
 * exist to try it locally (docs/architecture/analytics.md).
 */
const env = import.meta.env;
const list = (value: string | undefined) =>
  value
    ?.split(',')
    .map((item) => item.trim())
    .filter(Boolean);

export const analytics = {
  key: env.PUBLIC_POSTHOG_KEY,
  site: 'website',
  hosts: list(env.PUBLIC_POSTHOG_HOSTS) ?? ['sierragridteam.org', 'www.sierragridteam.org'],
  apiHost: env.PUBLIC_POSTHOG_API_HOST || undefined,
};
