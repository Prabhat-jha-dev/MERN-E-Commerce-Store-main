import { useMemo, useState } from "react";
import {
  AiOutlineHome,
  AiOutlineShopping,
  AiOutlineLogin,
  AiOutlineUserAdd,
  AiOutlineShoppingCart,
  AiOutlineAppstore,
} from "react-icons/ai";
import { FaHeart } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navigation.css";
import { useSelector, useDispatch } from "react-redux";
import { useLogoutMutation } from "../../redux/api/usersApiSlice";
import { logout } from "../../redux/features/auth/authSlice";
import { resetCart } from "../../redux/features/cart/cartSlice.js";
import FavoritesCount from "../Products/FavoritesCount";
import BrandLogo from "../../components/BrandLogo.jsx";

const Navigation = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  const location = useLocation();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const isActive = useMemo(
    () => (path) => location.pathname === path,
    [location.pathname]
  );

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      dispatch(resetCart());
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{ zIndex: 9999 }}
      className="group fixed left-0 top-0 hidden h-screen w-20 flex-col justify-between border-r border-white/10 bg-[#07080c]/90 p-4 text-white shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-300 hover:w-64 xl:flex lg:flex"
      id="navigation-container"
    >
      <div className="flex flex-col gap-3">
        <Link to="/" className="mb-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-3">
          <BrandLogo />
          <div className="hidden group-hover:block">
            <p className="font-display text-lg font-bold tracking-wide">ShopSphere</p>
            <p className="text-xs uppercase tracking-[0.22em] text-zinc-400">Commerce platform</p>
          </div>
        </Link>

        <div className="hidden rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-xs text-zinc-300 group-hover:block">
          <p className="mb-1 flex items-center gap-2 font-semibold text-pink-400">
            <AiOutlineAppstore /> Store preview
          </p>
          <p>Browse products, manage cart, and explore admin operations.</p>
        </div>

        <Link
          to="/"
          className={`flex items-center gap-3 rounded-2xl px-3 py-3 transition-all duration-200 hover:bg-white/10 ${isActive("/") ? "bg-white/10 text-pink-400" : "text-white/80"}`}
        >
          <AiOutlineHome size={22} />
          <span className="hidden text-sm font-medium tracking-wide group-hover:block">Home</span>
        </Link>

        <Link
          to="/shop"
          className={`flex items-center gap-3 rounded-2xl px-3 py-3 transition-all duration-200 hover:bg-white/10 ${isActive("/shop") ? "bg-white/10 text-pink-400" : "text-white/80"}`}
        >
          <AiOutlineShopping size={22} />
          <span className="hidden text-sm font-medium tracking-wide group-hover:block">Shop</span>
        </Link>

        <Link to="/cart" className={`relative flex items-center gap-3 rounded-2xl px-3 py-3 transition-all duration-200 hover:bg-white/10 ${isActive("/cart") ? "bg-white/10 text-pink-400" : "text-white/80"}`}>
          <AiOutlineShoppingCart size={22} />
          <span className="hidden text-sm font-medium tracking-wide group-hover:block">Cart</span>

          <div className="absolute left-10 top-2 hidden rounded-full bg-pink-500 px-2 py-0.5 text-[10px] font-semibold text-white group-hover:block">
            {cartItems.length > 0 ? cartItems.reduce((a, c) => a + c.qty, 0) : 0}
          </div>
        </Link>

        <Link to="/favorite" className={`relative flex items-center gap-3 rounded-2xl px-3 py-3 transition-all duration-200 hover:bg-white/10 ${isActive("/favorite") ? "bg-white/10 text-pink-400" : "text-white/80"}`}>
          <FaHeart size={18} />
          <span className="hidden text-sm font-medium tracking-wide group-hover:block">Favorites</span>
          <div className="hidden group-hover:block">
            <FavoritesCount />
          </div>
        </Link>
      </div>

      <div className="relative pt-4">
        <button
          onClick={toggleDropdown}
          className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-left text-gray-100 transition hover:bg-white/10"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white">
              {userInfo ? userInfo.username?.slice(0, 1).toUpperCase() : "G"}
            </div>
            <div className="hidden group-hover:block">
              <p className="text-sm font-semibold">{userInfo ? userInfo.username : "Guest mode"}</p>
              <p className="text-xs text-zinc-400">{userInfo ? (userInfo.isAdmin ? "Admin access" : "Customer access") : "Browse preview"}</p>
            </div>
          </div>
          {userInfo && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-4 w-4 transition-transform ${
                dropdownOpen ? "transform rotate-180" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="white"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={dropdownOpen ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"}
              />
            </svg>
          )}
        </button>

        {dropdownOpen && userInfo && (
          <ul
            className="absolute right-0 bottom-full mb-2 mr-14 space-y-1 glass-panel-strong rounded-2xl overflow-hidden border border-white/10 text-white min-w-[150px] shadow-2xl z-[9999]"
          >
            {userInfo.isAdmin && (
              <>
                <li>
                  <Link
                    to="/admin/dashboard"
                    className="block px-4 py-2.5 text-sm transition-colors hover:bg-white/10 hover:text-pink-400"
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admin/productlist"
                    className="block px-4 py-2.5 text-sm transition-colors hover:bg-white/10 hover:text-pink-400"
                  >
                    Products
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admin/categorylist"
                    className="block px-4 py-2.5 text-sm transition-colors hover:bg-white/10 hover:text-pink-400"
                  >
                    Category
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admin/orderlist"
                    className="block px-4 py-2.5 text-sm transition-colors hover:bg-white/10 hover:text-pink-400"
                  >
                    Orders
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admin/userlist"
                    className="block px-4 py-2.5 text-sm transition-colors hover:bg-white/10 hover:text-pink-400"
                  >
                    Requests
                  </Link>
                </li>
              </>
            )}

            <li>
              <Link to="/profile" className="block px-4 py-2.5 text-sm transition-colors hover:bg-white/10 hover:text-pink-400 border-t border-white/10">
                Profile
              </Link>
            </li>
            <li>
              <button
                onClick={logoutHandler}
                className="block w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-white/10 hover:text-red-400"
              >
                Logout
              </button>
            </li>
          </ul>
        )}
        {!userInfo && (
          <div className="mt-3 flex flex-col gap-2">
            <Link
              to="/login"
              className="flex items-center gap-3 rounded-2xl px-3 py-3 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <AiOutlineLogin size={22} />
              <span className="hidden text-sm font-medium group-hover:block">Login</span>
            </Link>
            <Link
              to="/register"
              className="flex items-center gap-3 rounded-2xl px-3 py-3 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <AiOutlineUserAdd size={22} />
              <span className="hidden text-sm font-medium group-hover:block">Register</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navigation;
