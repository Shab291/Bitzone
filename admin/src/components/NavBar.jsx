import { Link } from "react-router-dom";
import { GrPowerShutdown } from "react-icons/gr";
import { useAdminContext } from "../context/AdminContext";

const Navbar = () => {
  const { handleLogout } = useAdminContext();

  // Array of nav items
  const navItems = [
    { path: "/", label: "Home" },
    { path: "/agent", label: "Agents" },
    { path: "/deposits", label: "Deposits" },
    { path: "/players", label: "Players" },
    { path: "/systems", label: "Systems" },
  ];

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-center h-16">
          <ul className="flex space-x-10 text-lg font-medium">
            {navItems.map((item, index) => (
              <li key={index}>
                <Link
                  to={item.path}
                  className="hover:text-blue-400 transition-colors duration-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <button onClick={() => handleLogout()}>
              <GrPowerShutdown
                className="text-red-500 cursor-pointer hover:scale-110"
                size={24}
              />
            </button>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
