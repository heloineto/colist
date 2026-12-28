import i18next from 'i18next';
import { beforeAll, describe, expect, it } from 'vitest';
import {
  type ItemAmount,
  changedFields,
  decrease,
  formatAmount,
  increase,
} from '@/features/items/lib/amount';
import { en } from '@/shared/i18n/locales/en';
import { pt } from '@/shared/i18n/locales/pt';

beforeAll(async () => {
  await i18next.init({
    lng: 'pt',
    resources: { pt: { translation: pt }, en: { translation: en } },
  });
});

const amountOf = (amount: number, unit: ItemAmount['unit']) => ({
  amount,
  unit,
});

describe('formatAmount', () => {
  it.each([
    [3000, null, '3000'],
    [999, 'g', '999 g'],
    [1000, 'g', '1 kg'],
    [1275, 'g', '1,275 kg'],
    [1500, 'ml', '1,5 L'],
    [24, 'unit', '24 un'],
    [1, 'package', '1 pacote'],
    [3, 'package', '3 pacotes'],
    [1_000_000, 'package', '1000000 pacotes'],
  ] as const)('%s %s is "%s"', (amount, unit, expected) => {
    expect(formatAmount(amountOf(amount, unit))).toBe(expected);
  });

  it('follows the language', async () => {
    await i18next.changeLanguage('en');
    expect(formatAmount(amountOf(1500, 'g'))).toBe('1.5 kg');
    expect(formatAmount(amountOf(2, 'box'))).toBe('2 boxes');
    await i18next.changeLanguage('pt');
  });
});

describe('increase and decrease', () => {
  it.each([
    [1, 'g', 100, 1],
    [75, 'g', 100, 75],
    [100, 'ml', 200, 100],
    [1275, 'g', 1300, 1200],
    [1, null, 2, 1],
    [3, 'package', 4, 2],
  ] as const)(
    '%s %s goes up to %s and down to %s',
    (amount, unit, up, down) => {
      expect(increase(amountOf(amount, unit))).toBe(up);
      expect(decrease(amountOf(amount, unit))).toBe(down);
    }
  );
});

describe('changedFields', () => {
  it('leaves untouched fields out and keeps a cleared unit', () => {
    const before = amountOf(1500, 'g');
    expect(changedFields(before, before)).toEqual({});
    expect(changedFields(before, amountOf(2000, 'g'))).toEqual({
      amount: 2000,
    });
    expect(changedFields(before, amountOf(1500, null))).toEqual({ unit: null });
  });
});
