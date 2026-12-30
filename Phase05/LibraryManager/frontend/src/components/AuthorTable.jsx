// Table component listing all authors with edit and delete actions
function AuthorTable({ authors, loading, onEdit, onDelete }) {
  return (
    <div className="card">
      <div className="card-header">Authors ({authors.length})</div>
      <div className="table-responsive">
        <table className="table table-striped table-hover mb-0 align-middle">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Bio</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="text-center py-3">Loading...</td>
              </tr>
            ) : authors.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-3 text-muted">
                  No authors found. Add one above first.
                </td>
              </tr>
            ) : (
              authors.map((author) => (
                <tr key={author._id}>
                  <td>{author.name}</td>
                  <td>{author.email}</td>
                  <td>{author.bio || "-"}</td>
                  <td className="text-end text-nowrap">
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => onEdit(author)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onDelete(author._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AuthorTable;
