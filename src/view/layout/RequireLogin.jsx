import { Navigate } from 'react-router-dom';
import { useSession } from '../../session/SessionContext.jsx';

/** Guards admin routes (the old app left /addBlogPost and /addEvent open). */
export default function RequireLogin({ children }) {
  const { visitor } = useSession();
  return visitor.loggedIn ? children : <Navigate to="/login" replace />;
}
