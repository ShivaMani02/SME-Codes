import { Link } from "react-router";

const PageNotFound = () => {
  return (
    <section className="example-section not-found">
      <p className="not-found-code">404</p>
      <h2>Page Not Found</h2>
      <p className="status-text">
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="btn-link">
        Back to Home
      </Link>
    </section>
  );
};

export default PageNotFound;
