import { Link } from 'react-router-dom';
import { useBlogList } from '../../controller/HomeController.js';
import { useAdminActions } from '../../controller/AdminController.js';
import { useSession } from '../../session/SessionContext.jsx';
import Status from '../layout/Status.jsx';

export default function BlogPage() {
  const { visitor } = useSession();
  const { data, loading, error, reload } = useBlogList();
  const { deleteBlog } = useAdminActions();

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;
    try {
      await deleteBlog(id);
    } catch {
      window.alert('Could not delete the post. Your login may have expired.');
    }
    reload();
  };

  return (
    <>
      {visitor.loggedIn && (
        <div className="al">
          <h6 className="moreInfo">
            <Link to="/addBlogPost">Click Here To Add Blog Post</Link>
          </h6>
        </div>
      )}
      <Status loading={loading} error={error} empty={data?.length === 0} emptyText="No blog posts yet." />
      {data?.map((blog) => (
        <div key={blog.id} className="al textBorder card">
          <h4>{blog.title}</h4>
          <h6>{blog.date}</h6>
          <h6 className="moreInfo">
            <Link to={`/blogPost/${blog.id}`}>View Entry</Link>
          </h6>
          {visitor.loggedIn && (
            <button type="button" className="btn btn-danger" onClick={() => handleDelete(blog.id)}>
              Delete Blog
            </button>
          )}
        </div>
      ))}
    </>
  );
}
