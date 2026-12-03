'use client';
import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { setupStore } from '../store';
import { replaceItems, type SelectedItem } from '../store/reducers/SelectedItemsSlice';

const store = setupStore();
const STORAGE_KEY = 'selected-seasons';
let persistenceStarted = false;

const isSelectedItem = (value: unknown): value is SelectedItem => {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const item = value as Record<string, unknown>;
  return (
    typeof item.uid === 'string' &&
    typeof item.title === 'string' &&
    typeof item.seriesTitle === 'string' &&
    typeof item.seasonNumber === 'number' &&
    (typeof item.numberOfEpisodes === 'number' || item.numberOfEpisodes === null) &&
    typeof item.url === 'string'
  );
};

const readStoredItems = (): SelectedItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isSelectedItem);
  } catch {
    return [];
  }
};

const startSelectedItemsPersistence = () => {
  if (persistenceStarted) {
    return;
  }

  persistenceStarted = true;
  const items = readStoredItems();
  if (items.length > 0) {
    store.dispatch(replaceItems(items));
  }

  store.subscribe(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState().selectedItemsReducer.items));
  });
};

export default function ReduxProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    startSelectedItemsPersistence();
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
