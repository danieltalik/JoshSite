import { useState } from 'react';
import { useAdminActions } from '../../controller/AdminController.js';

export default function AddBlogPostPage() {
  const { submitBlogPost } = useAdminActions();
  const [form, setForm] = useState({ title: '', content: '' });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await submitBlogPost(form);
    } catch {
      setError('Could not save the post. Please try again.');
      setSaving(false);
    }
  };

  return (
    <form className="admin-form" onSubmit={onSubmit}>
      <label>
        Title
        <input name="title" value={form.title} onChange={update} placeholder="Blog Title" required />
      </label>
      <label>
        Content
        <textarea name="content" rows={20} value={form.content} onChange={update} placeholder="Blog Content Here" required />
      </label>
      {error && <p className="error">{error}</p>}
      <button className="btn btn-outline" type="submit" disabled={saving}>
        {saving ? 'Saving…' : 'Submit'}
      </button>
    </form>
  );
}
