import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg fixed-top py-3">
      <div className="container">
        <NavLink className="navbar-brand text-white fw-bold fs-3" to="/">
          START FRAMEWORK
        </NavLink>

        <ul className="navbar-nav ms-auto">
          <li className="nav-item mx-2">
            <NavLink className="nav-link text-white px-3 rounded" to="/about">
              ABOUT
            </NavLink>
          </li>

          <li className="nav-item mx-2">
            <NavLink className="nav-link text-white px-3 rounded" to="/portfolio">
              PORTFOLIO
            </NavLink>
          </li>

          <li className="nav-item mx-2">
            <NavLink className="nav-link text-white px-3 rounded" to="/contact">
              CONTACT
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
