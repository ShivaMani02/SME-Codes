// Reusable Bootstrap alert banner for success and error messages
function AlertMessage({ message, error }) {
  return (
    <>
      {message && <div className="alert alert-success py-2">{message}</div>}
      {error && <div className="alert alert-danger py-2">{error}</div>}
    </>
  );
}

export default AlertMessage;
