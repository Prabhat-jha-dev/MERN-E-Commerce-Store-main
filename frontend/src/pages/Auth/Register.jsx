import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useRegisterMutation } from "../../redux/api/usersApiSlice";
import { setCredentials } from "../../redux/features/auth/authSlice";
import { toast } from "react-toastify";
import Loader from "../../components/Loader";
import Message from "../../components/Message";
import RoleModal from "../../components/RoleModal";
import { AiOutlineArrowRight } from "react-icons/ai";
import { FaShieldAlt, FaUser } from "react-icons/fa";
import getErrorMessage from "../../Utils/errorMessage";
import BrandLogo from "../../components/BrandLogo.jsx";

const REGISTER_IMAGE = "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=85";

const Register = () => {
  const [username, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("customer");
  const [showRoleModal, setShowRoleModal] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [register, { isLoading }] = useRegisterMutation();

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

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const res = await register({ username, email, password }).unwrap();
      dispatch(setCredentials({ ...res }));
      navigate(redirect);
      toast.success("Registration successful!");
    } catch (err) {
      toast.error(getErrorMessage(err, "Registration failed"));
    }
  };

  return (
    <>
      <RoleModal
        isOpen={showRoleModal}
        onSelectRole={(role) => {
          setSelectedRole(role);
          setShowRoleModal(false);
        }}
        onClose={() => navigate("/login")}
      />

      <div className="grid min-h-screen gap-6 lg:grid-cols-2">
        {/* Left Section - Image & Benefits */}
        <div className="relative hidden overflow-hidden rounded-3xl lg:block">
          <img
            src={REGISTER_IMAGE}
            alt="Join ShopSphere"
            className="absolute inset-0 h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.style.background = "linear-gradient(135deg,#1a0a2e,#16213e)";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080c] via-transparent to-transparent" />
          
          <div className="absolute inset-0 flex flex-col justify-end p-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">Welcome to ShopSphere</h3>
                <p className="text-sm text-zinc-400">Join thousands of users enjoying modern e-commerce</p>
              </div>
              <div className="space-y-3">
                {[
                  { icon: <FaUser />, title: "Shop with ease", desc: "Browse thousands of products" },
                  { icon: <FaShieldAlt />, title: "Secure account", desc: "Your data is encrypted" },
                  { icon: "⚡", title: "Fast checkout", desc: "Complete purchases in seconds" },
                  { icon: "❤️", title: "Save favorites", desc: "Mark products you love" },
                ].map(({ icon, title, desc }, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-pink-500/20 text-pink-400">
                      {typeof icon === "string" ? icon : icon}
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

        {/* Right Section - Form */}
        <div className="flex flex-col justify-center px-4 py-8 sm:px-8">
          <div className="mx-auto w-full max-w-md space-y-8">
            <div>
              <BrandLogo className="mb-6" />
              <p className="text-xs uppercase tracking-[0.26em] text-pink-300">Get started</p>
              <h1 className="mt-3 font-display text-4xl font-bold text-white">Create your account</h1>
              <p className="mt-4 text-sm leading-6 text-zinc-400">
                Join ShopSphere and start exploring amazing products.
              </p>
            </div>

            {/* Role Badge */}
            <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white ${
                  selectedRole === "admin" 
                    ? "" 
                    : ""
                }`}>
                  {selectedRole === "admin" ? <FaShieldAlt /> : <FaUser />}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] font-semibold text-zinc-300">Account type</p>
                  <p className="text-sm font-semibold text-white capitalize">{selectedRole}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowRoleModal(true)}
                className="text-xs font-semibold text-pink-400 transition hover:text-pink-300"
              >
                Change
              </button>
            </div>

            {/* Registration Form */}
            <form onSubmit={submitHandler} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-[0.22em] font-semibold text-zinc-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder="John Doe"
                  value={username}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-500 transition focus:border-white/30 focus:bg-white/10 focus:outline-none"
                />
              </div>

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

              <div>
                <label htmlFor="confirmPassword" className="block text-xs uppercase tracking-[0.22em] font-semibold text-zinc-300 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  required
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-500 transition focus:border-white/30 focus:bg-white/10 focus:outline-none"
                />
              </div>

              <button
                disabled={isLoading}
                type="submit"
                className="w-full rounded-full border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20 disabled:opacity-50"
              >
                {isLoading ? "Creating account..." : (
                  <span className="flex items-center justify-center gap-2">
                    Create account <AiOutlineArrowRight size={16} />
                  </span>
                )}
              </button>
            </form>

            {/* Sign In Link */}
            <div className="text-center">
              <p className="text-sm text-zinc-400">
                Already have an account?{" "}
                <Link
                  to={redirect ? `/login?redirect=${redirect}` : "/login"}
                  className="font-semibold text-pink-400 transition hover:text-pink-300"
                >
                  Sign in
                </Link>
              </p>
            </div>

            {/* Footer Info */}
            <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-center text-xs text-zinc-500">
              Secure account creation • 100% data privacy
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
