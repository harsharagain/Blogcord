import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#explore") {
      document.getElementById("explore")?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [location]);

  const handleHomeClick = () => {
    setMenuOpen(false);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/">
          <img src={logo} alt="Blogcord" className="w-40" />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            to="/"
            onClick={handleHomeClick}
            className="text-gray-600 hover:text-black"
          >
            Home
          </Link>
          <Link to="/#explore" className="text-gray-600 hover:text-black">
            Explore
          </Link>
          <Link to="/write" className="text-gray-600 hover:text-black">
            Create
          </Link>
          <Link to="/login" className="text-gray-600 hover:text-black">
            Login
          </Link>
          <Link
            to="/register"
            className="rounded-full bg-black px-5 py-2 text-white hover:opacity-70"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="text-2xl md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "X" : "☰"}
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="flex flex-col items-start gap-4 border-t border-gray-200 bg-white px-6 py-5 md:hidden">
          <Link
            to="/"
            onClick={handleHomeClick}
            className="text-gray-600 hover:text-black"
          >
            Home
          </Link>
          <Link
            to="/#explore"
            className="text-gray-600 hover:text-black"
            onClick={() => setMenuOpen(false)}
          >
            Explore
          </Link>
          <Link
            to="/write"
            className="text-gray-600 hover:text-black"
            onClick={() => setMenuOpen(false)}
          >
            Create
          </Link>
          <Link
            to="/login"
            className="text-gray-600 hover:text-black"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>
          <Link
            to="/register"
            onClick={() => setMenuOpen(false)}
            className="rounded-full bg-black px-5 py-2 text-white hover:opacity-70"
          >
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
