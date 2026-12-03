/**
 * Datasources, the stand-in for the old JDBC ConnectionConfiguration.
 * Both expose the same tiny CRUD surface so DAOs do not care where data lives.
 */

/** Browser datasource: persists tables to localStorage (falls back to memory). */
export class LocalDataSource {
  constructor({ prefix = 'joshsite.', seed = {}, storage } = {}) {
    this.prefix = prefix;
    this.seed = seed;
    this.memory = {};
    try {
      this.storage = storage ?? globalThis.localStorage ?? null;
    } catch {
      this.storage = null;
    }
  }

  read(table) {
    const key = this.prefix + table;
    try {
      const raw = this.storage?.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch {
      /* fall through to memory/seed */
    }
    if (!this.memory[table]) this.memory[table] = structuredClone(this.seed[table] ?? []);
    return this.memory[table];
  }

  write(table, rows) {
    this.memory[table] = rows;
    try {
      this.storage?.setItem(this.prefix + table, JSON.stringify(rows));
    } catch {
      /* storage unavailable: memory only */
    }
  }

  async findAll(table) {
    return this.read(table);
  }

  async findById(table, id) {
    return this.read(table).find((r) => r.id === Number(id)) ?? null;
  }

  async insert(table, row) {
    const rows = this.read(table);
    const id = rows.reduce((max, r) => Math.max(max, r.id), 0) + 1;
    const saved = { ...row, id };
    this.write(table, [...rows, saved]);
    return saved;
  }

  async delete(table, id) {
    this.write(table, this.read(table).filter((r) => r.id !== Number(id)));
  }
}

/** REST datasource: GET/POST/DELETE against `${baseUrl}/${table}`. */
export class HttpDataSource {
  constructor({ baseUrl, fetchImpl = globalThis.fetch?.bind(globalThis) }) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.fetch = fetchImpl;
  }

  async request(path, options = {}) {
    const { nullOn401, ...init } = options;
    const res = await this.fetch(`${this.baseUrl}/${path}`, {
      credentials: 'include',
      headers: init.body ? { 'Content-Type': 'application/json' } : {},
      ...init,
    });
    if (res.status === 404 || (res.status === 401 && nullOn401)) return null;
    if (!res.ok) throw new Error(`${options.method ?? 'GET'} ${path} failed: ${res.status}`);
    return res.status === 204 ? null : res.json();
  }

  findAll(table) {
    return this.request(table);
  }

  findById(table, id) {
    return this.request(`${table}/${encodeURIComponent(id)}`);
  }

  insert(table, row) {
    return this.request(table, { method: 'POST', body: JSON.stringify(row) });
  }

  delete(table, id) {
    return this.request(`${table}/${encodeURIComponent(id)}`, { method: 'DELETE' });
  }

  /** Returns the user, or null on bad credentials (401). */
  login(username, password) {
    return this.request('login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
      nullOn401: true,
    });
  }

  logout() {
    return this.request('logout', { method: 'POST' });
  }

  /** The user for the current session cookie, or null if it has expired. */
  currentUser() {
    return this.request('me', { nullOn401: true });
  }
}
