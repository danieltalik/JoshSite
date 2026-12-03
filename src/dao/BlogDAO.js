import Blog from '../model/Blog.js';

/** DAO: blog posts (mirrors website.DAO.BlogDAO). */
export default class BlogDAO {
  constructor(dataSource, table = 'blog') {
    this.ds = dataSource;
    this.table = table;
  }

  /** dao.allBlogPosts: newest first. */
  async allEntries() {
    const rows = (await this.ds.findAll(this.table)) ?? [];
    return rows
      .map((r) => new Blog(r))
      .sort((a, b) => new Date(b.postDate) - new Date(a.postDate));
  }

  /** dao.blogById */
  async blogEntry(id) {
    const row = await this.ds.findById(this.table, id);
    return row ? new Blog(row) : null;
  }

  /** dao.addBlog: stamps the post date at submission time. */
  async addBlogEntry({ title, content }) {
    const row = { title: title.trim(), content, postDate: new Date().toISOString() };
    return new Blog(await this.ds.insert(this.table, row));
  }

  /** dao.deleteBlog */
  async deleteBlogEntry(id) {
    await this.ds.delete(this.table, id);
  }
}
