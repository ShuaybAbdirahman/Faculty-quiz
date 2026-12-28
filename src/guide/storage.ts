const KEY = "hagaha-kulliyadda-v1";

export interface Persisted {
  phase: number;
  answers: Record<string, number>;
  qIndex: number;
  pro: boolean;
  demoUnlock: boolean;
  checklist: Record<string, boolean>;
  facultyFilter: string;
}

const empty: Persisted = {
  phase: 0,
  answers: {},
  qIndex: 0,
  pro: false,
  demoUnlock: false,
  checklist: {},
  facultyFilter: "",
};

export function loadState(): Persisted {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...empty };
    return { ...empty, ...JSON.parse(raw) };
  } catch {
    return { ...empty };
  }
}

export function saveState(s: Persisted) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

export function resetState(): Persisted {
  localStorage.removeItem(KEY);
  return { ...empty };
}
