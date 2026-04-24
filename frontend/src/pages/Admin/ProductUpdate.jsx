import { useState, useEffect } from "react";
import AdminMenu from "./AdminMenu";
import { useNavigate, useParams } from "react-router-dom";
import {
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetProductByIdQuery,
  useUploadProductImageMutation,
} from "../../redux/api/productApiSlice";
import { useFetchCategoriesQuery } from "../../redux/api/categoryApiSlice";
import { toast } from "react-toastify";
import Loader from "../../components/Loader";
import Message from "../../components/Message";
import getErrorMessage from "../../Utils/errorMessage";

const AdminProductUpdate = () => {
  const params = useParams();

  const { data: productData, isLoading: loadingProduct, error: productError } =
    useGetProductByIdQuery(params._id);

  const [image, setImage] = useState(productData?.image || "");
  const [name, setName] = useState(productData?.name || "");
  const [description, setDescription] = useState(
    productData?.description || ""
  );
  const [price, setPrice] = useState(productData?.price || "");
  const [category, setCategory] = useState(productData?.category || "");
  const [quantity, setQuantity] = useState(productData?.quantity || "");
  const [brand, setBrand] = useState(productData?.brand || "");
  const [stock, setStock] = useState(productData?.countInStock);

  // hook
  const navigate = useNavigate();

  // Fetch categories using RTK Query
  const { data: categories = [] } = useFetchCategoriesQuery();

  const [uploadProductImage] = useUploadProductImageMutation();

  // Define the update product mutation
  const [updateProduct] = useUpdateProductMutation();

  // Define the delete product mutation
  const [deleteProduct] = useDeleteProductMutation();

  useEffect(() => {
    if (productData && productData._id) {
      setName(productData.name);
      setDescription(productData.description);
      setPrice(productData.price);
      setCategory(productData.category?._id);
      setQuantity(productData.quantity);
      setBrand(productData.brand);
      setImage(productData.image);
      setStock(productData.countInStock || 0);
    }
  }, [productData]);

  const uploadFileHandler = async (e) => {
    const formData = new FormData();
    formData.append("image", e.target.files[0]);
    try {
      const res = await uploadProductImage(formData).unwrap();
      toast.success(res?.message || "Image uploaded", {
        position: toast.POSITION.TOP_RIGHT,
        autoClose: 2000,
      });
      setImage(res.image);
    } catch (err) {
      toast.error(getErrorMessage(err, "Image upload failed"));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("image", image);
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("quantity", quantity);
      formData.append("brand", brand);
      formData.append("countInStock", stock);

      // Update product using the RTK Query mutation
      const data = await updateProduct({ productId: params._id, formData }).unwrap();

      toast.success(`${data.name} updated successfully`, {
        position: toast.POSITION.TOP_RIGHT,
        autoClose: 2000,
      });
      navigate("/admin/allproductslist");
    } catch (err) {
      toast.error(getErrorMessage(err, "Product update failed"));
    }
  };

  const handleDelete = async () => {
    try {
      let answer = window.confirm(
        "Are you sure you want to delete this product?"
      );
      if (!answer) return;

      const data = await deleteProduct(params._id).unwrap();
      toast.success(`"${data.name}" is deleted`, {
        position: toast.POSITION.TOP_RIGHT,
        autoClose: 2000,
      });
      navigate("/admin/allproductslist");
    } catch (err) {
      toast.error(getErrorMessage(err, "Delete failed"));
    }
  };

  if (loadingProduct) {
    return <Loader />;
  }

  if (productError) {
    return <Message variant="danger">{getErrorMessage(productError, "Unable to load product")}</Message>;
  }

  return (
    <div className="space-y-6 pb-10">
      <AdminMenu />

      <section className="glass-panel rounded-[2rem] p-6 lg:p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-pink-300">Product maintenance</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white">Update or delete product</h1>
      </section>

      <section className="glass-panel rounded-[1.75rem] p-5">
        {image && (
          <div className="mb-4 text-center">
            <img
              src={image}
              alt="product"
              className="mx-auto max-h-[240px] rounded-2xl object-cover"
            />
          </div>
        )}

        <div className="mb-4">
          <label className="block cursor-pointer rounded-2xl border border-dashed border-white/20 bg-white/5 px-4 py-10 text-center text-sm font-semibold text-zinc-200 transition hover:bg-white/10">
            Upload new image
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={uploadFileHandler}
              className="hidden"
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-zinc-200">Name</label>
            <input
              type="text"
              className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white focus:border-pink-400 focus:outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-zinc-200">Price</label>
            <input
              type="number"
              className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white focus:border-pink-400 focus:outline-none"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-zinc-200">Quantity</label>
            <input
              type="number"
              min="1"
              className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white focus:border-pink-400 focus:outline-none"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-zinc-200">Brand</label>
            <input
              type="text"
              className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white focus:border-pink-400 focus:outline-none"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-zinc-200">Count in stock</label>
            <input
              type="number"
              className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white focus:border-pink-400 focus:outline-none"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-zinc-200">Category</label>
            <select
              className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white focus:border-pink-400 focus:outline-none"
              onChange={(e) => setCategory(e.target.value)}
              value={category}
            >
              {categories?.map((c) => (
                <option key={c._id} value={c._id} className="text-black">
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-2 block text-sm font-semibold text-zinc-200">Description</label>
          <textarea
            className="min-h-[130px] w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white focus:border-pink-400 focus:outline-none"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={handleSubmit}
            className="rounded-full bg-emerald-500/25 px-6 py-3 text-sm font-semibold text-emerald-200"
          >
            Update product
          </button>
          <button
            onClick={handleDelete}
            className="rounded-full bg-red-500/25 px-6 py-3 text-sm font-semibold text-red-200"
          >
            Delete product
          </button>
        </div>
      </section>
    </div>
  );
};

export default AdminProductUpdate;
