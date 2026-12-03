import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import User from '../model/User.js';
import dataAccess from '../config/DataAccessConfig.js';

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

  // With a backend, trust the server session over the copy kept in this tab.
  useEffect(() => {
    dataAccess.userDao
      .currentUser()
      .then((user) => {
        if (user !== undefined) setVisitor(user ?? User.anonymous());
      })
      .catch(() => {
        /* API unreachable: keep the local view; writes will fail visibly */
      });
  }, [setVisitor]);

  const value = useMemo(() => ({ visitor, setVisitor }), [visitor, setVisitor]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used inside <SessionProvider>');
  return ctx;
}
