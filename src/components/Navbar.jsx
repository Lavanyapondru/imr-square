
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [propertiesOpen, setPropertiesOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setPropertiesOpen(false);
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="imr-header">

      {/* TOP CONTACT BAR */}

      <div className="imr-topbar">
        <div className="container imr-topbar-container">

          <div className="imr-topbar-left">

            <a
              href="https://maps.google.com/?q=Guntur+Andhra+Pradesh"
              target="_blank"
              rel="noreferrer"
            >
              <i className="bi bi-geo-alt-fill"></i>
              Guntur, Andhra Pradesh - 522005
            </a>

            <a href="mailto:imrsquare29@gmail.com">
              <i className="bi bi-envelope-fill"></i>
              imrsquare29@gmail.com
            </a>

            <a href="tel:+919247949782">
              <i className="bi bi-telephone-fill"></i>
              92479 49782
            </a>

          </div>

          <div className="imr-social-links">
            <a href="#" aria-label="Facebook">
              <i className="bi bi-facebook"></i>
            </a>

            <a href="#" aria-label="Instagram">
              <i className="bi bi-instagram"></i>
            </a>

            <a href="#" aria-label="LinkedIn">
              <i className="bi bi-linkedin"></i>
            </a>

            <a href="#" aria-label="YouTube">
              <i className="bi bi-youtube"></i>
            </a>
          </div>

        </div>
      </div>

      {/* MAIN NAVBAR */}

      <nav className="imr-navbar">

        <div className="container imr-navbar-container">

          {/* BRAND LOGO */}

          <Link to="/" className="imr-brand" onClick={closeMenu}>

            <img
              src="/public/images/logo.png"
              alt="IMR SQUARE Realty and Build"
              className="imr-logo"
            />

            {/* <div className="imr-brand-text">
              <h2>IMR SQUARE</h2>
              <span>Realty &amp; Build</span>
            </div> */}

          </Link>

          {/* MOBILE MENU BUTTON */}

          <button
            className={`imr-menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* NAVIGATION LINKS */}

          <div
            className={`imr-nav-content ${
              menuOpen ? "imr-nav-open" : ""
            }`}
          >

            <ul className="imr-nav-links">

              {navItems.slice(0, 3).map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      isActive ? "imr-nav-active" : ""
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}

              {/* PROPERTIES DROPDOWN */}

              <li className="imr-dropdown">

                <button
                  className="imr-dropdown-toggle"
                  onClick={() =>
                    setPropertiesOpen(!propertiesOpen)
                  }
                  aria-expanded={propertiesOpen}
                >
                  Properties
                  <i
                    className={`bi bi-chevron-down ${
                      propertiesOpen ? "imr-chevron-up" : ""
                    }`}
                  ></i>
                </button>

                <ul
                  className={`imr-dropdown-menu ${
                    propertiesOpen ? "imr-dropdown-open" : ""
                  }`}
                >

                  <li>
                    <Link to="/properties/villas" onClick={closeMenu}>
                      <i className="bi bi-house"></i>
                      Villas
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/properties/residential-plots"
                      onClick={closeMenu}
                    >
                      <i className="bi bi-grid"></i>
                      Residential Plots
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/properties/apartments"
                      onClick={closeMenu}
                    >
                      <i className="bi bi-building"></i>
                      Apartments
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/properties/commercial"
                      onClick={closeMenu}
                    >
                      <i className="bi bi-shop"></i>
                      Commercial Properties
                    </Link>
                  </li>

                </ul>

              </li>

              {navItems.slice(3).map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      isActive ? "imr-nav-active" : ""
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}

            </ul>

            {/* WHATSAPP BUTTON */}

            <a
              href="https://wa.me/919247949782"
              target="_blank"
              rel="noreferrer"
              className="imr-nav-contact"
            >
              <i className="bi bi-whatsapp"></i>
              <span>92479 49782</span>
            </a>

          </div>

        </div>

      </nav>

    </header>
  );
};

export default Navbar;
