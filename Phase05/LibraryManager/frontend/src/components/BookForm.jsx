// Form component to add or edit a book (links each book to an Author)
function BookForm({ form, editingId, genres, authors, onChange, onSubmit, onCancel }) {
  return (
    <div className="card mb-4">
      <div className="card-header">
        {editingId ? "Edit Book" : "Add Book"}
      </div>
      <div className="card-body">
        <form onSubmit={onSubmit}>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Title</label>
              <input
                type="text"
                name="title"
                className="form-control"
                value={form.title}
                onChange={onChange}
                required
                minLength={2}
                placeholder="e.g. Clean Code"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label">Author</label>
              <select
                name="author"
                className="form-select"
                value={form.author}
                onChange={onChange}
                required
              >
                <option value="">Select author</option>
                {authors.map((a) => (
                  <option key={a._id} value={a._id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-2">
              <label className="form-label">Genre</label>
              <select
                name="genre"
                className="form-select"
                value={form.genre}
                onChange={onChange}
              >
                {genres.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label">ISBN</label>
              <input
                type="text"
                name="isbn"
                className="form-control"
                value={form.isbn}
                onChange={onChange}
                required
                placeholder="e.g. ISBN-101"
              />
            </div>

            <div className="col-12 d-flex justify-content-between align-items-center">
              <small className="text-muted">
                {authors.length === 0
                  ? "Tip: Add an author on the Authors page before creating a book."
                  : ""}
              </small>
              <div className="d-flex gap-2">
                {editingId && (
                  <button type="button" className="btn btn-secondary" onClick={onCancel}>
                    Cancel
                  </button>
                )}
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={authors.length === 0}
                >
                  {editingId ? "Update Book" : "Add Book"}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookForm;
