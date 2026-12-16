/**
 * The cookie question (CookieNotice.astro): starts analytics and wires the notice and the
 * controls that reopen it. Loaded only by a page that has the notice.
 */
import {
  getConsent,
  setConsent,
  startAnalytics,
  type AnalyticsOptions,
} from '@sierragridteam/design-system/lib/analytics';

const notice = document.querySelector<HTMLElement>('[data-cookie-notice]');
if (notice) {
  startAnalytics(JSON.parse(notice.dataset.options ?? '{}') as AnalyticsOptions);
  const settings = () => document.querySelectorAll<HTMLElement>('[data-cookie-settings]');
  // The control that asked for the question again; focus returns to it.
  let opener: HTMLElement | null = null;

  void getConsent().then((consent) => {
    // Not running here (a preview, a host that is not listed): ask nothing.
    if (consent === 'off') return;
    notice.addEventListener('click', (event) => {
      const answer = (event.target as Element).closest<HTMLElement>('[data-cookie-answer]')?.dataset
        .cookieAnswer;
      if (!answer) return;
      setConsent(answer === 'allow');
      const hadFocus = notice.contains(document.activeElement);
      notice.hidden = true;
      // Back to the control that asked. At the first ask there is none: focus stays where
      // the reader is, and the page does not jump to the footer.
      if (hadFocus) opener?.focus();
      opener = null;
    });
    for (const control of settings()) {
      control.hidden = false;
      control.addEventListener('click', () => {
        opener = control;
        notice.hidden = false;
        notice.querySelector<HTMLElement>('[data-cookie-answer]')?.focus();
      });
    }
    if (consent === 'pending') notice.hidden = false;
  });
}
