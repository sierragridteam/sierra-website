# Analytics

Visits and errors are reported to PostHog (US). One PostHog project serves every
S.I.E.R.R.A site (this one, the members site, the Grid); events from here carry
`site: "website"`, and PostHog records the hostname on each.

## How it is wired

- `src/config/analytics.ts`: the key, the site name and the hostnames it runs on.
- `src/components/CookieNotice.astro`, placed once in `BaseLayout`: starts analytics and
  asks the cookie question. The footer's "Cookies" control asks it again.
- The shared code is `lib/analytics` from `@sierragridteam/design-system`. It is the only
  thing this site takes from that package: the look stays this site's own (CLAUDE.md).
  PostHog's library is bundled with the site and loaded on demand, so no script comes
  from another origin; the browser only posts events to `us.i.posthog.com`.

## When it runs

Only in a build that has `PUBLIC_POSTHOG_KEY`, and only on `sierragridteam.org` (`www` redirects
to it). The Deploy workflow passes the key from a repository variable
(a PostHog project key is public). CI, `make build` and previews have none: the notice is not
rendered and no page loads the analytics script (it is built, and referenced by nothing), and the tests see the site without the notice. Events from
automated browsers are dropped.

## What is recorded

Page views, clicks, uncaught errors. No session replay. Credentials and email addresses
are removed from addresses and from any text an event carries.

## Cookies

The reader is asked once. Until they allow cookies, and if they decline, visits are
counted with nothing kept on the device (PostHog's cookieless mode, which must be enabled
in the PostHog project or those visits are discarded). The answer is one cookie on
`sierragridteam.org`, so it holds on the members site and the Grid too. Copy for the
question lives in `src/config/content.ts` (`cookies`).

## Trying it locally

```sh
PUBLIC_POSTHOG_KEY=phc_test PUBLIC_POSTHOG_HOSTS=localhost PUBLIC_POSTHOG_API_HOST=/ingest pnpm run build
```

Events then go to the local preview server (and fail there) instead of PostHog.
`tests/cookie-notice.spec.ts` checks the notice in such a build and skips itself in any
other.
