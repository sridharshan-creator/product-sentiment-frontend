import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "../App.css";

function Navbar() {
  const [hide, setHide] = useState(false);
  let lastScrollY = 0;

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      if (currentY > lastScrollY) {
        setHide(true);
      } else {
        setHide(false);
      }

      lastScrollY = currentY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar glass ${hide ? "hideNavbar" : ""}`}>

      <div className="logo">SentimentAI</div>

      <ul className="navLinks">

        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "navItem activeNav" : "navItem"
            }
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "navItem activeNav" : "navItem"
            }
          >
            Dashboard
          </NavLink>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;