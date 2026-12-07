import { useEffect } from 'react';
import { useApp } from '../context/AppContext';

export default function NotFoundPage() {
  const { navigateTo } = useApp();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.history.replaceState({ route: 'home', params: {} }, '', '/');
    }
    navigateTo('home');
  }, [navigateTo]);

  return null;
}
