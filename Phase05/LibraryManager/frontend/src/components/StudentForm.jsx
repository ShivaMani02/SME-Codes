// Form component to register or edit a student
function StudentForm({ form, editingId, departments, onChange, onSubmit, onCancel }) {
  return (
    <div className="card mb-4">
      <div className="card-header">
        {editingId ? "Edit Student" : "Add Student"}
      </div>
      <div className="card-body">
        <form onSubmit={onSubmit}>
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={form.name}
                onChange={onChange}
                required
                minLength={2}
                placeholder="e.g. Priya Sharma"
              />
            </div>

            <div className="col-md-2">
              <label className="form-label">Roll No</label>
              <input
                type="text"
                name="rollNo"
                className="form-control"
                value={form.rollNo}
                onChange={onChange}
                required
                placeholder="e.g. CS101"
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
                placeholder="e.g. priya@college.edu"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label">Department</label>
              <select
                name="department"
                className="form-select"
                value={form.department}
                onChange={onChange}
              >
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12 d-flex justify-content-end gap-2">
              {editingId && (
                <button type="button" className="btn btn-secondary" onClick={onCancel}>
                  Cancel
                </button>
              )}
              <button type="submit" className="btn btn-primary">
                {editingId ? "Update Student" : "Add Student"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;
