import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">Shivansh Demo</div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" end>
            Conditionals
          </NavLink>
        </li>
        <li>
          <NavLink to="/use-state">Use State</NavLink>
        </li>
        <li>
          <NavLink to="/event">Event</NavLink>
        </li>
        <li>
          <NavLink to="/form">Form</NavLink>
        </li>
        <li>
          <NavLink to="/fetch-api">Fetch API</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
