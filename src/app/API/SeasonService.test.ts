import { SeasonService } from './SeasonService';

const mockFetch = (response: Partial<Response> | Error) => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockImplementation(() => {
      if (response instanceof Error) {
        return Promise.reject(response);
      }
      return Promise.resolve(response);
    })
  );
};

describe('SeasonService.getAll', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns null when the request fails', async () => {
    mockFetch(new Error('network'));

    await expect(SeasonService.getAll()).resolves.toBeNull();
  });

  it('returns null when the status is not ok', async () => {
    mockFetch({
      ok: false,
      json: async () => ({ seasons: [] }),
    });

    await expect(SeasonService.getAll()).resolves.toBeNull();
  });

  it('returns null when the body is not JSON', async () => {
    mockFetch({
      ok: true,
      json: async () => {
        throw new SyntaxError('Unexpected token');
      },
    });

    await expect(SeasonService.getAll()).resolves.toBeNull();
  });

  it('returns null when seasons are missing', async () => {
    mockFetch({
      ok: true,
      json: async () => ({ page: {} }),
    });

    await expect(SeasonService.getAll()).resolves.toBeNull();
  });

  it('returns the payload when seasons are present', async () => {
    const payload = { seasons: [{ uid: 'season-1' }] };
    mockFetch({
      ok: true,
      json: async () => payload,
    });

    await expect(SeasonService.getAll()).resolves.toEqual(payload);
  });
});

describe('SeasonService.getSelectSeason', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns null when uid is missing', async () => {
    await expect(SeasonService.getSelectSeason(null)).resolves.toBeNull();
  });

  it('returns null when the request fails', async () => {
    mockFetch(new Error('network'));

    await expect(SeasonService.getSelectSeason('season-1')).resolves.toBeNull();
  });

  it('returns null when the status is not ok', async () => {
    mockFetch({
      ok: false,
      json: async () => ({ season: { uid: 'season-1' } }),
    });

    await expect(SeasonService.getSelectSeason('season-1')).resolves.toBeNull();
  });

  it('returns null when the body has no season', async () => {
    mockFetch({
      ok: true,
      json: async () => ({ page: {} }),
    });

    await expect(SeasonService.getSelectSeason('season-1')).resolves.toBeNull();
  });

  it('returns the payload when a season is present', async () => {
    const payload = { season: { uid: 'season-1' } };
    mockFetch({
      ok: true,
      json: async () => payload,
    });

    await expect(SeasonService.getSelectSeason('season-1')).resolves.toEqual(payload);
  });
});
