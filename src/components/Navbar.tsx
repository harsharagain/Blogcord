import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="w-full border-b border-gray-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/">
          <img src={logo} alt="Blogcord" className="w-40" />
        </Link>
        <div className="flex items-center gap-5">
          <Link to="/explore" className="text-gray-600 hover:text-black">
            Explore
          </Link>
          <Link to="/login" className="text-gray-600 hover:text-black">
            Login
          </Link>
          <Link to="/register" className="rounded-4xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
