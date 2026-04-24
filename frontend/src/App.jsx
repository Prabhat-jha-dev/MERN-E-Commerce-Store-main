import { Outlet, useLocation } from "react-router-dom";
import Navigation from "./pages/Auth/Navigation";
import TopNav from "./components/TopNav";
import Footer from "./components/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSelector } from "react-redux";

const App = () => {
  const location = useLocation();
  const { userInfo } = useSelector((state) => state.auth);
  
  const isAuthPage = ["/login", "/register"].includes(location.pathname);
  const showSideNav = userInfo && !isAuthPage;
  const showTopNav = !userInfo || isAuthPage;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07080c]">
      <div className="pointer-events-none absolute inset-0 grid-noise opacity-35" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(circle_at_top,_rgba(255,77,141,0.15),_transparent_38%),radial-gradient(circle_at_80%_20%,_rgba(124,92,255,0.18),_transparent_30%)]" />
      <ToastContainer />
      
      {/* Navigation - Show sidebar for logged-in users on shop pages */}
      {showSideNav && <Navigation />}
      
      {/* Top Navigation - Show for unauthenticated users or on auth pages */}
      {showTopNav && <TopNav />}
      
      <main className={`relative min-h-screen flex flex-col ${showSideNav ? "lg:pl-24 xl:pl-28" : ""} ${showTopNav ? "pt-16" : ""}`}>
        <div className="flex-1 mx-auto w-full max-w-[1680px] px-4 pb-10 pt-4 sm:px-6 lg:px-8">
          {!isAuthPage && (
            <div className="fade-up mb-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-300 shadow-[0_12px_50px_rgba(0,0,0,0.2)] backdrop-blur-xl">
              Welcome to ShopSphere. Browse our catalog, manage orders, and enjoy seamless shopping.
            </div>
          )}
          <Outlet />
        </div>
        
        {/* Footer - Show on all non-auth pages */}
        {!isAuthPage && <Footer />}
      </main>
    </div>
  );
};

export default App;
