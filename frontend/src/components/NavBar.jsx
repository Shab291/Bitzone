import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { GrPowerShutdown } from "react-icons/gr";
import { useAgentContext } from "../context/AgentContext";

const Navbar = () => {
  const { navigate, setToken } = useAgentContext();

  //Handle Logout
  const handleLogout = () => {
    setToken(null);

    localStorage.removeItem("token");
    navigate("/login");
    toast.info("You have been logged out.");
  };

  // Array of nav items
  const navItems = [
    { path: "/", label: "Home" },
    { path: "/create", label: "New Player" },
    { path: "/games", label: "Games" },
  ];

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Left Side - Brand */}
          <h1 className="text-xl font-bold tracking-wide text-blue-400">
            🎰 BitZone
          </h1>

          {/* Center - Navigation */}
          <ul className="flex space-x-8 text-lg font-medium">
            {navItems.map((item, index) => (
              <li key={index}>
                <Link to={item.path} className="relative group">
                  <span className="hover:text-blue-400 transition-colors duration-200">
                    {item.label}
                  </span>
                  <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Side - Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700 transition shadow-md"
          >
            <GrPowerShutdown size={20} />
            <span className="hidden sm:inline font-medium">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
