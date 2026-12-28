import { z } from 'zod';

/** Weight and volume exist only as g/ml, see docs/adr/0001-item-units.md. */
const WEIGHT_AND_VOLUME_UNITS = ['g', 'ml'] as const;

export const UNITS = [
  ...WEIGHT_AND_VOLUME_UNITS,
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

export function isWeightOrVolume(unit: Unit | null): boolean {
  return WEIGHT_AND_VOLUME_UNITS.some((candidate) => candidate === unit);
}
