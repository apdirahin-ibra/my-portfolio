import posthog from 'posthog-js';

const apiKey = import.meta.env.VITE_POSTHOG_KEY as string | undefined;
const host = (import.meta.env.VITE_POSTHOG_HOST as string | undefined) || 'https://us.i.posthog.com';

let initialized = false;

const shouldRun = () =>
  import.meta.env.PROD &&
  Boolean(apiKey) &&
  typeof window !== 'undefined' &&
  !window.location.pathname.startsWith('/admin');

export function initPostHog() {
  if (initialized || !shouldRun()) return;
  initialized = true;
  posthog.init(apiKey as string, {
    api_host: host,
    autocapture: {
      css_selector_ignorelist: ['.pf-contact-form', '[data-ph-no-capture]'],
    },
    capture_pageview: true,
    capture_pageleave: true,
    disable_session_recording: true,
    persistence: 'localStorage+cookie',
    sanitize_properties: (props) => {
      if (typeof props?.$current_url === 'string') {
        try { if (new URL(props.$current_url).pathname.startsWith('/admin')) return {}; } catch {}
      }
      return props;
    },
  });
}

export function track(event: string, properties?: Record<string, string | number | boolean | undefined>) {
  if (!initialized) return;
  try {
    posthog.capture(event, properties ?? {});
  } catch {}
}