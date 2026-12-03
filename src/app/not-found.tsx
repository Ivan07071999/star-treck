import { Header } from '../components';
import { t } from '../utils/internationalization';
import './about/about.css';

const NotFoundPage = async ({ searchParams }: { searchParams: Promise<{ locale?: string }> }) => {
  const { locale = 'en' } = await searchParams;

  return (
    <>
      <Header locale={locale} />
      <main className="about-page">
        <h1>{t(locale, '404.title')}</h1>
        <p className="about-lead">{t(locale, '404.description')}</p>
      </main>
    </>
  );
};

export default NotFoundPage;
