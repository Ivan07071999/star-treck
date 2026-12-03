import Link from 'next/link';
import { Suspense } from 'react';
import { Navbar } from '../../../index';
import './header.css';
import ReduxProvider from '../../../providers/ReduxProvider';
import ThemeButton from './ThemeButton';
import CacheCleaner from './Cleaner';
import { LocaleSwitch } from './LocaleSwitch';
import { t } from '../../../utils/internationalization';

export const Header = ({ locale }: { locale: string }) => {
  return (
    <header className="header">
      <h1 className="title">
        <Link href={`/?locale=${locale}`} className="title-link">
          {t(locale, 'title')}
        </Link>
      </h1>
      <Suspense fallback={<div>Loading...</div>}>
        <Navbar locale={locale} />
        <LocaleSwitch locale={locale} />
      </Suspense>
      <Suspense>
        <ReduxProvider>
          <CacheCleaner locale={locale} />
          <ThemeButton />
        </ReduxProvider>
      </Suspense>
    </header>
  );
};
