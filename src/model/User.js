/** Model: the site visitor (mirrors website.Model.User). Password is never stored on the model. */
export default class User {
  constructor({ id = 0, username = '', name = '', loggedIn = false } = {}) {
    this.id = id;
    this.username = username;
    this.name = name;
    this.loggedIn = loggedIn;
  }

  static anonymous() {
    return new User();
  }
}
