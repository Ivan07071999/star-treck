import { createAsyncThunk } from '@reduxjs/toolkit';
import { SeasonService } from '../../app/API';
import type { Season, SelectSeason } from '../../index';

export type SeasonResponse = {
  season: SelectSeason;
};

export const fetchAllSeasons = createAsyncThunk<Season[], void, { rejectValue: string }>(
  'seasons/fetchSeasons',
  async (_, { rejectWithValue }) => {
    try {
      const response = await SeasonService.getAll();
      if (!response) {
        return rejectWithValue('There was an error loading seasons.');
      }
      return response.seasons;
    } catch (err) {
      return rejectWithValue(
        err instanceof Error ? err.message : 'There was an error loading seasons.'
      );
    }
  }
);

type FetchSelectSeasonsParams = {
  uid: string | null;
};

type ThunkApiConfig = {
  rejectValue: string;
};

export const fetchSelectSeasons = createAsyncThunk<
  SeasonResponse,
  FetchSelectSeasonsParams,
  ThunkApiConfig
>('selectSeason/fetchSelectSeasons', async ({ uid }, { rejectWithValue }) => {
  try {
    const response = await SeasonService.getSelectSeason(uid);
    if (!response) {
      return rejectWithValue('There was an error loading seasons details.');
    }
    return response;
  } catch (err) {
    return rejectWithValue(
      err instanceof Error ? err.message : 'There was an error loading seasons details.'
    );
  }
});
