import User from '../model/User.js';

/**
 * DAO: authentication (mirrors website.DAO.UserDAO).
 * With an HTTP datasource the backend verifies credentials.
 * With the local datasource it checks the configured admin account (demo only).
 */
export default class UserDAO {
  constructor(dataSource, auth) {
    this.ds = dataSource;
    this.auth = auth;
  }

  /** Returns a logged-in User, or null if the credentials are wrong. */
  async userLogin(username, password) {
    if (typeof this.ds.login === 'function') {
      const row = await this.ds.login(username, password);
      return row ? new User({ ...row, loggedIn: true }) : null;
    }
    if (username === this.auth.adminUsername && password === this.auth.adminPassword) {
      return new User({ id: 1, username, name: this.auth.adminName, loggedIn: true });
    }
    return null;
  }

  /** Ends the server session (no-op for the local datasource). */
  async logout() {
    if (typeof this.ds.logout === 'function') await this.ds.logout();
  }

  /**
   * The logged-in user according to the backend, or null if the session expired.
   * Returns undefined for the local datasource, meaning "no server to ask".
   */
  async currentUser() {
    if (typeof this.ds.currentUser !== 'function') return undefined;
    const row = await this.ds.currentUser();
    return row ? new User({ ...row, loggedIn: true }) : null;
  }
}
