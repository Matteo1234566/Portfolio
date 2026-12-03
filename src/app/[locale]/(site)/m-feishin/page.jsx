import { getTranslations } from 'next-intl/server';
import MFeishinPageClient from './MFeishinPageClient';
import MFeishinSchema from './MFeishinSchema';
import PageBreadcrumbs from '@/components/PageBreadcrumbs';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'MFeishin' });
  const isItalian = locale === 'it';
  const title = isItalian
    ? 'm-feishin | Client Android e Android TV per Navidrome, Jellyfin e Subsonic'
    : 'm-feishin | Android & Android TV Client for Navidrome, Jellyfin & Subsonic';

  return {
    title,
    description: t('description'),
    alternates: {
      canonical: `/${locale}/m-feishin`,
      languages: { en: '/en/m-feishin', it: '/it/m-feishin', 'x-default': '/it/m-feishin' },
    },
    openGraph: {
      images: ['/opengraph-image'],
      title,
      description: t('description'),
      type: 'website',
      locale: isItalian ? 'it_IT' : 'en_US',
      alternateLocale: isItalian ? ['en_US'] : ['it_IT'],
      siteName: 'DevOP',
      url: `/${locale}/m-feishin`,
    },
    twitter: {
      images: ['/twitter-image'],
      card: 'summary_large_image',
      title,
      description: t('description'),
    },
  };
}

export default async function MFeishinPage({ params }) {
  const { locale } = await params;
  return (
    <>
      <PageBreadcrumbs locale={locale} items={[{ name: 'm-feishin', href: `/${locale}/m-feishin` }]} />
      <MFeishinSchema locale={locale} />
      <MFeishinPageClient />
    </>
  );
}
