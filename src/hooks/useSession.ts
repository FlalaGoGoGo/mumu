import { useState, useEffect } from 'react';

const SESSION_KEY = 'mumu_session_id';

export function generateSessionId(): string {
  return `session_${crypto.randomUUID()}`;
}

export function useSession() {
  const [sessionId, setSessionId] = useState<string>('');

  useEffect(() => {
    let stored = localStorage.getItem(SESSION_KEY);
    if (!stored) {
      stored = generateSessionId();
      localStorage.setItem(SESSION_KEY, stored);
    }
    setSessionId(stored);
  }, []);

  return sessionId;
}
