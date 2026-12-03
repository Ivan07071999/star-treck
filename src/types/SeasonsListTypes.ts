import type { Season } from '../index';

export type SeasonsListProps = {
  seasons: Season[];
  locale?: string;
  seasonsPerPage?: number;
  totalPages?: number;
  handlePageChange?: (pageNumber: number) => void;
};
