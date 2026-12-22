import { useCallback, useEffect, useState, type DependencyList } from 'react';

interface QueryState<T> {
  data: T | null;
  error: Error | null;
  loading: boolean;
}

/** Runs `load` when `deps` change and ignores replies that arrive out of order. */
export function useQuery<T>(load: () => Promise<T>, deps: DependencyList) {
  const [state, setState] = useState<QueryState<T>>({ data: null, error: null, loading: true });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setState((prev) => ({ ...prev, error: null, loading: true }));
    load()
      .then((data) => !cancelled && setState({ data, error: null, loading: false }))
      .catch((err: unknown) => {
        if (cancelled) return;
        const error = err instanceof Error ? err : new Error('Something went wrong.');
        setState({ data: null, error, loading: false });
      });
    return () => {
      cancelled = true;
    };
    // `load` is a new function on every render, so the caller's deps decide.
  }, [...deps, attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, reload };
}
