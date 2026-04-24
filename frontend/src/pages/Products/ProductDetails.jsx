import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  useGetProductDetailsQuery,
  useCreateReviewMutation,
} from "../../redux/api/productApiSlice";
import Loader from "../../components/Loader";
import Message from "../../components/Message";
import {
  FaBox,
  FaClock,
  FaShoppingCart,
  FaStar,
  FaStore,
} from "react-icons/fa";
import moment from "moment";
import HeartIcon from "./HeartIcon";
import Ratings from "./Ratings";
import ProductTabs from "./ProductTabs";
import { addToCart } from "../../redux/features/cart/cartSlice";
import getErrorMessage from "../../Utils/errorMessage";

const ProductDetails = () => {
  const { id: productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const {
    data: product,
    isLoading,
    refetch,
    error,
  } = useGetProductDetailsQuery(productId);

  const { userInfo } = useSelector((state) => state.auth);

  const [createReview, { isLoading: loadingProductReview }] =
    useCreateReviewMutation();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await createReview({
        productId,
        rating,
        comment,
      }).unwrap();
      refetch();
      toast.success("Review created successfully");
    } catch (error) {
      toast.error(error?.data || error.message);
    }
  };

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate("/cart");
  };

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/shop"
          className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:bg-white/10"
        >
          Back to shop
        </Link>
      </div>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{getErrorMessage(error, "Unable to load product")}</Message>
      ) : (
        <>
          <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-4">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full rounded-[1.4rem] object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = `data:image/svg+xml;utf8,${encodeURIComponent(
                    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 500">
                      <defs>
                        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stop-color="#111827"/>
                          <stop offset="100%" stop-color="#0b1220"/>
                        </linearGradient>
                      </defs>
                      <rect width="600" height="500" fill="url(#g)"/>
                      <circle cx="300" cy="210" r="60" fill="rgba(236,72,153,0.12)" stroke="rgba(236,72,153,0.3)" stroke-width="2"/>
                      <line x1="275" y1="210" x2="325" y2="210" stroke="rgba(236,72,153,0.6)" stroke-width="3" stroke-linecap="round"/>
                      <line x1="300" y1="185" x2="300" y2="235" stroke="rgba(236,72,153,0.6)" stroke-width="3" stroke-linecap="round"/>
                      <text x="300" y="305" fill="#6b7280" font-size="18" text-anchor="middle" font-family="Arial, sans-serif">Image unavailable</text>
                    </svg>`
                  )}`;
                }}
              />

              <HeartIcon product={product} />
            </div>

            <div className="glass-panel rounded-[2rem] p-6 lg:p-7">
              <p className="text-xs uppercase tracking-[0.24em] text-pink-300">Product spotlight</p>
              <h1 className="mt-2 font-display text-4xl font-bold text-white">{product.name}</h1>

              <p className="mt-4 text-sm leading-7 text-zinc-300">{product.description}</p>

              <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                <p className="font-display text-4xl font-bold text-pink-400">${product.price}</p>
                <Ratings value={product.rating} text={`${product.numReviews} reviews`} />
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200">
                  <p className="mb-1 flex items-center gap-2"><FaStore className="text-pink-300" />Brand</p>
                  <p className="text-zinc-100">{product.brand}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200">
                  <p className="mb-1 flex items-center gap-2"><FaClock className="text-pink-300" />Added</p>
                  <p className="text-zinc-100">{moment(product.createdAt).fromNow()}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200">
                  <p className="mb-1 flex items-center gap-2"><FaStar className="text-pink-300" />Rating</p>
                  <p className="text-zinc-100">{Number(product.rating || 0).toFixed(1)} / 5</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200">
                  <p className="mb-1 flex items-center gap-2"><FaShoppingCart className="text-pink-300" />Inventory</p>
                  <p className="text-zinc-100">{product.countInStock > 0 ? `${product.countInStock} in stock` : "Sold out"}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
                  <label htmlFor="qty" className="mr-2 font-semibold text-zinc-200">Qty</label>
                  <select
                    id="qty"
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    className="rounded-md bg-transparent text-white outline-none"
                    disabled={product.countInStock === 0}
                  >
                    {[...Array(product.countInStock).keys()].map((x) => (
                      <option key={x + 1} value={x + 1} className="text-black">
                        {x + 1}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={addToCartHandler}
                  disabled={product.countInStock === 0}
                  className="rounded-full bg-[linear-gradient(135deg,#ff4d8d,#7c5cff)] px-6 py-3 text-sm font-semibold text-white transition hover:translate-y-[-1px] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {product.countInStock === 0 ? "Out of stock" : "Add to cart"}
                </button>
              </div>
            </div>
          </section>

          <section>
            <ProductTabs
              loadingProductReview={loadingProductReview}
              userInfo={userInfo}
              submitHandler={submitHandler}
              rating={rating}
              setRating={setRating}
              comment={comment}
              setComment={setComment}
              product={product}
            />
          </section>
        </>
      )}
    </div>
  );
};

export default ProductDetails;
