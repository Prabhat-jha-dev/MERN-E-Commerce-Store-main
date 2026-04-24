import { useEffect } from "react";
import Message from "../../components/Message";
import Loader from "../../components/Loader";
import { Link } from "react-router-dom";
import { useGetOrdersQuery, useCancelOrderMutation } from "../../redux/api/orderApiSlice";
import { toast } from "react-toastify";
import AdminMenu from "./AdminMenu";
import getErrorMessage from "../../Utils/errorMessage";
import { FaTimesCircle } from "react-icons/fa";

const UserList = () => {
  const { data: orders, refetch, isLoading, error } = useGetOrdersQuery();
  const [cancelOrder] = useCancelOrderMutation();

  useEffect(() => {
    refetch();
  }, [refetch]);

  const cancelHandler = async (id) => {
    if (window.confirm("Are you sure you want to cancel this order request?")) {
      try {
        await cancelOrder(id).unwrap();
        toast.success("Order request cancelled successfully");
        refetch();
      } catch (err) {
        toast.error(getErrorMessage(err, "Unable to cancel request"));
      }
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <AdminMenu />

      <section className="glass-panel rounded-[2rem] p-6 lg:p-8 text-center sm:text-left">
        <p className="text-xs uppercase tracking-[0.24em] text-pink-300 font-semibold">Customer Activity</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white">Manage Requests</h1>
        <p className="mt-3 text-sm text-zinc-400 max-w-2xl">
          Review recent transactions and customer purchase requests. Admins can cancel pending requests but cannot modify system user accounts.
        </p>
      </section>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{getErrorMessage(error, "Unable to load requests")}</Message>
      ) : (
        <div className="glass-panel overflow-x-auto rounded-[1.75rem] p-4 lg:p-6">
          <table className="w-full min-w-[55rem] border-separate border-spacing-y-2 text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-[0.2em] text-zinc-400">
                <th className="px-4 py-2">Customer</th>
                <th className="px-4 py-2">Order ID</th>
                <th className="px-4 py-2">Total</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders && orders.map((order) => (
                <tr key={order._id} className="group bg-white/5 text-zinc-200 transition-colors hover:bg-white/10">
                  <td className="rounded-l-xl px-4 py-3">
                    <div className="font-semibold text-white">{order.user ? order.user.username : "Guest"}</div>
                    <div className="text-xs text-zinc-500">{order.user?._id?.toString().slice(-8) || order.user?.id?.toString().slice(-8) || "N/A"}</div>
                  </td>
                  <td className="px-4 py-3 font-mono text-zinc-400">{order._id?.toString().slice(-10) || "N/A"}</td>
                  <td className="px-4 py-3 font-bold text-emerald-400">$ {Number(order.totalPrice || 0).toFixed(2)}</td>
                  <td className="px-4 py-3">
                    {order.isCancelled ? (
                      <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-semibold text-red-400">Cancelled</span>
                    ) : order.isDelivered ? (
                      <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-400">Completed</span>
                    ) : (
                      <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-400">Pending Request</span>
                    )}
                  </td>
                  <td className="rounded-r-xl px-4 py-3 text-center">
                    {!order.isCancelled && !order.isDelivered ? (
                      <button
                        onClick={() => cancelHandler(order._id)}
                        className="inline-flex items-center gap-2 rounded-lg bg-red-500/10 px-4 py-2 text-xs font-bold text-red-400 transition hover:bg-red-500/20"
                      >
                        <FaTimesCircle /> Cancel Request
                      </button>
                    ) : (
                      <span className="text-xs text-zinc-500 italic">No actions available</span>
                    )}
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

export default UserList;
