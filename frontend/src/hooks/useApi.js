/**
 * useApi – Generic hook for API data fetching.
 *
 * Manages loading, error, and data states for any async fetch function.
 * Unwraps the standard { success, message, data } response envelope.
 *
 * Usage:
 *   const { data, loading, error, refetch } = useApi(getDestinations);
 */

import { useState, useEffect, useCallback } from 'react';

export default function useApi(fetchFn, { immediate = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const execute = useCallback(
    async (...args) => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetchFn(...args);
        // The Axios interceptor already unwraps to response.data,
        // which is our { success, message, data } envelope.
        setData(response.data);
        return response.data;
      } catch (err) {
        const message = err?.message || 'An unexpected error occurred';
        setError(message);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [fetchFn]
  );

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  return { data, loading, error, refetch: execute };
}
