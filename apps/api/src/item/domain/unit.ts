import { z } from 'zod';

/** Weight and volume exist only as g/ml, see docs/adr/0001-item-units.md. */
const MEASURE_UNITS = ['g', 'ml'] as const;

export const UNITS = [
  ...MEASURE_UNITS,
  'unit',
  'package',
  'box',
  'bottle',
  'can',
  'dozen',
  'bunch',
  'tray',
] as const;
export const UnitSchema = z.enum(UNITS);
export type Unit = z.infer<typeof UnitSchema>;

export function isMeasureUnit(unit: Unit | null): boolean {
  return MEASURE_UNITS.some((measure) => measure === unit);
}
