import React from "react";
import { BsShop } from "react-icons/bs";

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem("User"));
  return (
    <nav className="bg-white shadow-md px-6 py-3 flex items-center justify-between">
      {/* --- Left: Logo --- */}
      <div className="text-2xl font-bold text-cyan-600">
        <BsShop /> MyShop
      </div>

      {/* --- Center: Menu --- */}
      <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
        <li className="hover:text-cyan-600 cursor-pointer">Home</li>
        <li className="hover:text-cyan-600 cursor-pointer">Products</li>
        <li className="hover:text-cyan-600 cursor-pointer">About</li>
        <li className="hover:text-cyan-600 cursor-pointer">Contact</li>
      </ul>

      {/* --- Right: Search + User --- */}
      <div className="flex items-center space-x-4">
        {/* Search bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="border border-cyan-600 rounded-full px-4 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* User avatar */}
        <div className="w-9 h-9 rounded-full bg-cyan-600 flex items-center justify-center text-white font-bold">
          {user?.name ? user.name.slice(0, 2).toUpperCase() : "??"}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
