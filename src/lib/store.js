import { useEffect, useState } from 'react';

const STORAGE_KEY = 'whats-for-dinner-v1';

export const DEFAULT_STATE = {
  budget: { weekly: 150 },
  // weeks[weekKey] = { items: [...], meals: { [dayIndex]: { recipeId?, custom? } } }
  weeks: {},
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      budget: { ...DEFAULT_STATE.budget, ...parsed.budget },
      weeks: parsed.weeks || {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useAppState() {
  const [state, setState] = useState(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return [state, setState];
}

export function emptyWeek() {
  return { items: [], meals: {} };
}

export function getWeek(state, weekKey) {
  return state.weeks[weekKey] || emptyWeek();
}

// Returns a new state with `update(week)` applied to the given week.
export function updateWeek(state, weekKey, update) {
  const week = getWeek(state, weekKey);
  return { ...state, weeks: { ...state.weeks, [weekKey]: update(week) } };
}

export function newId() {
  return Math.random().toString(36).slice(2, 10);
}

export function weekPlannedTotal(week) {
  return week.items.reduce((sum, i) => sum + (i.price || 0) * (i.qty || 1), 0);
}

export function weekSpentTotal(week) {
  return week.items
    .filter((i) => i.purchased)
    .reduce((sum, i) => sum + (i.price || 0) * (i.qty || 1), 0);
}

export function exportState(state) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'whats-for-dinner-data.json';
  a.click();
  URL.revokeObjectURL(url);
}

export function importStateFile(file, setState) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!parsed.weeks) throw new Error('not a valid export');
      setState({
        ...DEFAULT_STATE,
        ...parsed,
        budget: { ...DEFAULT_STATE.budget, ...parsed.budget },
      });
    } catch {
      alert('Could not import that file — it does not look like a valid export.');
    }
  };
  reader.readAsText(file);
}
