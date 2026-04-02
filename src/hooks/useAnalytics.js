import { useState, useEffect, useCallback } from 'react';
import { trackPageView } from '../utils/api';

// Generate or retrieve session ID
const getSessionId = () => {
  let id = sessionStorage.getItem('bootup_session');
  if (!id) {
    id = Math.random().toString(36).substring(2) + Date.now().toString(36);
    sessionStorage.setItem('bootup_session', id);
  }
  return id;
};

export function useAnalytics() {
  const track = useCallback((path) => {
    trackPageView({
      path,
      referrer: document.referrer || 'direct',
      sessionId: getSessionId()
    });
  }, []);

  return { track };
}

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
