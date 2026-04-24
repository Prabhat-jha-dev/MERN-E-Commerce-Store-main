import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useLoginMutation } from "../../redux/api/usersApiSlice";
import { setCredentials } from "../../redux/features/auth/authSlice";
import { toast } from "react-toastify";
import Loader from "../../components/Loader";
import { AiOutlineArrowRight } from "react-icons/ai";
import getErrorMessage from "../../Utils/errorMessage";
import BrandLogo from "../../components/BrandLogo.jsx";

const LOGIN_IMAGE = "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [login, { isLoading }] = useLoginMutation();
  const { userInfo } = useSelector((state) => state.auth);

  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get("redirect") || "/";

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [navigate, redirect, userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ email, password }).unwrap();
      dispatch(setCredentials({ ...res }));
      navigate(redirect);
    } catch (err) {
      toast.error(getErrorMessage(err, "Login failed"));
    }
  };

  const fillQuickUser = (type) => {
    setEmail(type === "admin" ? "admin@demo.com" : "user@demo.com");
    setPassword("demo123");
    setSelectedRole(type);
  };

  return (
    <div className="grid min-h-screen gap-6 lg:grid-cols-2">
      {/* Left Section - Form */}
      <div className="flex flex-col justify-center px-4 py-8 sm:px-8">
        <div className="mx-auto w-full max-w-md space-y-8">
          <div>
            <BrandLogo className="mb-6" />
            <p className="text-xs uppercase tracking-[0.26em] text-pink-300">Welcome back</p>
            <h1 className="mt-3 font-display text-4xl font-bold text-white">Access your account</h1>
            <p className="mt-4 text-sm leading-6 text-zinc-400">
              Enter your credentials to access your ShopSphere account and continue shopping.
            </p>
          </div>

          {/* Quick Access Card */}
          <div className="glass-panel rounded-2xl p-4">
            <p className="mb-3 text-xs uppercase tracking-[0.22em] font-semibold text-pink-300">
              Quick access
            </p>
            <p className="text-xs text-zinc-400 mb-3">Use pre-filled credentials for instant sign in</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => fillQuickUser("admin")}
                className="flex-1 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                Admin access
              </button>
              <button
                type="button"
                onClick={() => fillQuickUser("customer")}
                className="flex-1 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                Customer access
              </button>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={submitHandler} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-xs uppercase tracking-[0.22em] font-semibold text-zinc-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-500 transition focus:border-white/30 focus:bg-white/10 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs uppercase tracking-[0.22em] font-semibold text-zinc-300 mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-500 transition focus:border-white/30 focus:bg-white/10 focus:outline-none"
              />
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className="w-full rounded-full border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20 disabled:opacity-50"
            >
              {isLoading ? "Signing in..." : (
                <span className="flex items-center justify-center gap-2">
                  Sign in <AiOutlineArrowRight size={16} />
                </span>
              )}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-sm text-zinc-400">
              Don't have an account?{" "}
              <Link
                to={redirect ? `/register?redirect=${redirect}` : "/register"}
                className="font-semibold text-pink-400 transition hover:text-pink-300"
              >
                Create one
              </Link>
            </p>
          </div>

          {/* Footer Info */}
          <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-center text-xs text-zinc-500">
            Secure login • SSL encrypted • Your data is safe
          </div>
        </div>
      </div>

      {/* Right Section - Image & Benefits */}
      <div className="relative hidden overflow-hidden rounded-3xl lg:block">
        <img
          src={LOGIN_IMAGE}
          alt="Shopping experience"
          className="absolute inset-0 h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.style.background = "linear-gradient(135deg,#1a0a2e,#16213e)";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080c] via-transparent to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-8">
          <div className="space-y-4">
            {[
              ["Fast checkout", "Quick and secure payment processing"],
              ["Order tracking", "Real-time updates on your purchases"],
              ["Admin tools", "Full control if you're an admin"],
              ["Favorites", "Save products for later"],
            ].map(([title, desc]) => (
              <div key={title} className="flex gap-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-pink-500/20">
                  <div className="h-1.5 w-1.5 rounded-full bg-pink-400" />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{title}</p>
                  <p className="text-xs text-zinc-400">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
