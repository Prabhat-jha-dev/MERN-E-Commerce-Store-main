import { Link } from "react-router-dom";
import { AiOutlineGithub, AiOutlineLinkedin, AiOutlineTwitter } from "react-icons/ai";
import BrandLogo from "./BrandLogo.jsx";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#07080c] py-12 text-white/80">
      <div className="mx-auto max-w-[1920px] space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="mb-4 flex items-center gap-2">
              <BrandLogo size={40} />
              <p className="font-display text-lg font-bold text-white">ShopSphere</p>
            </Link>
            <p className="max-w-xs text-sm leading-6 text-zinc-400">
              A customer-first online store experience with polished browsing, fast checkout flow, and complete order management.
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 transition hover:bg-white/10"
                title="GitHub"
              >
                <AiOutlineGithub size={18} />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 transition hover:bg-white/10"
                title="LinkedIn"
              >
                <AiOutlineLinkedin size={18} />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 transition hover:bg-white/10"
                title="Twitter"
              >
                <AiOutlineTwitter size={18} />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">Shop</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/shop" className="text-zinc-400 transition hover:text-pink-400">
                  Browse products
                </Link>
              </li>
              <li>
                <Link to="/favorite" className="text-zinc-400 transition hover:text-pink-400">
                  Favorites
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-zinc-400 transition hover:text-pink-400">
                  Shopping cart
                </Link>
              </li>
              <li>
                <a href="#" className="text-zinc-400 transition hover:text-pink-400">
                  New arrivals
                </a>
              </li>
            </ul>
          </div>

          {/* Account Links */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">Account</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/login" className="text-zinc-400 transition hover:text-pink-400">
                  Sign in
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-zinc-400 transition hover:text-pink-400">
                  Create account
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-zinc-400 transition hover:text-pink-400">
                  Profile
                </Link>
              </li>
              <li>
                <Link to="/user-orders" className="text-zinc-400 transition hover:text-pink-400">
                  My orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Info Links */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">Info</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#" className="text-zinc-400 transition hover:text-pink-400">
                  About us
                </a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 transition hover:text-pink-400">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 transition hover:text-pink-400">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 transition hover:text-pink-400">
                  Terms of service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-center text-sm text-zinc-500 sm:text-left">
              © {currentYear} ShopSphere. Reliable shopping, secure checkout, and practical store operations.
            </p>
            <p className="text-sm text-zinc-500">
              Free shipping over $75 • 30-day returns • Support 24/7
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
