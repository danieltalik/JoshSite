import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import User from '../model/User.js';

/**
 * HttpSession equivalent: holds the "Visitor" attribute for the browser tab.
 * Replaces the setSession(model, session) helper copied into every controller.
 */
const KEY = 'joshsite.Visitor';
const SessionContext = createContext(null);

function loadVisitor() {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? new User(JSON.parse(raw)) : User.anonymous();
  } catch {
    return User.anonymous();
  }
}

export function SessionProvider({ children }) {
  const [visitor, setVisitorState] = useState(loadVisitor);

  const setVisitor = useCallback((user) => {
    setVisitorState(user);
    try {
      if (user.loggedIn) sessionStorage.setItem(KEY, JSON.stringify(user));
      else sessionStorage.removeItem(KEY);
    } catch {
      /* session storage unavailable */
    }
  }, []);

  const value = useMemo(() => ({ visitor, setVisitor }), [visitor, setVisitor]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used inside <SessionProvider>');
  return ctx;
}
