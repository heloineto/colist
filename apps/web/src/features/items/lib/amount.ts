import i18next from 'i18next';
import {
  type ItemsDtoOutputItem,
  ItemsDtoOutputItemUnit,
} from '@/shared/api/generated/models';

export type ItemAmount = Pick<ItemsDtoOutputItem, 'amount' | 'unit'>;

export const UNITS = Object.values(ItemsDtoOutputItemUnit);

const LARGE_UNITS = { g: 'kg', ml: 'L' } as const;
const LARGE_SIZE = 1000;
const WEIGHT_OR_VOLUME_STEP = 100;

function isWeightOrVolume(
  unit: ItemAmount['unit']
): unit is keyof typeof LARGE_UNITS {
  return unit !== null && unit in LARGE_UNITS;
}

/** "24", "500 g", "1,5 kg", "3 pacotes", in the current language. */
export function formatAmount({ amount, unit }: ItemAmount) {
  if (!unit) return String(amount);
  if (!isWeightOrVolume(unit)) {
    return i18next.t(`items.unitAmounts.${unit}`, { count: amount });
  }
  if (amount < LARGE_SIZE) return `${amount} ${unit}`;

  const large = new Intl.NumberFormat(i18next.language, {
    maximumFractionDigits: 3,
  }).format(amount / LARGE_SIZE);
  return `${large} ${LARGE_UNITS[unit]}`;
}

function stepOf(unit: ItemAmount['unit']) {
  return isWeightOrVolume(unit) ? WEIGHT_OR_VOLUME_STEP : 1;
}

/** Next multiple of the unit's step, so 1 g goes to 100 g, not 101 g. */
export function increase({ amount, unit }: ItemAmount) {
  const step = stepOf(unit);
  return (Math.floor(amount / step) + 1) * step;
}

/** Previous multiple of the unit's step; at or below one step, stays put. */
export function decrease({ amount, unit }: ItemAmount) {
  const step = stepOf(unit);
  if (amount <= step) return amount;
  return (Math.ceil(amount / step) - 1) * step;
}

/** Only what the user changed, so a concurrent edit to the other field survives. */
export function changedFields(
  before: ItemAmount,
  after: ItemAmount
): Partial<ItemAmount> {
  return {
    ...(after.amount !== before.amount && { amount: after.amount }),
    ...(after.unit !== before.unit && { unit: after.unit }),
  };
}
