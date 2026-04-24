import { Link, useNavigate } from "react-router-dom";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/features/cart/cartSlice";
import { toast } from "react-toastify";
import HeartIcon from "./HeartIcon";

// Reliable category-matched fallback images (no ixlib, stable Unsplash URLs)
const FALLBACK_IMAGES = {
  Electronics: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80", // headphones
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80", // smartwatch
    "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=600&auto=format&fit=crop&q=60", // keyboard
    "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80", // wireless mouse
    "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80", // bluetooth speaker
  ],
  Fashion: [
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80", // backpack
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80", // sneakers
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80", // sunglasses
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80", // t-shirt
    "https://images.unsplash.com/photo-1714143136367-7bb68f3f0669?q=80&w=880&auto=format&fit=crop", // jeans
  ],
  Home: [
    "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80", // desk lamp
    "https://images.unsplash.com/photo-1620807773206-49c1f2957417?q=80&w=1470&auto=format&fit=crop", // coffee machine
    "https://images.unsplash.com/photo-1606674556490-c2bbb4ee05e5?w=600&auto=format&fit=crop&q=60", // wall clock
    "https://images.unsplash.com/photo-1580130281320-0ef0754f2bf7?w=600&auto=format&fit=crop&q=60", // table lamp
    "https://plus.unsplash.com/premium_photo-1670869816731-97a307d1c7ab?q=80&w=880&auto=format&fit=crop", // bed sheets
  ],
  Sports: [
    "https://images.unsplash.com/photo-1538805060514-97d8fc5fed1b?auto=format&fit=crop&w=600&q=80", // dumbbells
    "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=600&q=80", // yoga mat
    "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=600&auto=format&fit=crop&q=60", // basketball
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80", // shoes
    "https://images.unsplash.com/photo-1517344368193-41552b6ad3f5?auto=format&fit=crop&w=600&q=80", // sport gear
  ],
  default: [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
  ],
};

const getFallbackImage = (product) => {
  const categoryName = product?.category?.name || "default";
  const pool = FALLBACK_IMAGES[categoryName] || FALLBACK_IMAGES.default;
  // Use product name length as a stable deterministic index
  const index = (product?.name?.length || 0) % pool.length;
  return pool[index];
};

const ProductCard = ({ p, requireLoginForDetails = false }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleDetailsClick = (event) => {
    if (!requireLoginForDetails) {
      return;
    }

    event.preventDefault();
    toast.info("Please sign in to view product details", {
      position: toast.POSITION.TOP_RIGHT,
      autoClose: 1800,
    });
    navigate(`/login?redirect=/product/${p._id}`);
  };

  const addToCartHandler = (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
    toast.success("Item added successfully", {
      position: toast.POSITION.TOP_RIGHT,
      autoClose: 2000,
    });
  };

  return (
    <div className="group relative w-full max-w-sm overflow-hidden rounded-[1.75rem] border border-white/10 bg-[rgba(17,19,25,0.9)] shadow-[0_22px_80px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-2 hover:border-pink-400/40">
      <section className="relative">
        <Link to={`/product/${p._id}`} onClick={handleDetailsClick}>
          <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
            {p?.brand}
          </span>
          <img
            className="h-[18rem] w-full cursor-pointer object-cover transition duration-500 group-hover:scale-105"
            src={p.image}
            alt={p.name}
            onError={(e) => {
              // First failure: try category-matched fallback
              if (!e.currentTarget.dataset.fallback) {
                e.currentTarget.dataset.fallback = "1";
                e.currentTarget.src = getFallbackImage(p);
              }
            }}
          />
        </Link>
        <HeartIcon product={p} />
      </section>

      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <h5 className="text-lg font-semibold leading-6 text-white">{p?.name}</h5>

          <p className="shrink-0 font-display text-lg font-bold text-pink-400">
            {p?.price?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        </div>

        <p className="line-clamp-2 text-sm leading-6 text-zinc-400">
          {p?.description?.substring(0, 92)} ...
        </p>

        <section className="flex items-center justify-between gap-3">
          <Link
            to={`/product/${p._id}`}
            onClick={handleDetailsClick}
            className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#ff4d8d,#ff7bb0)] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-500/20 transition hover:translate-y-[-1px]"
          >
            Read More
            <svg
              className="w-3.5 h-3.5 ml-2"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 14 10"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M1 5h12m0 0L9 1m4 4L9 9"
              />
            </svg>
          </Link>

          <button
            className="rounded-full border border-white/10 bg-white/5 p-3 text-white transition hover:bg-white/10"
            onClick={() => addToCartHandler(p, 1)}
          >
            <AiOutlineShoppingCart size={25} />
          </button>
        </section>
      </div>
    </div>
  );
};

export default ProductCard;
