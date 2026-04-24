import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useGetProductsQuery } from "../redux/api/productApiSlice";
import Loader from "../components/Loader";
import Header from "../components/Header";
import ProductCard from "./Products/ProductCard";
import { AiOutlineArrowRight, AiOutlineShopping, AiOutlineRocket } from "react-icons/ai";
import { FaShieldAlt, FaUser } from "react-icons/fa";
import BrandLogo from "../components/BrandLogo.jsx";

const Home = () => {
  const { keyword } = useParams();
  const { userInfo } = useSelector((state) => state.auth);
  const { data, isLoading, isError } = useGetProductsQuery({ keyword });
  const products = data?.products || [];
  const cardDelays = ["delay-1", "delay-2", "delay-3"];
  const fallbackCollageImages = [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=600&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1620807773206-49c1f2957417?q=80&w=1470&auto=format&fit=crop",
  ];
  const collagePlaceholder = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#111827"/>
          <stop offset="100%" stop-color="#0b1220"/>
        </linearGradient>
      </defs>
      <rect width="800" height="520" fill="url(#g)"/>
      <circle cx="160" cy="120" r="110" fill="rgba(255,255,255,0.04)"/>
      <circle cx="690" cy="430" r="130" fill="rgba(255,255,255,0.03)"/>
      <text x="50%" y="48%" fill="#d1d5db" font-size="44" text-anchor="middle" font-family="Arial, sans-serif">ShopSphere</text>
      <text x="50%" y="60%" fill="#94a3b8" font-size="24" text-anchor="middle" font-family="Arial, sans-serif">Image unavailable</text>
    </svg>`
  )}`;
  const collageImages = [
    ...new Set([
      ...products.map((product) => product.image).filter(Boolean),
      ...fallbackCollageImages,
    ]),
  ].slice(0, 6);

  const handleCollageImageError = (event, index) => {
    const imageEl = event.currentTarget;
    const fallbackState = imageEl.dataset.fallbackState || "primary";

    if (fallbackState === "placeholder") {
      return;
    }

    if (fallbackState === "primary") {
      imageEl.dataset.fallbackState = "backup";
      imageEl.src = fallbackCollageImages[index % fallbackCollageImages.length];
      return;
    }

    imageEl.dataset.fallbackState = "placeholder";
    imageEl.src = collagePlaceholder;
  };

  return (
    <div className="space-y-14 lg:space-y-16">
      {!keyword ? (
        <>
          {/* Landing Hero - Only show to unauthenticated users */}
          {!userInfo && (
            <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(17,18,27,0.94),rgba(10,11,15,0.94))] p-8 shadow-[0_24px_100px_rgba(0,0,0,0.35)] lg:p-12">
              <div className="hero-orb one" />
              <div className="hero-orb two" />
              <div className="hero-orb three" />

              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center relative z-10">
                <div>
                  <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-pink-400/30 bg-pink-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-pink-300">
                    <BrandLogo size={20} className="mr-1 shadow-none" /> Welcome to ShopSphere
                  </div>

                  <h1 className="font-display text-5xl font-bold leading-[1.1] text-white sm:text-6xl">
                    Modern e-commerce, redefined
                  </h1>

                  <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">
                    Explore a production-style storefront with fast browsing, secure accounts, order tracking, and a polished shopping journey.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link
                      to="/shop"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white transition hover:bg-white/20"
                    >
                      Start shopping <AiOutlineArrowRight size={18} />
                    </Link>
                    <Link
                      to="/register"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
                    >
                      Create account <AiOutlineArrowRight size={18} />
                    </Link>
                  </div>

                  <div className="mt-10 grid gap-3 sm:grid-cols-3">
                    {[
                      { icon: AiOutlineShopping, label: "500+ Products", desc: "Curated catalog" },
                      { icon: FaUser, label: "Fast Checkout", desc: "In seconds" },
                      { icon: FaShieldAlt, label: "Secure Admin", desc: "Full control" },
                    ].map(({ icon: Icon, label, desc }) => (
                      <div key={label} className="glass-panel rounded-2xl p-4">
                        <Icon size={24} className="mb-2 text-pink-400" />
                        <p className="font-semibold text-white text-sm">{label}</p>
                        <p className="text-xs text-zinc-400 mt-1">{desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative hidden lg:block">
                  <div className="glass-panel rounded-[2rem] p-6 space-y-4">
                    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-2">
                      <div className="hero-collage-track grid h-72 grid-cols-3 gap-2 xl:h-80">
                        {collageImages.map((image, index) => (
                          <div
                            key={`${image}-${index}`}
                            className="hero-collage-item overflow-hidden rounded-md"
                            style={{ animationDelay: `${index * 160}ms` }}
                          >
                            <img
                              src={image}
                              alt="Store product"
                              className="hero-collage-image h-full w-full object-cover opacity-80"
                              loading="lazy"
                              onError={(event) => handleCollageImageError(event, index)}
                            />
                          </div>
                        ))}
                      </div>
                      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,7,16,0.28),rgba(4,7,16,0.76))]" />
                      <div className="pointer-events-none absolute -inset-x-4 bottom-[-3.5rem] h-28 bg-[radial-gradient(ellipse_at_center,rgba(12,18,38,0.58),transparent_70%)]" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs uppercase tracking-[0.24em] text-pink-300 font-semibold">Featured drop</p>
                      <h3 className="font-display text-xl font-bold text-white">Fresh arrivals</h3>
                      <p className="text-sm text-zinc-400">A multi-product moodboard that showcases the catalog at a glance.</p>
                      <p className="text-lg font-bold text-white">24+ products live</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Header for authenticated users */}
          {userInfo && <Header />}
        </>
      ) : null}

      {isLoading ? (
        <Loader />
      ) : (
        <>
          {/* Featured Products */}
          {!userInfo && (
            <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 lg:p-8">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs uppercase tracking-[0.26em] text-pink-300">
                    Curated collection
                  </p>
                  <h2 className="mt-2 font-display text-4xl font-bold text-white lg:text-5xl">
                    Featured products
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-300">
                    Browse our hand-picked selection of products. Each item is real product data with internet-backed imagery.
                  </p>
                </div>

                <Link
                  to="/shop"
                  className="w-fit rounded-full border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20"
                >
                  View all
                </Link>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {(isError ? [] : products).slice(0, 6).map((product, index) => (
                  <div key={product._id} className={`fade-up ${cardDelays[Math.min(index, 2)]}`}>
                    <ProductCard p={product} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Why ShopSphere & Features - Only show to unauthenticated users */}
          {!userInfo && (
            <>
              <section className="grid gap-4 lg:grid-cols-3">
                {[
                  {
                    title: "Modern UI",
                    icon: "✨",
                    copy: "Built with latest React patterns and Tailwind CSS for a premium feel.",
                  },
                  {
                    title: "Operational Store",
                    icon: "⚡",
                    copy: "Inventory, orders, and account flows work together for day-to-day commerce operations.",
                  },
                  {
                    title: "Always Available",
                    icon: "🚀",
                    copy: "Built-in fallback data keeps the storefront running even if external services are unavailable.",
                  },
                ].map(({ title, icon, copy }) => (
                  <div key={title} className="fade-up glass-panel rounded-[1.75rem] p-5">
                    <p className="text-2xl mb-2">{icon}</p>
                    <p className="font-display text-lg font-semibold text-white">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{copy}</p>
                  </div>
                ))}
              </section>

              <section className="grid gap-5 lg:grid-cols-3">
                {[
                  {
                    icon: "🛒",
                    title: "Smart Shopping",
                    copy: "Add to cart, manage favorites, and track your purchases in real-time.",
                  },
                  {
                    icon: "⚙️",
                    title: "Admin Dashboard",
                    copy: "Full CRUD operations for products, categories, orders, and users.",
                  },
                  {
                    icon: "🔐",
                    title: "Secure Auth",
                    copy: "JWT-based authentication with role-based access control.",
                  },
                ].map(({ icon, title, copy }) => (
                  <div key={title} className="glass-panel rounded-[1.75rem] p-5">
                    <p className="text-3xl mb-3">{icon}</p>
                    <p className="font-display text-lg font-semibold text-white">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{copy}</p>
                  </div>
                ))}
              </section>
            </>
          )}

          {/* CTA Section */}
          {!userInfo && (
            <section className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-pink-500/10 to-purple-500/10 p-8 text-center lg:p-12">
              <p className="text-xs uppercase tracking-[0.26em] text-pink-300">Ready to start?</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white lg:text-4xl">
                Join thousands of users on ShopSphere
              </h2>
              <p className="mt-4 text-lg text-zinc-300">
                Create your account now and explore our full catalog
              </p>
              <Link
                to="/register"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white transition hover:bg-white/20"
              >
                Get started free <AiOutlineArrowRight size={18} />
              </Link>
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default Home;
