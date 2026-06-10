type CacheEntry<T> = {
  value: T;
  expires: number;
};

export class Cache {
  private store = new Map<string, CacheEntry<any>>();

  set<T>(key: string, value: T, ttlMs: number) {
    this.store.set(key, {
      value,
      expires: Date.now() + ttlMs,
    });
  }

  get<T>(key: string): T | null {
    const item = this.store.get(key);
    if (!item) return null;
    if (Date.now() > item.expires) {
      this.store.delete(key);
      return null;
    }
    return item.value;
  }
}

export const cache = new Cache();