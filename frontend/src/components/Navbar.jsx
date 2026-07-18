import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  
  const navigate = useNavigate();
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10  backdrop-blur-xl">
      
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide">
          <span className="text-orange-500">Prep</span>
          <span className="text-white">Wise</span>
          <span className="text-violet-500"> AI</span>
        </h1>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          
          <Link
            to="/"
            className="hover:text-orange-400 transition duration-300"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="hover:text-orange-400 transition duration-300"
          >
            Signup
          </Link>

          <Link
            to="/dashboard"
            className="hover:text-orange-400 transition duration-300"
          >
            Dashboard
          </Link>
        </div>

        {/* Button */}
        <button onClick={() => navigate("/chat")} className="bg-orange-500 hover:bg-orange-600 transition duration-300 px-5 py-2 rounded-full text-sm font-semibold shadow-lg shadow-orange-500/20">
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default Navbar;