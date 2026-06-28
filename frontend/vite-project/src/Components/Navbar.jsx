import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <Link to="/" className="text-2xl font-bold text-indigo-600">
          SaaSify
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="hover:text-indigo-600">
            Features
          </a>

          <a href="#about" className="hover:text-indigo-600">
            About
          </a>

          <a href="#contact" className="hover:text-indigo-600">
            Contact
          </a>

          <Link
            to="/signup"
            className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;