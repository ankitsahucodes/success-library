import { NavLink } from "react-router-dom";

const Header = () => (
  <header className="bg-light">
    <nav className="navbar navbar-expand-lg">
      <div className="container">
        <NavLink to="/">
          <img src="/file.svg" alt="meetUp" width="100" height="50" />
        </NavLink>
        <NavLink className="navbar-brand fw-bold text-success" to="/">
          Success Library <br />cum Reading Zone
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav ">
            <li className="nav-item">
              <NavLink className="nav-link active" aria-current="page" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link active"
                aria-current="page"
                to="/facilities"
              >
                Facilities
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link active"
                aria-current="page"
                to="/faq"
              >
                FAQ
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
);

export default Header;
