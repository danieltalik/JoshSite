/** Loading / error / empty states shared by list views. */
export default function Status({ loading, error, empty, emptyText = 'Nothing here yet.' }) {
  if (loading) return <p className="al">Loading…</p>;
  if (error) return <p className="al error">Something went wrong loading this page.</p>;
  if (empty) return <p className="al">{emptyText}</p>;
  return null;
}
