import { Link, useParams } from 'react-router-dom';
import { useBlogPost } from '../../controller/HomeController.js';
import Status from '../layout/Status.jsx';

export default function BlogPostPage() {
  const { id } = useParams();
  const { data: blog, loading, error } = useBlogPost(id);

  if (loading || error) return <Status loading={loading} error={error} />;
  if (!blog) {
    return (
      <p className="al">
        That post could not be found. <Link to="/blog">Back to the blog</Link>
      </p>
    );
  }

  return (
    <article className="textBorder">
      <h4 className="al">{blog.title}</h4>
      <h6 className="al">{blog.date}</h6>
      {blog.paragraphs.map((p, i) => (
        <p key={i} className="preserve-lines">
          {p}
        </p>
      ))}
    </article>
  );
}
