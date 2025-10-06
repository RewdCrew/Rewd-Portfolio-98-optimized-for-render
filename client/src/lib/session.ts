import { nanoid } from 'nanoid';

const SESSION_KEY = 'rewd_session_id';

export function getSessionId(): string {
  if (typeof window === 'undefined') {
    return nanoid();
  }

  let sessionId = localStorage.getItem(SESSION_KEY);
  
  if (!sessionId) {
    sessionId = nanoid();
    localStorage.setItem(SESSION_KEY, sessionId);
  }
  
  return sessionId;
}
