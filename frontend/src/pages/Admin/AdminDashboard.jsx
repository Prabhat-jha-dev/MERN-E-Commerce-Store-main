import Chart from "react-apexcharts";
import { useGetUsersQuery } from "../../redux/api/usersApiSlice";
import {
  useGetTotalOrdersQuery,
  useGetTotalSalesByDateQuery,
  useGetTotalSalesQuery,
} from "../../redux/api/orderApiSlice";

import { useState, useEffect } from "react";
import AdminMenu from "./AdminMenu";
import OrderList from "./OrderList";
import Loader from "../../components/Loader";
import getErrorMessage from "../../Utils/errorMessage";
import Message from "../../components/Message";

const AdminDashboard = () => {
  const { data: sales, isLoading, error: salesError } = useGetTotalSalesQuery();
  const { data: customers, isLoading: loadingCustomers, error: customerError } = useGetUsersQuery();
  const { data: orders, isLoading: loadingOrders, error: ordersError } = useGetTotalOrdersQuery();
  const { data: salesDetail, error: salesDetailError } = useGetTotalSalesByDateQuery();

  const [state, setState] = useState({
    options: {
      chart: {
        type: "line",
      },
      tooltip: {
        theme: "dark",
      },
      colors: ["#00E396"],
      dataLabels: {
        enabled: true,
      },
      stroke: {
        curve: "smooth",
      },
      title: {
        text: "Sales trend",
        align: "left",
        style: {
          color: "#ffffff",
          fontSize: "16px",
        },
      },
      grid: {
        borderColor: "rgba(255,255,255,0.1)",
      },
      markers: {
        size: 1,
      },
      xaxis: {
        categories: [],
        labels: {
          style: {
            colors: "#a1a1aa",
          },
        },
        title: {
          text: "Date",
        },
      },
      yaxis: {
        labels: {
          style: {
            colors: "#a1a1aa",
          },
        },
        title: {
          text: "Sales",
        },
        min: 0,
      },
      legend: {
        position: "top",
        horizontalAlign: "right",
        floating: true,
        offsetY: -25,
        offsetX: -5,
      },
    },
    series: [{ name: "Sales", data: [] }],
  });

  useEffect(() => {
    if (salesDetail) {
      const formattedSalesDate = salesDetail.map((item) => ({
        x: item._id,
        y: item.totalSales,
      }));

      setState((prevState) => ({
        ...prevState,
        options: {
          ...prevState.options,
          xaxis: {
            categories: formattedSalesDate.map((item) => item.x),
          },
        },

        series: [
          { name: "Sales", data: formattedSalesDate.map((item) => item.y) },
        ],
      }));
    }
  }, [salesDetail]);

  const hasError = salesError || customerError || ordersError || salesDetailError;
  const allLoading = isLoading || loadingCustomers || loadingOrders;

  const kpiCards = [
    {
      title: "Total Sales",
      value: sales?.totalSales ? `$ ${Number(sales.totalSales).toFixed(2)}` : "$ 0.00",
      note: "Revenue generated",
    },
    {
      title: "Customers",
      value: `${customers?.length || 0}`,
      note: "Registered users",
    },
    {
      title: "Orders",
      value: `${orders?.totalOrders || 0}`,
      note: "All-time order count",
    },
  ];

  return (
    <div className="space-y-6 pb-10">
      <AdminMenu />

      <section className="space-y-6">
        <header className="glass-panel rounded-[2rem] p-6 lg:p-8">
          <p className="text-xs uppercase tracking-[0.24em] text-pink-300">ShopSphere admin</p>
          <h1 className="mt-2 font-display text-4xl font-bold text-white">Business control center</h1>
          <p className="mt-2 text-sm text-zinc-300">Monitor sales, customers, and order activity in one place.</p>
        </header>

        {hasError && (
          <Message variant="danger">
            {getErrorMessage(hasError, "Unable to load dashboard stats")}
          </Message>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          {kpiCards.map((card) => (
            <article key={card.title} className="glass-panel rounded-[1.5rem] p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">{card.title}</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white">
                {allLoading ? <Loader /> : card.value}
              </h2>
              <p className="mt-2 text-xs text-zinc-400">{card.note}</p>
            </article>
          ))}
        </div>

        <div className="glass-panel rounded-[1.75rem] p-5 min-w-0 overflow-hidden">
          <Chart
            options={state.options}
            series={state.series}
            type="bar"
            width="100%"
            height={340}
          />
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-white">Recent orders</h2>
          <OrderList showMenu={false} />
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
