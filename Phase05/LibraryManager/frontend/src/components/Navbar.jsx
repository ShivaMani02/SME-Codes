import { NavLink } from "react-router-dom";

// Top navigation bar for switching between library pages
function Navbar() {
  const linkClass = ({ isActive }) =>
    `nav-link ${isActive ? "active fw-semibold" : ""}`;

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark mb-4">
      <div className="container">
        <span className="navbar-brand mb-0 h1">Library Manager</span>
        <ul className="navbar-nav ms-auto gap-2">
          <li className="nav-item">
            <NavLink to="/" end className={linkClass}>
              Books
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/authors" className={linkClass}>
              Authors
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/students" className={linkClass}>
              Students
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/issued" className={linkClass}>
              Issued Books
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
