import { Link } from "react-router-dom";
import moment from "moment";
import { useAllProductsQuery } from "../../redux/api/productApiSlice";
import AdminMenu from "./AdminMenu";
import Loader from "../../components/Loader";
import Message from "../../components/Message";
import getErrorMessage from "../../Utils/errorMessage";

const AllProducts = () => {
  const { data: products = [], isLoading, error } = useAllProductsQuery();

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <Message variant="danger">{getErrorMessage(error, "Error loading products")}</Message>;
  }

  return (
    <div className="space-y-6 pb-10">
      <AdminMenu />

      <section className="glass-panel rounded-[2rem] p-6 lg:p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-pink-300">Catalog inventory</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white">All products ({products.length})</h1>
      </section>

      <section className="space-y-4">
        {products.map((product) => (
          <article key={product._id} className="glass-panel rounded-[1.5rem] p-4">
            <div className="flex flex-wrap gap-4 md:flex-nowrap md:items-center">
              <img
                src={product.image}
                alt={product.name}
                className="h-24 w-24 rounded-xl object-cover"
              />

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-bold text-white">{product.name}</h2>
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                    {moment(product.createdAt).format("MMM Do, YYYY")}
                  </p>
                </div>

                <p className="mt-2 text-sm leading-6 text-zinc-300">
                  {product.description?.substring(0, 170)}...
                </p>
              </div>

              <div className="w-full md:w-auto md:min-w-[10rem] md:text-right">
                <p className="font-display text-2xl font-bold text-pink-300">$ {product.price}</p>
                <Link
                  to={`/admin/product/update/${product._id}`}
                  className="mt-2 inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                >
                  Update product
                </Link>
              </div>
            </div>
          </article>
        ))}

        {products.length === 0 && (
          <div className="glass-panel rounded-[1.5rem] p-8 text-center text-zinc-300">
            No products found in catalog.
          </div>
        )}
      </section>
    </div>
  );
};

export default AllProducts;
