# Item units: fixed set, weight and volume as whole grams and milliliters

`amount` was an integer with no unit, and lists mixed grams with units. An Item now has an optional Unit from a fixed set. Weight and volume are stored only as whole `g`/`ml`; "1.5 kg" is display formatting, so each weight has one representation and `amount` stays an integer. No Unit (`null`) means unknown, not "units": the meaning of older Amounts was never recorded, so they were not migrated.

## Considered Options

- **Free text**: "g", "gr" and "grams" coexist, cannot be translated, and rule out a per-unit step.
- **Fixed set plus user-added units**: same duplicates (MCP clients never see the autocomplete), brings "kg" back next to "g", and needs ownership, rename and delete rules. Opening the set later is easy; closing it means cleaning data.
- **Decimal amounts with `kg`/`L`**: two representations of the same weight, and a type migration that older offline clients (integer only) handle badly.
