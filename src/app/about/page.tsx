import { Header } from '../../components';
import { t } from '../../utils/internationalization';
import './about.css';

const About = async ({ searchParams }: { searchParams: Promise<{ locale?: string }> }) => {
  const { locale = 'en' } = await searchParams;

  return (
    <>
      <Header locale={locale} />
      <main className="about-page">
        <h1>{t(locale, 'about.title')}</h1>
        <p className="about-lead">{t(locale, 'about.description')}</p>
        <section>
          <h2>{t(locale, 'about.catalogTitle')}</h2>
          <p>{t(locale, 'about.catalogText')}</p>
        </section>
        <section>
          <h2>{t(locale, 'about.detailsTitle')}</h2>
          <p>{t(locale, 'about.detailsText')}</p>
        </section>
        <section>
          <h2>{t(locale, 'about.exportTitle')}</h2>
          <p>{t(locale, 'about.exportText')}</p>
        </section>
        <section>
          <h2>{t(locale, 'about.sourceTitle')}</h2>
          <p>
            {t(locale, 'about.sourceText')}{' '}
            <a href="https://stapi.co" target="_blank" rel="noreferrer">
              {t(locale, 'about.sourceLink')}
            </a>
          </p>
        </section>
      </main>
    </>
  );
};

export default About;
