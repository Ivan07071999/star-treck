import { useAppSelector } from '../../../hooks';
import type { Episode } from '../../../types';
import Image from 'next/image';
import { t } from '../../../utils/internationalization';
import './EpisodeList.css';

export const EpisodeList = ({
  episodes,
  locale = 'en',
}: {
  episodes: Episode[];
  locale?: string;
}) => {
  const { allSeasons, selectedSeasonUid } = useAppSelector((state) => state.UIReducer);
  const seasonImage =
    allSeasons.find((season) => season.uid === selectedSeasonUid)?.image ??
    allSeasons.find((season) => season.uid === episodes[0]?.season.uid)?.image ??
    allSeasons[0]?.image;

  return (
    <>
      <h3 className="episodes-title">{t(locale, 'episodes.title')}</h3>

      <div className="episodes-list">
        {episodes.map((episode) => (
          <div key={episode.uid} className="episode-card">
            {seasonImage && (
              <Image
                src={seasonImage.src.src}
                alt=""
                width={seasonImage.src.width}
                height={seasonImage.src.height}
                loading={'eager'}
                className="season-image"
                data-testid="episode-image"
              />
            )}
            <h4 className="episode-title">{episode.title}</h4>
            <div className="episode-meta">
              <span>
                <strong>{t(locale, 'episodes.number')}</strong> {episode.episodeNumber}
              </span>
              <span>
                <strong>{t(locale, 'episodes.releaseDate')}:</strong> {episode.usAirDate}
              </span>
              {episode.featureLength && (
                <span className="feature-badge">{t(locale, 'episodes.featureLength')}</span>
              )}
            </div>
            {episode.stardateFrom && (
              <p>
                <strong>{t(locale, 'episodes.stardate')} </strong> {episode.stardateFrom}
                {episode.stardateTo ? ` - ${episode.stardateTo}` : ''}
              </p>
            )}
            {episode.productionSerialNumber && (
              <p>
                <strong>{t(locale, 'episodes.productionNumber')} </strong>{' '}
                {episode.productionSerialNumber}
              </p>
            )}
          </div>
        ))}
      </div>
    </>
  );
};
