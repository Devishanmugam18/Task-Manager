import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (

    <nav className="bg-gray-800 text-white px-6 py-3">
      <div className="flex justify-between items-center">
        {/* Left - Logo/Brand */}
        <Link to="/" className="text-xl font-bold">
          Task Manager
        </Link>

        {/* Hamburger (Mobile only) */}
        <button
          className="md:hidden block text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Links (Desktop) */}
        <div className="hidden md:flex gap-4 items-center">
          <Link to="/" className="hover:underline">
            Tasks
          </Link>
          {!user && (
            <>
              <Link to="/login" className="hover:underline">
                Login
              </Link>
              <Link to="/register" className="hover:underline">
                Register
              </Link>
            </>
          )}
          {user && (
            <>
              <span className="text-sm">Hi, {user.name}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      {/* Links (Mobile Dropdown) */}
      {menuOpen && (
        <div className="mt-2 flex flex-col gap-2 md:hidden">
          <Link
            to="/"
            className="hover:underline"
            onClick={() => setMenuOpen(false)}
          >
            Tasks
          </Link>
          {!user && (
            <>
              <Link
                to="/login"
                className="hover:underline"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="hover:underline"
                onClick={() => setMenuOpen(false)}
              >
                Register
              </Link>
            </>
          )}
          {user && (
            <>
              <span className="text-sm">Hi, {user.name}</span>
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;