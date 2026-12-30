// Form component to issue an available book to a student
function IssueForm({ form, availableBooks, students, onChange, onSubmit }) {
  const canSubmit = availableBooks.length > 0 && students.length > 0;

  return (
    <div className="card mb-4">
      <div className="card-header">Issue a Book</div>
      <div className="card-body">
        <form onSubmit={onSubmit}>
          <div className="row g-3 align-items-end">
            <div className="col-md-5">
              <label className="form-label">Available Book</label>
              <select
                name="bookId"
                className="form-select"
                value={form.bookId}
                onChange={onChange}
                required
              >
                <option value="">Select book</option>
                {availableBooks.map((b) => (
                  <option key={b._id} value={b._id}>
                    {b.title} ({b.isbn})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-5">
              <label className="form-label">Student</label>
              <select
                name="studentId"
                className="form-select"
                value={form.studentId}
                onChange={onChange}
                required
              >
                <option value="">Select student</option>
                {students.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name} ({s.rollNo})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-2 d-grid">
              <button type="submit" className="btn btn-primary" disabled={!canSubmit}>
                Issue Book
              </button>
            </div>
          </div>

          {!canSubmit && (
            <small className="text-muted d-block mt-2">
              Make sure at least one available book and one student exist before issuing.
            </small>
          )}
        </form>
      </div>
    </div>
  );
}

export default IssueForm;
