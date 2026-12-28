function EmployeeForm({ form, editingId, departments, onChange, onSubmit, onCancel }) {
  return (
    <div className="card mb-4">
      <div className="card-header">
        {editingId ? "Edit Employee" : "Add Employee"}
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
                minLength={3}
                placeholder="e.g. Rahul Sharma"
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
                placeholder="e.g. rahul@example.com"
              />
            </div>

            <div className="col-md-2">
              <label className="form-label">Age</label>
              <input
                type="number"
                name="age"
                className="form-control"
                value={form.age}
                onChange={onChange}
                min={18}
                max={60}
                placeholder="18-60"
              />
            </div>

            <div className="col-md-2">
              <label className="form-label">Salary</label>
              <input
                type="number"
                name="salary"
                className="form-control"
                value={form.salary}
                onChange={onChange}
                required
                min={0}
                placeholder="50000"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Department</label>
              <select
                name="department"
                className="form-select"
                value={form.department}
                onChange={onChange}
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4 d-flex align-items-end">
              <div className="form-check mb-2">
                <input
                  id="isActive"
                  type="checkbox"
                  name="isActive"
                  className="form-check-input"
                  checked={form.isActive}
                  onChange={onChange}
                />
                <label htmlFor="isActive" className="form-check-label">
                  Active Employee
                </label>
              </div>
            </div>

            <div className="col-md-4 d-flex align-items-end justify-content-md-end gap-2">
              {editingId && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onCancel}
                >
                  Cancel
                </button>
              )}
              <button type="submit" className="btn btn-primary">
                {editingId ? "Update Employee" : "Add Employee"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeForm;
