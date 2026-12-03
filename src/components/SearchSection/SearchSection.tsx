import { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  MyButton,
  MyInput,
  setFilteredSeasons,
  setPageNumber,
  useAppDispatch,
  useAppSelector,
} from '../../index';
import './SearchSection.css';
import { t } from '../../utils/internationalization';

export const SearchSection = ({ locale }: { locale: string }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { allSeasons } = useAppSelector((state) => state.UIReducer);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSearch = () => {
    const query = searchQuery.trim().toLowerCase();
    if (query === '') {
      dispatch(setFilteredSeasons(allSeasons));
    } else {
      const filteredSeasons = allSeasons.filter((season) =>
        season.title.toLowerCase().includes(query.toLowerCase())
      );
      dispatch(setFilteredSeasons(filteredSeasons));
    }
    dispatch(setPageNumber(1));
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', '1');
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <search className="search-section">
      <div className="search-container">
        <MyInput
          type="text"
          placeholder={t(locale, 'placeholders.search')}
          value={searchQuery}
          onChange={handleInputChange}
          onKeyDown={handleKeyPress}
        />
        <MyButton onClick={handleSearch}>{t(locale, 'buttons.find')}</MyButton>
      </div>
    </search>
  );
};
