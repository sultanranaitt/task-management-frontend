import { useState, useCallback } from 'react';

export function useAsync<TArgs extends any[], TResult>() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(
    async (fn: (...args: TArgs) => Promise<TResult>, ...args: TArgs) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fn(...args);
        setLoading(false);
        return res;
      } catch (err: any) {
        setError(err?.message || String(err));
        setLoading(false);
        throw err;
      }
    },
    []
  );

  return { loading, error, run } as const;
}
