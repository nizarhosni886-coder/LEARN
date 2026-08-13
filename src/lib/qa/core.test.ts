import { describe, expect, it } from 'vitest';
import { evaluateCalc } from '@/lib/tools/calc-eval';
import { cacheGet, cacheSet, cachedFetch } from '@/lib/cache';
import { normalizeInterfaceLocale } from '@/lib/locale';

describe('evaluateCalc', () => {
  it('evaluates basic arithmetic', () => {
    expect(evaluateCalc('2+3*4')).toBe(14);
  });
});

describe('cache', () => {
  it('stores and retrieves within TTL', async () => {
    cacheSet('test', 42, 1000);
    expect(cacheGet('test')).toBe(42);
    const v = await cachedFetch('fetch-test', 1000, async () => 'hello');
    expect(v).toBe('hello');
    expect(await cachedFetch('fetch-test', 1000, async () => 'other')).toBe('hello');
  });
});

describe('normalizeInterfaceLocale', () => {
  it('defaults unknown to fr', () => {
    expect(normalizeInterfaceLocale('xx')).toBe('fr');
    expect(normalizeInterfaceLocale('en')).toBe('en');
  });
});
