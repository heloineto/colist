import { ActionIcon, Chip, Modal, NumberInput } from '@mantine/core';
import { HashIcon, MinusIcon, PlusIcon } from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';
import {
  type ItemAmount,
  UNITS,
  decrease,
  increase,
} from '@/features/items/lib/amount';
import { ModalHeader } from '@/shared/ui/modal-header';

type Props = {
  opened: boolean;
  value: ItemAmount;
  onChange: (value: ItemAmount) => void;
  onClose: () => void;
};

/** Same steps as the buttons; Mantine's own would take 1 g to 101 g. */
const ARROW_STEPS: Partial<Record<string, (value: ItemAmount) => number>> = {
  ArrowUp: increase,
  ArrowDown: decrease,
};

export function AmountModal({ opened, value, onChange, onClose }: Props) {
  const { t } = useTranslation();
  const setAmount = (amount: number) => onChange({ ...value, amount });

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      withCloseButton={false}
      classNames={{ body: 'p-0!' }}
      size="xs"
    >
      <ModalHeader
        icon={<HashIcon />}
        title={t('items.amount.title')}
        description={t('items.amount.description')}
      />
      <div className="flex justify-center p-4">
        <ActionIcon
          size={50}
          variant="default"
          className="rounded-r-none!"
          onClick={() => setAmount(decrease(value))}
          aria-label="-"
        >
          <MinusIcon size="1.25rem" weight="bold" />
        </ActionIcon>
        <NumberInput
          size="lg"
          hideControls
          min={1}
          withKeyboardEvents={false}
          onKeyDown={(event) => {
            const step = ARROW_STEPS[event.key];
            if (!step) return;
            event.preventDefault();
            setAmount(step(value));
          }}
          allowDecimal={false}
          w={100}
          value={value.amount}
          onChange={(next) => setAmount(Math.max(1, Number(next) || 1))}
          selectAllOnFocus
          classNames={{ input: 'text-center! rounded-none!' }}
        />
        <ActionIcon
          size={50}
          variant="default"
          className="rounded-l-none!"
          onClick={() => setAmount(increase(value))}
          aria-label="+"
        >
          <PlusIcon size="1.25rem" weight="bold" />
        </ActionIcon>
      </div>
      <div className="flex flex-wrap justify-center gap-2 px-4 pb-4">
        {UNITS.map((unit) => (
          <Chip
            key={unit}
            checked={value.unit === unit}
            onChange={(checked) =>
              onChange({ ...value, unit: checked ? unit : null })
            }
          >
            {t(`items.units.${unit}`)}
          </Chip>
        ))}
      </div>
    </Modal>
  );
}
