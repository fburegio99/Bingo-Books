
import { AppState } from '../types';
import { STORAGE_KEY, INITIAL_REWARDS } from '../constants';

export const saveState = (state: AppState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Falha ao salvar no localStorage', err);
  }
};

export const loadState = (): AppState => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return getInitialState();
    
    const parsed = JSON.parse(data);
    // Basic validation
    if (!parsed || parsed.version !== 1) return getInitialState();
    
    return parsed as AppState;
  } catch (err) {
    console.error('Falha ao carregar do localStorage', err);
    return getInitialState();
  }
};

export const resetState = () => {
  localStorage.removeItem(STORAGE_KEY);
  window.location.reload();
};

const getInitialState = (): AppState => ({
  version: 1,
  boards: [],
  rewards: INITIAL_REWARDS,
  settings: {
    pin: null,
    evitarRepetirMini: true
  }
});
