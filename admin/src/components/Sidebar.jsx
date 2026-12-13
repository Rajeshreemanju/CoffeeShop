import {
  FaTachometerAlt,
  FaBoxOpen,
  FaList,
  FaShoppingCart,
  FaUsers,
  FaCog,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", icon: <FaTachometerAlt />, path: "/" },
  { name: "Products", icon: <FaBoxOpen />, path: "/products" },
  { name: "Categories", icon: <FaList />, path: "/categories" },
  { name: "Orders", icon: <FaShoppingCart />, path: "/orders" },
  { name: "Customers", icon: <FaUsers />, path: "/customers" },
  { name: "Settings", icon: <FaCog />, path: "/settings" },
];

function Sidebar({isOpen}) {
  const location = useLocation();

  return (
    <aside
        className={`bg-slate-900 text-white h-screen transition-all duration-300 ${
          isOpen ? "w-64" : "w-20"
        }`}
      >
      <div className={`text-2xl font-bold text-center py-6 border-b border-slate-700 ${ isOpen ? "text-2xl" : "text-sm leading-4"
        }`} >
        CoffeeShop
      </div>

      <nav className="mt-5">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center gap-3 px-5 py-3 transition hover:bg-orange-500 ${
              location.pathname === item.path
                ? "bg-orange-500"
                : ""
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            
            <span
              className={`transition-all duration-300 ${
                isOpen ? "opacity-100" : "opacity-0 hidden"
              }`}
            >
              {item.name}
            </span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;