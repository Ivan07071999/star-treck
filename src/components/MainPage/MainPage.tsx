'use client';
import './mainPage.css';
import { Loader, Pagination, SeasonDetails } from '../index';
import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { SeasonsList } from '../index';
import { SelectedItemsBar } from '../index';
import { SearchSection } from '../SearchSection/SearchSection';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { setAllSeasons, setPageNumber, setSelectedSeasonUid } from '../../store';
import { Season } from '../../types';
import { t } from '../../utils/internationalization';

export const MainPage = ({ seasons, locale }: { seasons: Season[]; locale: string }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { pageNumber, filteredSeasons, allSeasons } = useAppSelector((state) => state.UIReducer);
  const [seasonsPerPage] = useState<number>(9);

  useEffect(() => {
    const replaceSearchParams = (params: URLSearchParams) => {
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname);
    };

    const rawPage = searchParams.get('page');
    const page = Number(rawPage);
    if (rawPage && Number.isInteger(page) && page > 0) {
      dispatch(setPageNumber(page));
    }

    const rawSeasonId = searchParams.get('seasonId');
    const seasonId = rawSeasonId?.trim() ?? '';

    if (!seasonId) {
      if (rawSeasonId) {
        const params = new URLSearchParams(searchParams.toString());
        params.delete('seasonId');
        replaceSearchParams(params);
      }
      dispatch(setSelectedSeasonUid(null));
      return;
    }

    if (allSeasons.length > 0 && !allSeasons.some((season) => season.uid === seasonId)) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete('seasonId');
      replaceSearchParams(params);
      dispatch(setSelectedSeasonUid(null));
      return;
    }

    dispatch(setSelectedSeasonUid(seasonId));
  }, [dispatch, searchParams, allSeasons, pathname, router]);

  useEffect(() => {
    if (seasons.length > 0 && allSeasons.length === 0) {
      dispatch(setAllSeasons(seasons));
    }
  }, [seasons, allSeasons.length, dispatch]);

  const handlePageChange = (pageNumber: number) => {
    dispatch(setPageNumber(pageNumber));
    const url = new URL(window.location.href);
    url.searchParams.set('page', pageNumber.toString());
    window.history.pushState({}, '', url.toString());
  };

  const lastSeasonIndex = pageNumber * seasonsPerPage;
  const firstSeasonIndex = lastSeasonIndex - seasonsPerPage;
  const currentSeasons = filteredSeasons.slice(firstSeasonIndex, lastSeasonIndex);

  return (
    <main className="main-page">
      <SearchSection locale={locale} />
      <section className="content-container">
        {allSeasons.length === 0 ? (
          <Loader />
        ) : filteredSeasons.length === 0 ? (
          <>
            <p className="empty-results">{t(locale, 'search.empty')}</p>
            <SeasonDetails locale={locale} />
          </>
        ) : (
          <>
            <SeasonsList seasons={currentSeasons} locale={locale} />
            <SeasonDetails locale={locale} />
          </>
        )}
      </section>
      <Pagination
        seasonsPerPage={seasonsPerPage}
        totalPages={filteredSeasons.length}
        handlePageChange={handlePageChange}
      />
      <SelectedItemsBar />
    </main>
  );
};
