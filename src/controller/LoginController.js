import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import dataAccess from '../config/DataAccessConfig.js';
import User from '../model/User.js';
import { useSession } from '../session/SessionContext.jsx';

/** Controller for login/logout (mirrors website.Controller.LoginController). */
export function useLoginController() {
  const { setVisitor } = useSession();
  const navigate = useNavigate();

  /** POST /logging: success -> redirect:/, failure -> stay on /login. Returns success flag. */
  const logIn = useCallback(
    async (username, password) => {
      const user = await dataAccess.userDao.userLogin(username, password);
      if (!user) return false;
      setVisitor(user);
      navigate('/');
      return true;
    },
    [setVisitor, navigate],
  );

  /** GET /logout -> redirect:/ */
  const logOut = useCallback(async () => {
    try {
      await dataAccess.userDao.logout();
    } finally {
      setVisitor(User.anonymous());
      navigate('/');
    }
  }, [setVisitor, navigate]);

  return { logIn, logOut };
}
