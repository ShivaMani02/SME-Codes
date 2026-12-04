import { NavLink } from "react-router";
import { useContext } from "react";
import { UserContext } from "./ContextAPI.jsx";

function Navbar() {
  const user = useContext(UserContext);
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
        <li>
          <NavLink to="/context">Context API</NavLink>
        </li>
        <li>
          {user.name}
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
