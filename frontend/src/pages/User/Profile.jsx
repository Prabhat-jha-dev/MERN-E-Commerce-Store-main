import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import Loader from "../../components/Loader";
import { useProfileMutation } from "../../redux/api/usersApiSlice";
import { setCredentials } from "../../redux/features/auth/authSlice";
import { Link } from "react-router-dom";
import getErrorMessage from "../../Utils/errorMessage";

const Profile = () => {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { userInfo } = useSelector((state) => state.auth);

  const [updateProfile, { isLoading: loadingUpdateProfile }] =
    useProfileMutation();

  useEffect(() => {
    setUserName(userInfo.username);
    setEmail(userInfo.email);
  }, [userInfo.email, userInfo.username]);

  const dispatch = useDispatch();

  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
    } else {
      try {
        const res = await updateProfile({
          _id: userInfo._id,
          username,
          email,
          password,
        }).unwrap();
        dispatch(setCredentials({ ...res }));
        toast.success("Profile updated successfully");
      } catch (err) {
        toast.error(getErrorMessage(err, "Profile update failed"));
      }
    }
  };

  return (
    <div className="space-y-6">
      <section className="glass-panel mx-auto max-w-3xl rounded-[2rem] p-6 lg:p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-pink-300">Account settings</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white">Your profile</h1>

        <form onSubmit={submitHandler} className="mt-6 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-200">Name</label>
              <input
                type="text"
                placeholder="Enter name"
                className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white placeholder:text-zinc-500 focus:border-pink-400 focus:outline-none"
                value={username}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-200">Email address</label>
              <input
                type="email"
                placeholder="Enter email"
                className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white placeholder:text-zinc-500 focus:border-pink-400 focus:outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-200">New password</label>
              <input
                type="password"
                placeholder="Enter new password"
                className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white placeholder:text-zinc-500 focus:border-pink-400 focus:outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-200">Confirm password</label>
              <input
                type="password"
                placeholder="Confirm password"
                className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white placeholder:text-zinc-500 focus:border-pink-400 focus:outline-none"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-full bg-[linear-gradient(135deg,#ff4d8d,#7c5cff)] px-6 py-3 text-sm font-semibold text-white"
            >
              Save profile
            </button>

            <Link
              to="/user-orders"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-100 hover:bg-white/10"
            >
              My orders
            </Link>
          </div>

          {loadingUpdateProfile && <Loader />}
        </form>
      </section>
    </div>
  );
};

export default Profile;
