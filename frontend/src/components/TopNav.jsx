import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { AiOutlineLogin, AiOutlineUserAdd, AiOutlineShoppingCart } from "react-icons/ai";
import FavoritesCount from "../pages/Products/FavoritesCount";
import BrandLogo from "./BrandLogo.jsx";

const TopNav = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  const navigate = useNavigate();

  return (
    <div className="fixed top-0 left-0 right-0 z-40 border-b border-white/10 bg-[#07080c]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1920px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo & Brand */}
        <Link to="/" className="flex items-center gap-3">
          <BrandLogo size={40} />
          <div className="hidden sm:block">
            <p className="font-display text-lg font-bold tracking-wide text-white">ShopSphere</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">Commerce lab</p>
          </div>
        </Link>

        {/* Right Section - Auth & Cart */}
        <div className="flex items-center gap-4">
          {!userInfo ? (
            <>
              <button
                onClick={() => navigate("/login")}
                className="hidden sm:flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/10"
              >
                <AiOutlineLogin size={16} />
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <span className="hidden sm:inline">Get Started</span>
                <span className="sm:hidden">
                  <AiOutlineUserAdd size={18} />
                </span>
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <div className="relative flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white">
                <AiOutlineShoppingCart size={18} />
                <span>{cartItems.length > 0 ? cartItems.reduce((a, c) => a + c.qty, 0) : 0}</span>
              </div>
              <Link to="/favorite" className="relative flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white">
                ♥ <FavoritesCount />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopNav;
