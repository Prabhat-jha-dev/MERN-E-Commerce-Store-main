import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import Message from "../../components/Message";
import ProgressSteps from "../../components/ProgressSteps";
import Loader from "../../components/Loader";
import { useCreateOrderMutation } from "../../redux/api/orderApiSlice";
import { clearCartItems } from "../../redux/features/cart/cartSlice";
import getErrorMessage from "../../Utils/errorMessage";

const PlaceOrder = () => {
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);

  const [createOrder, { isLoading, error }] = useCreateOrderMutation();

  useEffect(() => {
    if (!cart.shippingAddress.address) {
      navigate("/shipping");
    }
  }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

  const dispatch = useDispatch();

  const placeOrderHandler = async () => {
    try {
      const res = await createOrder({
        orderItems: cart.cartItems,
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: cart.itemsPrice,
        shippingPrice: cart.shippingPrice,
        taxPrice: cart.taxPrice,
        totalPrice: cart.totalPrice,
      }).unwrap();
      dispatch(clearCartItems());
      navigate(`/order/${res._id}`);
    } catch (error) {
      toast.error(error);
    }
  };

  return (
    <div className="space-y-6">
      <ProgressSteps step1 step2 step3 />

      <div className="grid gap-6 xl:grid-cols-[1fr_24rem]">
        {cart.cartItems.length === 0 ? (
          <Message>Your cart is empty</Message>
        ) : (
          <div className="glass-panel overflow-x-auto rounded-[1.75rem] p-5">
            <h2 className="mb-4 font-display text-2xl font-bold text-white">Items review</h2>
            <table className="w-full min-w-[36rem] border-separate border-spacing-y-2">
              <thead>
                <tr className="text-left text-xs uppercase tracking-[0.2em] text-zinc-400">
                  <th className="px-2 py-2">Image</th>
                  <th className="px-2 py-2">Product</th>
                  <th className="px-2 py-2">Quantity</th>
                  <th className="px-2 py-2">Price</th>
                  <th className="px-2 py-2">Total</th>
                </tr>
              </thead>

              <tbody>
                {cart.cartItems.map((item, index) => (
                  <tr key={index} className="rounded-xl bg-white/5 text-sm text-zinc-200">
                    <td className="rounded-l-xl p-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-14 w-14 rounded-lg object-cover"
                      />
                    </td>

                    <td className="p-2">
                      <Link to={`/product/${item.product}`} className="hover:text-pink-300">{item.name}</Link>
                    </td>
                    <td className="p-2">{item.qty}</td>
                    <td className="p-2">$ {item.price.toFixed(2)}</td>
                    <td className="rounded-r-xl p-2 font-semibold">
                      $ {(item.qty * item.price).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <aside className="glass-panel h-fit rounded-[1.75rem] p-5 xl:sticky xl:top-6">
          <h2 className="font-display text-2xl font-bold text-white">Order summary</h2>
          <div className="mt-4 space-y-2 text-sm text-zinc-300">
            <div className="flex justify-between">
              <span>Items</span>
              <span>$ {cart.itemsPrice}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>$ {cart.shippingPrice}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>$ {cart.taxPrice}</span>
            </div>
            <div className="flex justify-between border-t border-white/10 pt-2 text-base font-semibold text-zinc-100">
              <span>Total</span>
              <span>$ {cart.totalPrice}</span>
            </div>
          </div>

          <div className="mt-5 space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-300">
            <div>
              <p className="mb-1 text-xs uppercase tracking-[0.2em] text-zinc-400">Shipping</p>
              <p>
                {cart.shippingAddress.address}, {cart.shippingAddress.city} {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
              </p>
            </div>
            <div>
              <p className="mb-1 text-xs uppercase tracking-[0.2em] text-zinc-400">Payment</p>
              <p>{cart.paymentMethod}</p>
            </div>
          </div>

          {error && <div className="mt-4"><Message variant="danger">{getErrorMessage(error, "Unable to place order")}</Message></div>}

          <button
            type="button"
            className="mt-5 w-full rounded-full bg-[linear-gradient(135deg,#ff4d8d,#7c5cff)] py-3 text-sm font-semibold text-white disabled:opacity-40"
            disabled={cart.cartItems.length === 0}
            onClick={placeOrderHandler}
          >
            Place order
          </button>

          {isLoading && <Loader />}
        </aside>
      </div>
    </div>
  );
};

export default PlaceOrder;
