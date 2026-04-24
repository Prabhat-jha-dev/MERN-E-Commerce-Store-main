import Message from "../../components/Message";
import Loader from "../../components/Loader";
import { Link } from "react-router-dom";
import { useGetMyOrdersQuery } from "../../redux/api/orderApiSlice";
import getErrorMessage from "../../Utils/errorMessage";

const UserOrder = () => {
  const { data: orders, isLoading, error } = useGetMyOrdersQuery();

  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-[2rem] p-6 lg:p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-pink-300">Order history</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white">My orders</h1>
      </section>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{getErrorMessage(error, "Unable to load orders")}</Message>
      ) : (
        <div className="glass-panel overflow-x-auto rounded-[1.75rem] p-4">
          <table className="w-full min-w-[58rem] border-separate border-spacing-y-2 text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-[0.2em] text-zinc-400">
                <th className="py-2">Image</th>
                <th className="py-2">ID</th>
                <th className="py-2">Date</th>
                <th className="py-2">Total</th>
                <th className="py-2">Paid</th>
                <th className="py-2">Delivered</th>
                <th className="py-2"></th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="bg-white/5 text-zinc-200">
                  <td className="rounded-l-xl px-2 py-2">
                    <img
                      src={order.orderItems[0]?.image}
                      alt={order._id}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                  </td>
                  <td className="px-2 py-2">{order._id.slice(-8)}</td>
                  <td className="px-2 py-2">{order.createdAt.substring(0, 10)}</td>
                  <td className="px-2 py-2 font-semibold">$ {order.totalPrice}</td>

                  <td className="px-2 py-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${order.isPaid ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"}`}>
                      {order.isPaid ? "Paid" : "Pending"}
                    </span>
                  </td>

                  <td className="px-2 py-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${order.isDelivered ? "bg-emerald-500/20 text-emerald-300" : "bg-blue-500/20 text-blue-300"}`}>
                      {order.isDelivered ? "Delivered" : "In transit"}
                    </span>
                  </td>

                  <td className="rounded-r-xl px-2 py-2">
                    <Link to={`/order/${order._id}`}>
                      <button className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white hover:bg-white/10">
                        View details
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserOrder;
