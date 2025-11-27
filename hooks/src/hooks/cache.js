// hooks/cache.js

const cache = new Map();

/**
 * Saves data with a timestamp
 */
export function setCache(key, data, ttl = 5000) {
  cache.set(key, {
    data,
    expiry: Date.now() + ttl, // expiry in ms
  });
}

/**
 * Returns valid cached data or null if expired/missing
 */
export function getCache(key) {
  const entry = cache.get(key);

  if (!entry) return null;

  if (Date.now() > entry.expiry) {
    cache.delete(key);
    return null;
  }

  return entry.data;
}
