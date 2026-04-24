import { Link } from "react-router-dom";
import { useGetTopProductsQuery } from "../redux/api/productApiSlice";
import Loader from "./Loader";
import ProductCarousel from "../pages/Products/ProductCarousel";

const Header = () => {
  const { data, isLoading, error } = useGetTopProductsQuery();

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="glass-panel rounded-[2rem] p-8 text-center text-red-200">
        Unable to load the featured collection.
      </div>
    );
  }

  const spotlight = data.slice(0, 3);

  return (
    <section className="fade-up relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(17,18,27,0.94),rgba(10,11,15,0.94))] p-6 shadow-[0_24px_100px_rgba(0,0,0,0.35)] lg:p-8">
      <div className="hero-orb one" />
      <div className="hero-orb two" />
      <div className="hero-orb three" />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="relative z-10 max-w-3xl min-w-0">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-pink-400/30 bg-pink-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-pink-300">
            ShopSphere essentials
          </div>

          <h1 className="font-display max-w-2xl text-5xl font-bold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
            Commerce that feels like a product launch, not a template.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
            Browse live products, manage favorites, place orders, and handle store operations from one streamlined experience.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="rounded-full bg-[linear-gradient(135deg,#ff4d8d,#ff7bb0)] px-6 py-3 font-semibold text-white shadow-lg shadow-pink-500/20 transition hover:translate-y-[-1px]"
            >
              Explore the shop
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ["Live catalog", "Seeded with real product-style data"],
              ["Secure access", "Customer and admin accounts available"],
              ["High uptime", "Fallback storage keeps the store online"],
            ].map(([title, copy]) => (
              <div key={title} className="glass-panel rounded-2xl p-4">
                <p className="font-display text-lg font-semibold text-white">
                  {title}
                </p>
                <p className="mt-1 text-sm leading-6 text-zinc-400">{copy}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <div className="marquee text-sm text-zinc-300">
              <span>Designer-led storefront</span>
              <span>Interactive shopping flow</span>
              <span>Mobile-ready layout</span>
              <span>Admin dashboard included</span>
              <span>Gen Z commerce energy</span>
              <span>Designer-led storefront</span>
              <span>Interactive shopping flow</span>
              <span>Mobile-ready layout</span>
              <span>Admin dashboard included</span>
              <span>Gen Z commerce energy</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 space-y-4 min-w-0">
          <div className="glass-panel-strong overflow-hidden rounded-[1.75rem] p-4 lg:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">
                  Spotlight drop
                </p>
                <h2 className="font-display text-2xl font-bold text-white">
                  Curated for real shoppers
                </h2>
              </div>
              <div className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                Live now
              </div>
            </div>

            <ProductCarousel />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {spotlight.map((product) => (
              <Link
                key={product._id}
                to={`/product/${product._id}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:bg-white/10"
              >
                <div className="aspect-[4/4] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <p className="line-clamp-2 text-sm font-semibold text-white">
                    {product.name}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{product.brand}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
