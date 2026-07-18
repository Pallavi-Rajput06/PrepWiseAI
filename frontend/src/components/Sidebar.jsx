import {
  Link,
  useLocation,
  useNavigate
} from "react-router-dom";
import API from "../api/axios";



const Sidebar = () => {

  const location = useLocation();

  const navigate = useNavigate();
  const handleLogout = async () => {

    try {
  
      await API.post("/auth/logout");
  
      localStorage.removeItem("token");
  
      navigate("/");
  
    } catch (error) {
  
      console.log(error);
    }
  };

  return (
    <div className="fixed top-0 left-0 w-[290px] h-screen border-r border-white/10 bg-black p-6 z-50">
      <h1 className="text-3xl font-bold mb-12">
        <span className="text-orange-500">Prep</span>
        <span className="text-white">Wise</span>
        <span className="text-violet-500">AI</span>
      </h1>
      <div className="flex flex-col justify-between h-[85vh]">
        {/* Links */}
        <div className="flex flex-col gap-4">          <Link
            to="/dashboard"
            className={`px-5 py-4 rounded-2xl transition duration-300 border

${location.pathname === "/dashboard"

                ? "bg-orange-500/20 border-orange-500/30"

                : "border-white/10 hover:border-orange-500/30 hover:bg-white/5"
              }`}        >
            📊 Dashboard
          </Link>

          <Link
            to="/resume"
            className={`px-5 py-4 rounded-2xl transition duration-300 border

            ${location.pathname === "/resume"

                ? "bg-orange-500/20 border-orange-500/30"

                : "border-white/10 hover:border-orange-500/30 hover:bg-white/5"
              }`}        >
            📄 Resume Analyzer
          </Link>

          <Link
            to="/interview"
            className={`px-5 py-4 rounded-2xl transition duration-300 border

            ${location.pathname === "/interview"

                ? "bg-orange-500/20 border-orange-500/30"

                : "border-white/10 hover:border-orange-500/30 hover:bg-white/5"
              }`}        >
            🎤 Mock Interview
          </Link>


          <Link
  to="/assessment"
  className={`px-5 py-4 rounded-2xl transition duration-300 border
  ${
    location.pathname === "/assessment"
      ? "bg-orange-500/20 border-orange-500/30"
      : "border-white/10 hover:border-orange-500/30 hover:bg-white/5"
  }`}
>
  📝 Assessment Test
</Link>

          <Link
            to="/history"
            className={`px-5 py-4 rounded-2xl transition duration-300 border

            ${location.pathname === "/history"

                ? "bg-orange-500/20 border-orange-500/30"

                : "border-white/10 hover:border-orange-500/30 hover:bg-white/5"
              }`}        >
            🕒 History
          </Link>
        </div>

        {/* Logout */}
        <button
  onClick={handleLogout}
  className="w-[80%] mb-3 bg-orange-500 hover:bg-orange-600 transition duration-300 px-2 py-3 rounded-full font-semibold shadow-lg shadow-orange-500/20"
>
  Logout
</button>
      </div>

    </div>
  );
};

export default Sidebar;