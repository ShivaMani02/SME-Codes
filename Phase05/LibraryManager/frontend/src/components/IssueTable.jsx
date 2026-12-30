// Format ISO date string cleanly for display
const formatDate = (value) => (value ? new Date(value).toLocaleDateString() : "-");

// Table component listing issued and returned book records
function IssueTable({ issues, loading, filterStatus, onFilterChange, onReturn }) {
  return (
    <div className="card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <span>Issue Records ({issues.length})</span>
        <select
          className="form-select form-select-sm w-auto"
          value={filterStatus}
          onChange={(e) => onFilterChange(e.target.value)}
        >
          <option value="">All Records</option>
          <option value="Issued">Issued</option>
          <option value="Returned">Returned</option>
        </select>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover mb-0 align-middle">
          <thead>
            <tr>
              <th>Book</th>
              <th>Student</th>
              <th>Issue Date</th>
              <th>Return Date</th>
              <th>Status</th>
              <th className="text-end">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center py-3">Loading...</td>
              </tr>
            ) : issues.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-3 text-muted">
                  No issue records found
                </td>
              </tr>
            ) : (
              issues.map((item) => (
                <tr key={item._id}>
                  <td>
                    {item.book ? `${item.book.title} (${item.book.isbn})` : "Deleted book"}
                  </td>
                  <td>
                    {item.student
                      ? `${item.student.name} (${item.student.rollNo})`
                      : "Deleted student"}
                  </td>
                  <td>{formatDate(item.issueDate)}</td>
                  <td>{formatDate(item.returnDate)}</td>
                  <td>
                    <span
                      className={`badge ${
                        item.status === "Issued" ? "bg-warning text-dark" : "bg-success"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="text-end">
                    {item.status === "Issued" ? (
                      <button
                        className="btn btn-sm btn-outline-success"
                        onClick={() => onReturn(item._id)}
                      >
                        Return Book
                      </button>
                    ) : (
                      <span className="text-muted small">Completed</span>
                    )}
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

export default IssueTable;
