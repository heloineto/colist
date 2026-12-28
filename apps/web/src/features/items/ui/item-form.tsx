import {
  ActionIcon,
  Button,
  Drawer,
  TextInput,
  Textarea,
  Tooltip,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useDisclosure } from '@mantine/hooks';
import {
  HashIcon,
  type Icon,
  NumberCircleEightIcon,
  NumberCircleFiveIcon,
  NumberCircleFourIcon,
  NumberCircleNineIcon,
  NumberCircleOneIcon,
  NumberCircleSevenIcon,
  NumberCircleSixIcon,
  NumberCircleThreeIcon,
  NumberCircleTwoIcon,
  TextAlignLeftIcon,
} from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelectedList } from '@/entities/list';
import { type ItemAmount, formatAmount } from '@/features/items/lib/amount';
import { useItemForm } from '@/features/items/model/item-form-context';
import { AmountModal } from '@/features/items/ui/amount-modal';
import { CategoryButton } from '@/features/items/ui/category-picker';
import {
  useItemsCreate,
  useItemsDelete,
  useItemsUpdate,
} from '@/shared/api/generated/items/items';
import { confirmDelete } from '@/shared/ui/confirm';

const NUMBER_ICONS: Icon[] = [
  NumberCircleOneIcon,
  NumberCircleTwoIcon,
  NumberCircleThreeIcon,
  NumberCircleFourIcon,
  NumberCircleFiveIcon,
  NumberCircleSixIcon,
  NumberCircleSevenIcon,
  NumberCircleEightIcon,
  NumberCircleNineIcon,
];

const EMPTY = {
  name: '',
  details: '',
  amount: 1,
  unit: null as ItemAmount['unit'],
  categoryId: null as number | null,
};

export function ItemForm() {
  const { t } = useTranslation();
  const { opened, payload: item, close } = useItemForm();
  const { listId } = useSelectedList();
  const [detailsOpened, setDetailsOpened] = useState(false);
  const [amountOpened, amountModal] = useDisclosure(false);
  const detailsRef = useRef<HTMLTextAreaElement>(null);
  const form = useForm({ initialValues: EMPTY });

  useEffect(() => {
    if (!opened) return;
    form.setValues(
      item
        ? {
            name: item.name,
            details: item.details ?? '',
            amount: item.amount,
            unit: item.unit,
            categoryId: item.categoryId,
          }
        : EMPTY
    );
    setDetailsOpened(Boolean(item?.details));
  }, [opened, item]);

  const create = useItemsCreate();
  const update = useItemsUpdate();
  const remove = useItemsDelete();

  const submit = form.onSubmit((values) => {
    if (listId === null) return;
    const data = {
      name: values.name.trim(),
      amount: values.amount,
      unit: values.unit,
      categoryId: values.categoryId,
      details: values.details.trim() || null,
    };
    if (item) update.mutate({ listId, itemId: item.id, data });
    else {
      create.mutate({
        listId,
        data: { ...data, clientId: crypto.randomUUID() },
      });
    }
    close();
  });

  const toggleDetails = () => {
    if (detailsOpened) {
      form.setFieldValue('details', '');
      setDetailsOpened(false);
      return;
    }
    setDetailsOpened(true);
    setTimeout(() => detailsRef.current?.focus(), 0);
  };

  const { amount, unit } = form.values;
  const NumberIcon = unit ? undefined : NUMBER_ICONS[amount - 1];
  const AmountIcon = NumberIcon ?? HashIcon;

  return (
    <Drawer
      opened={opened}
      onClose={close}
      position="bottom"
      withCloseButton={false}
      classNames={{ content: 'rounded-t-lg! h-fit!', body: 'pt-2!' }}
    >
      <form className="flex flex-col" onSubmit={submit}>
        <TextInput
          variant="unstyled"
          size="lg"
          type="search"
          data-autofocus
          autoComplete="off"
          placeholder={t('items.newItem')}
          classNames={{ input: 'h-9! min-h-9!' }}
          {...form.getInputProps('name')}
        />
        <Textarea
          ref={detailsRef}
          variant="unstyled"
          autosize
          placeholder={t('items.addDetails')}
          className={detailsOpened ? '-mt-2' : 'hidden'}
          classNames={{ input: 'text-gray-800! dark:text-dark-100!' }}
          {...form.getInputProps('details')}
        />
        <div className="flex flex-wrap items-center gap-y-2">
          <div className="-ml-2 flex items-center">
            <Tooltip label={t('items.details')}>
              <ActionIcon
                variant={detailsOpened ? 'light' : 'subtle'}
                size="lg"
                color={detailsOpened ? undefined : 'gray'}
                onClick={toggleDetails}
                aria-label={t('items.details')}
              >
                <TextAlignLeftIcon size="1.25rem" />
              </ActionIcon>
            </Tooltip>
            <Tooltip label={t('items.amount.title')}>
              <ActionIcon
                className="w-auto! px-1.5!"
                variant="subtle"
                size="lg"
                color="gray"
                onClick={amountModal.open}
                aria-label={t('items.amount.title')}
              >
                <AmountIcon size="1.25rem" />
                {!NumberIcon && (
                  <span className="text-dimmed ml-1.5 text-sm">
                    {formatAmount({ amount, unit })}
                  </span>
                )}
              </ActionIcon>
            </Tooltip>
            {listId !== null && (
              <CategoryButton
                listId={listId}
                value={form.values.categoryId}
                onChange={(categoryId) =>
                  form.setFieldValue('categoryId', categoryId)
                }
              />
            )}
          </div>
          <div className="ml-auto flex items-center gap-2">
            {item && listId !== null && (
              <Button
                color="red"
                variant="light"
                onClick={() =>
                  confirmDelete(
                    t('items.deleteLabel', { name: item.name }),
                    () => {
                      remove.mutate({ listId, itemId: item.id });
                      close();
                    }
                  )
                }
              >
                {t('common.remove')}
              </Button>
            )}
            <Button
              type="submit"
              variant={item ? 'light' : 'subtle'}
              className="-mr-2"
              px={item ? undefined : 'xs'}
              disabled={!form.values.name.trim()}
            >
              {item ? t('common.save') : t('common.add')}
            </Button>
          </div>
        </div>
      </form>
      <AmountModal
        opened={amountOpened}
        value={{ amount, unit }}
        onChange={(next) => form.setValues(next)}
        onClose={amountModal.close}
      />
    </Drawer>
  );
}
