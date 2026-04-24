import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaTrash } from "react-icons/fa";
import { addToCart, removeFromCart } from "../redux/features/cart/cartSlice";

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  const addToCartHandler = (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
  };

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    navigate("/login?redirect=/shipping");
  };

  const itemCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cartItems
    .reduce((acc, item) => acc + item.qty * item.price, 0)
    .toFixed(2);

  return (
    <section className="space-y-6">
      <div className="glass-panel rounded-[2rem] p-6 lg:p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-pink-300">ShopSphere cart</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white">Your shopping bag</h1>
        <p className="mt-2 text-sm text-zinc-300">Review selected products, update quantities, and continue to secure checkout.</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="glass-panel rounded-[1.75rem] p-8 text-center">
          <p className="text-lg text-zinc-200">Your cart is empty.</p>
          <Link
            to="/shop"
            className="mt-4 inline-flex rounded-full bg-[linear-gradient(135deg,#ff4d8d,#7c5cff)] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Explore products
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <article key={item._id} className="glass-panel flex flex-wrap items-center gap-4 rounded-[1.5rem] p-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 rounded-xl object-cover"
                />

                <div className="min-w-[13rem] flex-1">
                  <Link to={`/product/${item._id}`} className="font-semibold text-white hover:text-pink-300">
                    {item.name}
                  </Link>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-400">{item.brand}</div>
                  <div className="mt-2 text-lg font-bold text-pink-300">$ {item.price}</div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                  <select
                    className="bg-transparent text-sm text-white outline-none"
                    value={item.qty}
                    onChange={(e) => addToCartHandler(item, Number(e.target.value))}
                  >
                    {[...Array(item.countInStock).keys()].map((x) => (
                      <option key={x + 1} value={x + 1} className="text-black">
                        Qty {x + 1}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  className="rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-red-300 transition hover:bg-red-500/20"
                  onClick={() => removeFromCartHandler(item._id)}
                >
                  <FaTrash />
                </button>
              </article>
            ))}
          </div>

          <aside className="glass-panel h-fit rounded-[1.75rem] p-5 lg:sticky lg:top-6">
            <h2 className="font-display text-2xl font-bold text-white">Summary</h2>
            <div className="mt-4 space-y-2 text-sm text-zinc-300">
              <div className="flex items-center justify-between">
                <span>Items</span>
                <span>{itemCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-zinc-100">$ {subtotal}</span>
              </div>
            </div>

            <button
              className="mt-6 w-full rounded-full bg-[linear-gradient(135deg,#ff4d8d,#7c5cff)] px-4 py-3 text-sm font-semibold text-white"
              disabled={cartItems.length === 0}
              onClick={checkoutHandler}
            >
              Proceed to checkout
            </button>
          </aside>
        </div>
      )}
    </section>
  );
};

export default Cart;
