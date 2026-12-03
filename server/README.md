# joshsite-api

Spring Boot REST API that sits beside the React site (repo root) and replaces its
browser-only storage. It serves blog posts, events and the admin login.

- **Local:** H2 database in a file under `./data`, no setup needed.
- **AWS:** Amazon RDS for PostgreSQL via the `aws` profile, packaged for ECS Fargate.

The same Flyway migrations (`src/main/resources/db/migration`) build the schema on both;
H2 runs in PostgreSQL compatibility mode.

## Run locally

```bash
cd server
mvn spring-boot:run              # http://localhost:8080, profile "local"
mvn test
```

Local login: `admin` / `admin` (override with `APP_ADMIN_PASSWORD`). Sample content is added
on first start. H2 console: http://localhost:8080/h2-console
(JDBC URL `jdbc:h2:file:./data/joshsite`, user `sa`, no password).

Point the React site at it by putting `VITE_API_URL=http://localhost:8080/api` in the root `.env`,
then `npm run dev` in the repo root.

## API

| Method | Path                         | Auth  | Notes |
|--------|------------------------------|-------|-------|
| GET    | `/api/blog`                  | –     | newest first |
| GET    | `/api/blog/{id}`             | –     | 404 if missing |
| POST   | `/api/blog`                  | admin | `{title, content}` → 201 |
| DELETE | `/api/blog/{id}`             | admin | 204 |
| GET    | `/api/events[?when=upcoming\|past]` | – | upcoming = end date not passed |
| GET    | `/api/events/{id}`           | –     | |
| POST   | `/api/events`                | admin | `{name, location, link, multiDay, startDate, endDate}` → 201 |
| DELETE | `/api/events/{id}`           | admin | 204 |
| POST   | `/api/login`                 | –     | `{username, password}` → 200 user + session cookie, or 401 |
| POST   | `/api/logout`                | –     | 204 |
| GET    | `/api/me`                    | –     | current user or 401 |
| GET    | `/actuator/health[/liveness\|/readiness]` | – | for the ALB and ECS |

Errors are `application/problem+json`; validation errors list fields under `errors`.
Event dates are local wall-clock times (`2027-06-01T20:00`), as typed into the admin form.

## Configuration

| Variable | Profile | Default | Purpose |
|----------|---------|---------|---------|
| `SPRING_PROFILES_ACTIVE` | – | `local` | `aws` for RDS |
| `PORT` | both | `8080` | |
| `DB_HOST`, `DB_PORT`, `DB_NAME` | aws | –, `5432`, `joshsite` | RDS endpoint |
| `DB_USERNAME`, `DB_PASSWORD` | aws | – | from Secrets Manager |
| `DB_SSLMODE` | aws | `require` | `verify-full` once the RDS CA bundle is in the image |
| `DB_POOL_SIZE` | aws | `10` | per task; keep tasks × pool under RDS `max_connections` |
| `APP_ADMIN_USERNAME`, `APP_ADMIN_PASSWORD`, `APP_ADMIN_NAME` | both | `admin`, –, `Josh Decker` | creates the first user **only if the users table is empty** |
| `APP_CORS_ALLOWED_ORIGINS` | both | localhost dev ports | comma-separated site origins |
| `SESSION_COOKIE_SECURE` | both | local `false`, aws `true` | |
| `TZ` | both | system | decides when an event becomes "past"; set to the site's time zone |

## Deploying to AWS (ECS Fargate + RDS)

1. **RDS:** PostgreSQL 16, database `joshsite`, credentials managed in Secrets Manager.
   Allow inbound 5432 from the ECS tasks' security group only. Flyway creates the tables
   on first start.
2. **Image:** `docker build -t joshsite-api server/` and push to ECR.
3. **Secrets:** store the first admin password in Secrets Manager. After the admin account
   exists, the variable is ignored and can be removed.
4. **Task definition:** `deploy/ecs-task-definition.json` is a template; fill in the
   `<...>` placeholders. The execution role needs `secretsmanager:GetSecretValue`
   on both secrets (plus `kms:Decrypt` if they use a customer-managed key).
5. **Service:** run behind an ALB, target group on port 8080, health check path
   `/actuator/health/readiness`. Login sessions are stored in the database (Spring Session
   JDBC), so you can run more than one task without sticky sessions.
6. **Same site:** serve the API from the same registrable domain as the website
   (e.g. `example.com` + `api.example.com`, or an `/api/*` ALB/CloudFront path rule).
   The session cookie is `SameSite=Lax` and won't be sent cross-site.

### Security notes

- Passwords are stored as bcrypt hashes; login rotates the session id.
- CSRF tokens are off for the JSON API. Protection relies on `SameSite=Lax` cookies,
  the CORS origin allowlist, and every write needing a JSON body or `DELETE`, which
  forces a browser preflight. Keep `APP_CORS_ALLOWED_ORIGINS` tight.
- Event links must be `http(s)://` so they can't carry `javascript:` URLs into the site.
