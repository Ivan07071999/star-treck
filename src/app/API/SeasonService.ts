import { ApiResponse, ResponseType } from '../../types';
const isSeasonList = (value: unknown): value is ApiResponse => {
  if (!value || typeof value !== 'object') {
    return false;
  }

  return Array.isArray((value as ApiResponse).seasons);
};

export class SeasonService {
  static async getAll(): Promise<ApiResponse | null> {
    try {
      const url = new URL('https://stapi.co/api/v1/rest/season/search');
      const response = await fetch(url);
      if (!response.ok) {
        return null;
      }

      const data: unknown = await response.json();
      return isSeasonList(data) ? data : null;
    } catch {
      return null;
    }
  }

  static async getSelectSeason(uid: string | null): Promise<ResponseType | null> {
    if (!uid) {
      return null;
    }

    try {
      const response = await fetch(`https://stapi.co/api/v1/rest/season?uid=${uid}`);
      if (!response.ok) {
        return null;
      }

      const data: unknown = await response.json();
      if (!data || typeof data !== 'object' || !('season' in data)) {
        return null;
      }

      return data as ResponseType;
    } catch {
      return null;
    }
  }
}
