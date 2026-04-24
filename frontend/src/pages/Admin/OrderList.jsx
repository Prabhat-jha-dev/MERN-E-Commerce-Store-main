import Message from "../../components/Message";
import Loader from "../../components/Loader";
import { Link } from "react-router-dom";
import { useGetOrdersQuery } from "../../redux/api/orderApiSlice";
import AdminMenu from "./AdminMenu";
import getErrorMessage from "../../Utils/errorMessage";

const OrderList = ({ showMenu = true }) => {
  const { data: orders, isLoading, error } = useGetOrdersQuery();

  return (
    <section className="space-y-4">
      {showMenu && <AdminMenu />}

      <div className="glass-panel rounded-[2rem] p-6 lg:p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-pink-300">Order operations</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white">Manage orders</h1>
      </div>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{getErrorMessage(error, "Unable to load orders")}</Message>
      ) : (
        <div className="glass-panel overflow-x-auto rounded-[1.75rem] p-4">
          <table className="w-full min-w-[58rem] border-separate border-spacing-y-2 text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-[0.2em] text-zinc-400">
                <th className="pl-2">Item</th>
                <th>ID</th>
                <th>User</th>
                <th>Date</th>
                <th>Total</th>
                <th>Paid</th>
                <th>Delivered</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="bg-white/5 text-zinc-200">
                  <td className="rounded-l-xl p-2">
                    <img
                      src={order.orderItems[0]?.image}
                      alt={order._id}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                  </td>
                  <td className="truncate px-2">{order._id.slice(-8)}</td>
                  <td className="px-2">{order.user ? order.user.username : "N/A"}</td>
                  <td className="px-2">{order.createdAt ? order.createdAt.substring(0, 10) : "N/A"}</td>
                  <td className="px-2 font-semibold">$ {Number(order.totalPrice).toFixed(2)}</td>
                  <td className="px-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${order.isPaid ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"}`}>
                      {order.isPaid ? "Paid" : "Pending"}
                    </span>
                  </td>
                  <td className="px-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${order.isDelivered ? "bg-emerald-500/20 text-emerald-300" : "bg-blue-500/20 text-blue-300"}`}>
                      {order.isDelivered ? "Delivered" : "In transit"}
                    </span>
                  </td>

                  <td className="rounded-r-xl px-2">
                    <Link to={`/order/${order._id}`} className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white hover:bg-white/10">
                      Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default OrderList;
