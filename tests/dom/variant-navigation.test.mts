import { describe, expect, it } from 'vitest';

import {
  VARIANT_SWITCHER_DASHBOARD_URLS,
  selfHostedVariantUrl,
  variantSwitcherHref,
} from '@/app/panel-layout';

describe('variant switcher navigation', () => {
  it('sends every non-local variant switcher target to its dashboard route', () => {
    for (const [variant, expected] of Object.entries(VARIANT_SWITCHER_DASHBOARD_URLS)) {
      expect(
        variantSwitcherHref(
          variant as keyof typeof VARIANT_SWITCHER_DASHBOARD_URLS,
          variant === 'full' ? 'tech' : 'full',
          false,
        ),
      ).toBe(expected);
      expect(new URL(expected).pathname).toBe('/dashboard');
    }
  });

  it('does not navigate for local development or the active variant', () => {
    expect(variantSwitcherHref('tech', 'full', true)).toBe('#');
    expect(variantSwitcherHref('tech', 'tech', false)).toBe('#');
  });

  it('keeps self-hosted installs on their own domain (ALTES)', () => {
    const loc = (hostname: string) => ({ hostname, protocol: 'https:', port: '' });
    expect(selfHostedVariantUrl('tech', loc('veille.aladints.com'))).toBe('https://tech.veille.aladints.com/');
    expect(selfHostedVariantUrl('finance', loc('tech.veille.aladints.com'))).toBe('https://finance.veille.aladints.com/');
    expect(selfHostedVariantUrl('full', loc('energy.veille.aladints.com'))).toBe('https://veille.aladints.com/');
    expect(selfHostedVariantUrl('tech', loc('www.worldmonitor.app'))).toBeNull();
    expect(selfHostedVariantUrl('tech', loc('localhost'))).toBeNull();
  });
});
