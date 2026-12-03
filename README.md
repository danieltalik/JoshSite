# Josh Decker — Website

A React (Vite) rewrite of the original Spring Boot / Thymeleaf site. The code keeps the
old Java web MVC layering, so each part has a direct counterpart in the old project:

| Old (Spring MVC)                         | New (React)                                   |
|------------------------------------------|-----------------------------------------------|
| `Main.java`                              | `src/main.jsx`                                |
| `@RequestMapping` routes                 | `src/App.jsx` (same URLs)                     |
| `Model/` (`User`, `Blog`, `Event`)       | `src/model/`                                  |
| `DAO/` (`BlogDAO`, `EventsDAO`, `UserDAO`) | `src/dao/`                                  |
| `ConnectionConfiguration` (JDBC)         | `src/dao/ConnectionConfiguration.js` (datasources) |
| `DataAccessConfig` (bean wiring)         | `src/config/DataAccessConfig.js`              |
| `application.properties`                 | `src/config/application.js` + `.env`          |
| `Transformation/DateTransform`           | `src/transformation/DateTransform.js`         |
| `Controller/` (`Home`, `Admin`, `Login`) | `src/controller/` (hooks views call)          |
| `HttpSession` "Visitor"                  | `src/session/SessionContext.jsx`              |
| `templates/*.html`                       | `src/view/pages/*.jsx` + shared `view/layout/` |
| `WebsiteErrorController`                 | catch-all route → redirect home               |

## Running

```bash
npm install
npm run dev      # http://localhost:3065
npm test
npm run build    # static output in dist/
```

## Data

Copy `.env.example` to `.env`.

- **`VITE_API_URL` set** (recommended): data lives in the Spring Boot API in [`server/`](server/README.md),
  which uses H2 locally and RDS PostgreSQL on AWS. For local work:
  ```bash
  (cd server && mvn spring-boot:run)     # API on :8080, login admin/admin
  echo VITE_API_URL=http://localhost:8080/api > .env
  npm run dev
  ```
- **No `VITE_API_URL`**: data is kept in the browser's `localStorage`, with sample rows.
  Admin login uses `VITE_ADMIN_USERNAME` / `VITE_ADMIN_PASSWORD`. Demo/offline use only:
  client-side credentials are not secure, and each browser has its own data.

Admin pages (`/addBlogPost`, `/addEvent`) need a login, which you reach at `/login`.

## Deploying

The build is a single-page app: the host must serve `index.html` for unknown paths
(for example a rewrite rule on Netlify, Vercel, or nginx).
