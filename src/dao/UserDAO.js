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
}
