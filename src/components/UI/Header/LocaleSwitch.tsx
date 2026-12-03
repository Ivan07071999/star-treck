'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';

const LOCALES = [
  { code: 'en', label: 'En' },
  { code: 'ru', label: 'Ru' },
] as const;

export const LocaleSwitch = ({ locale }: { locale: string }) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return (
    <div className="locale-switch">
      {LOCALES.map(({ code, label }) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('locale', code);
        const active = locale === code;

        return (
          <Link
            key={code}
            href={`${pathname}?${params.toString()}`}
            className={active ? 'locale-link locale-link--active' : 'locale-link'}
            aria-current={active ? 'true' : undefined}
            hrefLang={code}
          >
            {label}
          </Link>
        );
      })}
    </div>
  );
};
