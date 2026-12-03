import { SeasonsListProps } from '../../../types';
import { SeasonCard } from '../SeasonCard';
import './SeasonsList.css';

export const SeasonsList = ({ seasons, locale = 'en' }: SeasonsListProps) => {
  return (
    <div className="main-wrapper">
      <div className="seasons-grid">
        {seasons.map((season) => {
          return <SeasonCard key={season.uid} season={season} locale={locale} />;
        })}
      </div>
    </div>
  );
};
