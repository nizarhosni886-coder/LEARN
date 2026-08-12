import { useEffect, useState, useCallback } from 'react';

// Lightweight hash-based router. Routes look like #/dashboard, #/learn/lesson/123.
// We use hash routing to avoid server config for deep links.

export interface Route {
  path: string;
  segments: string[];
  params: Record<string, string>;
}

function parseHash(): Route {
  const hash = window.location.hash.slice(1) || '/';
  const [pathPart, queryPart] = hash.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const params: Record<string, string> = {};
  if (queryPart) {
    new URLSearchParams(queryPart).forEach((v, k) => (params[k] = v));
  }
  return { path: pathPart, segments, params };
}

export function useRouter() {
  const [route, setRoute] = useState<Route>(() => parseHash());

  useEffect(() => {
    const handler = () => setRoute(parseHash());
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  const navigate = useCallback((to: string) => {
    if (!to.startsWith('#')) to = '#' + (to.startsWith('/') ? to : '/' + to);
    if (window.location.hash === to) {
      // Force update even if same hash
      setRoute(parseHash());
    } else {
      window.location.hash = to;
    }
  }, []);

  return { route, navigate };
}
