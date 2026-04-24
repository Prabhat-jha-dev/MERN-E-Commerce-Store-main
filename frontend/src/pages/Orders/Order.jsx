import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import Message from "../../components/Message";
import Loader from "../../components/Loader";
import getErrorMessage from "../../Utils/errorMessage";
import {
  useDeliverOrderMutation,
  useGetOrderDetailsQuery,
  useGetPaypalClientIdQuery,
  usePayOrderMutation,
} from "../../redux/api/orderApiSlice";

const Order = () => {
  const { id: orderId } = useParams();

  const {
    data: order,
    refetch,
    isLoading,
    error,
  } = useGetOrderDetailsQuery(orderId);

  const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();
  const [deliverOrder, { isLoading: loadingDeliver }] = useDeliverOrderMutation();
  const { userInfo } = useSelector((state) => state.auth);

  const [{ isPending }, paypalDispatch] = usePayPalScriptReducer();

  const {
    data: paypal,
    isLoading: loadingPaypal,
    error: errorPayPal,
  } = useGetPaypalClientIdQuery();

  useEffect(() => {
    if (!errorPayPal && !loadingPaypal && paypal?.clientId) {
      const loadPayPalScript = async () => {
        paypalDispatch({
          type: "resetOptions",
          value: {
            "client-id": paypal.clientId,
            currency: "USD",
          },
        });
        paypalDispatch({ type: "setLoadingStatus", value: "pending" });
      };

      if (order && !order.isPaid && !window.paypal) {
        loadPayPalScript();
      }
    }
  }, [errorPayPal, loadingPaypal, order, paypal, paypalDispatch]);

  function onApprove(data, actions) {
    return actions.order.capture().then(async function (details) {
      try {
        await payOrder({ orderId, details });
        refetch();
        toast.success("Order is paid");
      } catch (payError) {
        toast.error(getErrorMessage(payError, "Payment failed"));
      }
    });
  }

  function createOrder(data, actions) {
    return actions.order
      .create({
        purchase_units: [{ amount: { value: order.totalPrice } }],
      })
      .then((orderID) => orderID);
  }

  function onError(err) {
    toast.error(err.message);
  }

  const deliverHandler = async () => {
    await deliverOrder(orderId);
    refetch();
  };

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <Message variant="danger">{getErrorMessage(error, "Unable to load order")}</Message>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_24rem]">
      <section className="glass-panel rounded-[1.75rem] p-5">
        <h2 className="mb-4 font-display text-2xl font-bold text-white">Order items</h2>

        {order.orderItems.length === 0 ? (
          <Message>Order is empty</Message>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] border-separate border-spacing-y-2">
              <thead>
                <tr>
                  <th className="p-2 text-left text-xs uppercase tracking-[0.2em] text-zinc-400">Image</th>
                  <th className="p-2 text-left text-xs uppercase tracking-[0.2em] text-zinc-400">Product</th>
                  <th className="p-2 text-xs uppercase tracking-[0.2em] text-zinc-400">Quantity</th>
                  <th className="p-2 text-xs uppercase tracking-[0.2em] text-zinc-400">Unit Price</th>
                  <th className="p-2 text-xs uppercase tracking-[0.2em] text-zinc-400">Total</th>
                </tr>
              </thead>

              <tbody>
                {order.orderItems.map((item, index) => (
                  <tr key={index} className="bg-white/5 text-sm text-zinc-200">
                    <td className="rounded-l-xl p-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-14 w-14 rounded-lg object-cover"
                      />
                    </td>

                    <td className="p-2">
                      <Link to={`/product/${item.product}`} className="hover:text-pink-300">
                        {item.name}
                      </Link>
                    </td>

                    <td className="p-2 text-center">{item.qty}</td>
                    <td className="p-2 text-center">$ {item.price}</td>
                    <td className="rounded-r-xl p-2 text-center font-semibold">
                      $ {(item.qty * item.price).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <aside className="glass-panel h-fit rounded-[1.75rem] p-5 xl:sticky xl:top-6">
        <h2 className="font-display text-2xl font-bold text-white">Order details</h2>
        <div className="mt-4 space-y-3 text-sm text-zinc-300">
          <p>
            <span className="text-zinc-400">Order</span>
            <br />
            {order._id}
          </p>
          <p>
            <span className="text-zinc-400">Customer</span>
            <br />
            {order.user.username} ({order.user.email})
          </p>
          <p>
            <span className="text-zinc-400">Shipping address</span>
            <br />
            {order.shippingAddress.address}, {order.shippingAddress.city} {order.shippingAddress.postalCode}, {order.shippingAddress.country}
          </p>
          <p>
            <span className="text-zinc-400">Payment method</span>
            <br />
            {order.paymentMethod}
          </p>
        </div>

        <div className="mt-4">
          {order.isPaid ? (
            <Message variant="succcess">Paid on {order.paidAt}</Message>
          ) : (
            <Message variant="danger">Not paid</Message>
          )}
        </div>

        <h3 className="mt-5 font-display text-xl font-bold text-white">Summary</h3>
        <div className="mt-3 space-y-2 text-sm text-zinc-300">
          <div className="flex justify-between"><span>Items</span><span>$ {order.itemsPrice}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>$ {order.shippingPrice}</span></div>
          <div className="flex justify-between"><span>Tax</span><span>$ {order.taxPrice}</span></div>
          <div className="flex justify-between border-t border-white/10 pt-2 font-semibold text-zinc-100"><span>Total</span><span>$ {order.totalPrice}</span></div>
        </div>

        {!order.isPaid && (
          <div className="mt-5">
            {loadingPay && <Loader />}
            {isPending ? (
              <Loader />
            ) : (
              <PayPalButtons
                createOrder={createOrder}
                onApprove={onApprove}
                onError={onError}
              ></PayPalButtons>
            )}
          </div>
        )}

        {loadingDeliver && <Loader />}
        {userInfo && userInfo.isAdmin && order.isPaid && !order.isDelivered && (
          <div className="mt-4">
            <button
              type="button"
              className="w-full rounded-full bg-[linear-gradient(135deg,#ff4d8d,#7c5cff)] py-3 text-sm font-semibold text-white"
              onClick={deliverHandler}
            >
              Mark as delivered
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

export default Order;
