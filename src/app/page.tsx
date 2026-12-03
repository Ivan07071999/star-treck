import { Suspense } from 'react';
import { MainPage } from '../components/MainPage/MainPage';
import { SeasonService } from './API';
import ReduxProvider from '../providers/ReduxProvider';
import { Header } from '../components';
import { images } from '../data';
import { t } from '../utils/internationalization';
import './about/about.css';

const page = async ({ searchParams }: { searchParams: Promise<{ locale?: string }> }) => {
  const { locale = 'en' } = await searchParams;

  const data = await SeasonService.getAll();
  if (!data) {
    return (
      <>
        <Header locale={locale} />
        <main className="about-page">
          <h1>{t(locale, 'catalog.errorTitle')}</h1>
          <p className="about-lead">{t(locale, 'catalog.errorDescription')}</p>
        </main>
      </>
    );
  }

  const dataOfImages = data.seasons.map((item, index) => {
    const image = images[index] ?? images[0];
    const imageSrc =
      typeof image.src === 'string'
        ? {
            src: image.src,
            width: 300,
            height: 200,
          }
        : image.src;

    return {
      ...item,
      image: {
        id: image.id,
        alt: image.alt,
        src: imageSrc,
      },
    };
  });

  return (
    <>
      <Header locale={locale} />
      <ReduxProvider>
        <Suspense>
          <div className={`app`}>
            <MainPage seasons={dataOfImages} locale={locale} />
          </div>
        </Suspense>
      </ReduxProvider>
    </>
  );
};

export default page;
