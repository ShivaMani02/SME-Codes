// Table component listing books with genre and status filters
function BookTable({
  books,
  loading,
  genres,
  filterGenre,
  filterStatus,
  onGenreChange,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  return (
    <div className="card">
      <div className="card-header d-flex flex-wrap justify-content-between align-items-center gap-2">
        <span>Books ({books.length})</span>
        <div className="d-flex gap-2">
          <select
            className="form-select form-select-sm w-auto"
            value={filterGenre}
            onChange={(e) => onGenreChange(e.target.value)}
          >
            <option value="">All Genres</option>
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>

          <select
            className="form-select form-select-sm w-auto"
            value={filterStatus}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
          </select>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover mb-0 align-middle">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Genre</th>
              <th>ISBN</th>
              <th>Status</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center py-3">Loading...</td>
              </tr>
            ) : books.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-3 text-muted">
                  No books found
                </td>
              </tr>
            ) : (
              books.map((book) => (
                <tr key={book._id}>
                  <td>{book.title}</td>
                  <td>{book.author?.name || "-"}</td>
                  <td>{book.genre}</td>
                  <td>{book.isbn}</td>
                  <td>
                    <span
                      className={`badge ${
                        book.status === "Available" ? "bg-success" : "bg-warning text-dark"
                      }`}
                    >
                      {book.status}
                    </span>
                  </td>
                  <td className="text-end text-nowrap">
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => onEdit(book)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onDelete(book._id)}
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

export default BookTable;
