import { useEffect, useState } from 'react';

export type Route =
  | 'landing'
  | 'profile'
  | 'goals'
  | 'gap'
  | 'recommendations'
  | 'roadmap'
  | 'dashboard';

const ROUTES: Route[] = ['landing', 'profile', 'goals', 'gap', 'recommendations', 'roadmap', 'dashboard'];

function readHash(): Route {
  const hash = window.location.hash.replace('#/', '').replace('#', '');
  return (ROUTES.includes(hash as Route) ? hash : 'landing') as Route;
}

export function navigate(route: Route): void {
  window.location.hash = `#/${route}`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(readHash);
  useEffect(() => {
    const onChange = () => setRoute(readHash());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
