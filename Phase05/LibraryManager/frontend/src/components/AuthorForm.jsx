// Form component to add or edit an author
function AuthorForm({ form, editingId, onChange, onSubmit, onCancel }) {
  return (
    <div className="card mb-4">
      <div className="card-header">
        {editingId ? "Edit Author" : "Add Author"}
      </div>
      <div className="card-body">
        <form onSubmit={onSubmit}>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={form.name}
                onChange={onChange}
                required
                minLength={2}
                placeholder="e.g. Robert C. Martin"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={form.email}
                onChange={onChange}
                required
                placeholder="e.g. author@example.com"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Bio (optional)</label>
              <input
                type="text"
                name="bio"
                className="form-control"
                value={form.bio}
                onChange={onChange}
                placeholder="Short note about the author"
              />
            </div>

            <div className="col-12 d-flex justify-content-end gap-2">
              {editingId && (
                <button type="button" className="btn btn-secondary" onClick={onCancel}>
                  Cancel
                </button>
              )}
              <button type="submit" className="btn btn-primary">
                {editingId ? "Update Author" : "Add Author"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AuthorForm;
