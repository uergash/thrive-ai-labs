// MVP reaction store — localStorage-backed, single device.
// To upgrade: swap getReactions / toggleReaction implementations with
// fetch() against an API route backed by Upstash Redis or a Thrive endpoint.
// The component contract (counts + mine) stays the same.

export type ReactionKey = "fire" | "mindblown" | "thinking" | "eyes";

type Store = {
  counts: Record<ReactionKey, number>;
  mine: ReactionKey[];
};

const STORAGE_PREFIX = "tal:reactions:";

const empty = (): Store => ({
  counts: { fire: 0, mindblown: 0, thinking: 0, eyes: 0 },
  mine: [],
});

function read(slug: string): Store {
  if (typeof window === "undefined") return empty();
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + slug);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as Store;
    return { ...empty(), ...parsed };
  } catch {
    return empty();
  }
}

function write(slug: string, store: Store) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_PREFIX + slug, JSON.stringify(store));
}

export function getReactions(slug: string): Store {
  return read(slug);
}

export function toggleReaction(slug: string, key: ReactionKey): Store {
  const store = read(slug);
  const mineSet = new Set(store.mine);
  if (mineSet.has(key)) {
    mineSet.delete(key);
    store.counts[key] = Math.max(0, store.counts[key] - 1);
  } else {
    mineSet.add(key);
    store.counts[key] = store.counts[key] + 1;
  }
  const next: Store = { counts: store.counts, mine: Array.from(mineSet) };
  write(slug, next);
  return next;
}
