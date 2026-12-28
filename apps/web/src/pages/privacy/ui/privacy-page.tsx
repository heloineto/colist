import { Anchor } from '@mantine/core';
import { useTranslation } from 'react-i18next';

const CONTACT_EMAIL = 'hey@heloineto.com';

/** Public: Google's OAuth consent screen links here. */
export function PrivacyPage() {
  const { t } = useTranslation();
  const sections = Object.values(
    t('privacy.sections', { returnObjects: true })
  );

  return (
    <main className="dark:bg-dark-900 min-h-dvh bg-gray-50 px-4 py-8">
      <article className="mx-auto flex max-w-prose flex-col gap-6">
        <header>
          <Anchor href="/">{t('auth.appTitle')}</Anchor>
          <h1 className="text-2xl font-bold">{t('privacy.title')}</h1>
          <p className="text-dimmed text-sm">{t('privacy.updated')}</p>
        </header>
        <p>{t('privacy.intro')}</p>
        {sections.map(({ title, body }) => (
          <section key={title}>
            <h2 className="text-lg font-semibold">{title}</h2>
            <p>{body}</p>
          </section>
        ))}
        <p>
          {t('privacy.contact')}:{' '}
          <Anchor href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</Anchor>
        </p>
      </article>
    </main>
  );
}
