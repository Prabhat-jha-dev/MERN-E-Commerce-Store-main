import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaTimes } from "react-icons/fa";

const AdminMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    ["/admin/dashboard", "Dashboard"],
    ["/admin/categorylist", "Categories"],
    ["/admin/productlist", "Create Product"],
    ["/admin/allproductslist", "All Products"],
    ["/admin/userlist", "Requests"],
    ["/admin/orderlist", "Orders"],
  ];

  return (
    <>
      <button
        className={`fixed z-50 ${isMenuOpen ? "top-5 right-5" : "top-5 right-5"} rounded-2xl border border-white/10 bg-[#0d0f15]/90 p-3 text-white shadow-xl backdrop-blur-xl`}
        onClick={toggleMenu}
      >
        {isMenuOpen ? (
          <FaTimes color="white" />
        ) : (
          <>
            <div className="w-6 h-0.5 bg-gray-200 my-1"></div>
            <div className="w-6 h-0.5 bg-gray-200 my-1"></div>
            <div className="w-6 h-0.5 bg-gray-200 my-1"></div>
          </>
        )}
      </button>

      {isMenuOpen && (
        <section className="fixed right-5 top-20 z-50 w-64 rounded-2xl border border-white/10 bg-[#0d0f15]/95 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <p className="mb-3 text-xs uppercase tracking-[0.22em] text-pink-300">Admin navigation</p>
          <ul className="list-none space-y-2">
            {navItems.map(([to, label]) => (
              <li key={to}>
                <NavLink
                  className={({ isActive }) =>
                    `block rounded-xl px-3 py-2 text-sm font-semibold transition ${
                      isActive
                        ? "bg-pink-500/20 text-pink-300"
                        : "bg-white/5 text-zinc-200 hover:bg-white/10"
                    }`
                  }
                  to={to}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
};

export default AdminMenu;
