import { FaBars, FaBell, FaUserCircle, FaSignOutAlt } from "react-icons/fa";

const Navbar = ({ toggleSidebar }) => {
  return (
    <header className="bg-white shadow-md h-16 flex flex-row items-center justify-between px-6">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="text-2xl text-gray-700 hover:text-orange-500"
        >
          <FaBars />
        </button>

        <h1 className="text-xl font-bold text-orange-500">
          CoffeeShop Admin
        </h1>
      </div>

      {/* Center */}
      <div className="hidden md:block w-1/3">
        <input
          type="text"
          placeholder="Search..."
          className="w-full border rounded-lg px-4 py-2 outline-none focus:border-orange-500"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">
        <button className="relative text-xl text-gray-700">
          <FaBell />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            3
          </span>
        </button>

        <div className="flex items-center gap-2 cursor-pointer">
          <FaUserCircle className="text-3xl text-orange-500" />
          <span className="hidden md:block font-medium">Admin</span>
        </div>

        <button className="text-gray-700 hover:text-red-500">
          <FaSignOutAlt size={20} />
        </button>
      </div>
    </header>
  );
};

export default Navbar;