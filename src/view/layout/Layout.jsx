import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import application from '../../config/application.js';
import { useSession } from '../../session/SessionContext.jsx';
import { useLoginController } from '../../controller/LoginController.js';

const NAV = [
  ['/', 'Home'],
  ['/bio', 'Bio'],
  ['/events', 'Events'],
  ['/teaching', 'Teaching'],
  ['/blog', 'Blog'],
  ['/lessons', 'Lessons'],
];

/** Shared header + top nav that every Thymeleaf template used to copy-paste. */
export default function Layout() {
  const { visitor } = useSession();
  const { logOut } = useLoginController();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <>
      <header>
        <Link to="/" className="site-title">
          <h1>{application.site.title}</h1>
        </Link>
        <h3 id="tagline">{application.site.tagline}</h3>
        <nav className={`topnav${open ? ' responsive' : ''}`} aria-label="Main">
          <button
            type="button"
            className="icon"
            aria-expanded={open}
            aria-label="Toggle navigation"
            onClick={() => setOpen((o) => !o)}
          >
            ☰
          </button>
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
          {visitor.loggedIn && (
            <button type="button" className="link-button" onClick={logOut}>
              Log Out
            </button>
          )}
        </nav>
      </header>
      <main key={pathname} className="fade-in">
        <Outlet />
      </main>
    </>
  );
}
