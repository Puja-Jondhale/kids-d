import { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">

      {/* Mobile Header */}
      <div className="mobile-header">

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <div className="mobile-logo">
          <Link to="/">
            <img src="/kidzee_logo (1).svg" alt="Kidzee" />
          </Link>
        </div>

      </div>

      {/* Desktop Header */}

      <div className="header-container">

        <div className="logo-section">
          <Link to="/">
            <img src="/kidzee_logo (1).svg" alt="Kidzee" />
          </Link>
        </div>

        <div className="menu-box">

          <nav className="navbar">

            <ul>

              <li className="nav-item">
                <Link to="/">Home</Link>
              </li>

              <li className="nav-item dropdown-parent">

                <span>
                  About Us
                </span>

                <span className="dropdown-icon">
                  ▼
                </span>

                <ul className="dropdown-menu">

                  <li>
                    <Link to="/legacy">
                      Legacy
                    </Link>
                  </li>

                  <li>
                    <Link to="/kidzeeadvantage">
                    Kidzee Advantage
                    </Link>
                  </li>

                  <li>
                    <Link to="/visionmission">
                    Vision & Mission
                    </Link>
                  </li>

                  <li>
                    <Link to="/awardsandrecognition">
                    Awards and Recognition
                    </Link>
                  </li>

                </ul>

              </li>

              <li className="nav-item dropdown-parent">

                <span>
                  Programmes
                </span>

                <span className="dropdown-icon">
                  ▼
                </span>

                <ul className="dropdown-menu">

                  <li>
                    <Link to="/playgroup">
                      Playgroup
                    </Link>
                  </li>

                  <li>
                    <Link to="/nursery">
                    Nursery
                    </Link>
                  </li>

                  <li>
                    <Link to="/kindergarten">
                    Kindergarten
                    </Link>
                  </li>

                  <li>
                    <Link to="/teachertrainingprogramme">
                      Teacher Training Programme
                    </Link>
                  </li>

                  <li>
                    <Link to="/daycares">
                    Daycare
                    </Link>
                  </li>

                </ul>

              </li>

              <li className="nav-item">
                <Link to="/pentemind">
                  Péntemind
                </Link>
              </li>

             

              <li className="nav-item">
                <Link to="/franchiseopportunity">
                 Franchise Opportunity
                </Link>
              </li>

              <li className="nav-item">
                <Link to="/locateus">
                Locate Us
                </Link>
                
              </li>

            </ul>

          </nav>

        </div>

      </div>

      {/* Mobile Menu */}

      <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>

        <ul>

          <li>
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
          </li>

          <li className="nav-item dropdown-parent">

            <span>
              About Us
            </span>

            <span className="dropdown-icon">
              ▼
            </span>

            <ul className="dropdown-menu">

              <li>
                <Link
                  to="/legacy"
                  onClick={() => setMenuOpen(false)}
                >
                  Legacy
                </Link>
              </li>

              <li>
                <Link
                  to="/kidzeeadvantage"
                  onClick={() => setMenuOpen(false)}
                >
                  Kidzee Advantage
                </Link>
                
              </li>

              <li>
                <Link
                  to="/visionmission"
                  onClick={() => setMenuOpen(false)}
                >
                Vision & Mission
                </Link>
              </li>

              <li>
                <Link
                  to="/awardsandrecognition"
                  onClick={() => setMenuOpen(false)}
                >
                Awards and Recognition
                </Link>
              </li>

            </ul>

          </li>

          <li className="nav-item dropdown-parent">

            <span>
              Programmes
            </span>

            <span className="dropdown-icon">
              ▼
            </span>

            <ul className="dropdown-menu">

              <li>
                <Link
                  to="/playgroup"
                  onClick={() => setMenuOpen(false)}
                >
                  Playgroup
                </Link>
              </li>

              <li>
                <Link
                  to="/nursery"
                  onClick={() => setMenuOpen(false)}
                >
                  Nursery
                  </Link>
              </li>

              <li>
                <Link
                  to="/kindergarten"
                  onClick={() => setMenuOpen(false)}
                >
                  Kindergarten
                </Link>
              </li>

              <li>
                <Link
                  to="/teachertrainingprogramme"
                  onClick={() => setMenuOpen(false)}
                >
                  Teacher Training Programme
                  </Link>
                </li>

              <li>
                <Link
                  to="/daycares"
                  onClick={() => setMenuOpen(false)}
                  >
                  Daycare
                </Link>
              </li>

            </ul>

          </li>

          <li>
            <Link
              to="/pentemind"
              onClick={() => setMenuOpen(false)}
            >
              Péntemind
            </Link>
          </li>


          <li>
            <Link
              to="/franchiseopportunity"
              onClick={() => setMenuOpen(false)}
            >
            Franchise Opportunity
            </Link>
            </li>

          <li>
            <Link
              to="/locateus"
              onClick={() => setMenuOpen(false)}
            >
              Locate Us
              </Link>
          </li>

        </ul>

      </div>

    </header>
  );
};

export default Header;