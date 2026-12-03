import DateTransform from '../transformation/DateTransform.js';

/** Model: a blog post (mirrors website.Model.Blog). */
export default class Blog {
  constructor({ id = 0, title = '', content = '', postDate = null } = {}) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.postDate = postDate; // ISO string
  }

  /** Display date, e.g. "Tuesday December 3 2026 @ 4:05 P.M." */
  get date() {
    return this.postDate ? DateTransform.blogDate(this.postDate) : '';
  }

  /**
   * Content split into paragraphs on blank lines / tab-indents.
   * Replaces the old regex that injected <br/> tags rendered with th:utext,
   * so post content is never rendered as raw HTML.
   */
  get paragraphs() {
    return this.content
      .replace(/\r\n/g, '\n')
      .split(/\n\s*\n|\n\t/)
      .map((p) => p.trim())
      .filter(Boolean);
  }
}
