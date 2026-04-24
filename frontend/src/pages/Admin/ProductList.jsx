import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  useCreateProductMutation,
  useUploadProductImageMutation,
} from "../../redux/api/productApiSlice";
import { useFetchCategoriesQuery } from "../../redux/api/categoryApiSlice";
import { toast } from "react-toastify";
import AdminMenu from "./AdminMenu";

const ProductList = () => {
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [brand, setBrand] = useState("");
  const [stock, setStock] = useState(0);
  const [imageUrl, setImageUrl] = useState(null);
  const navigate = useNavigate();

  const [uploadProductImage] = useUploadProductImageMutation();
  const [createProduct] = useCreateProductMutation();
  const { data: categories } = useFetchCategoriesQuery();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const productData = new FormData();
      productData.append("image", image);
      productData.append("name", name);
      productData.append("description", description);
      productData.append("price", price);
      productData.append("category", category);
      productData.append("quantity", quantity);
      productData.append("brand", brand);
      productData.append("countInStock", stock);

      const { data } = await createProduct(productData);

      if (data.error) {
        toast.error("Product create failed. Try Again.");
      } else {
        toast.success(`${data.name} is created`);
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      toast.error("Product create failed. Try Again.");
    }
  };

  const uploadFileHandler = async (e) => {
    const formData = new FormData();
    formData.append("image", e.target.files[0]);

    try {
      const res = await uploadProductImage(formData).unwrap();
      toast.success(res.message);
      setImage(res.image);
      setImageUrl(res.image);
    } catch (error) {
      toast.error(error?.data?.message || error.error);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <AdminMenu />

      <section className="glass-panel rounded-[2rem] p-6 lg:p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-pink-300">Catalog management</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white">Create a new product</h1>
        <p className="mt-2 text-sm text-zinc-300">Add products with clear metadata to keep the storefront polished.</p>
      </section>

      <section className="glass-panel rounded-[1.75rem] p-5">
        {imageUrl && (
          <div className="mb-4 text-center">
            <img
              src={imageUrl}
              alt="product"
              className="mx-auto max-h-[220px] rounded-2xl object-cover"
            />
          </div>
        )}

        <div className="mb-4">
          <label className="block cursor-pointer rounded-2xl border border-dashed border-white/20 bg-white/5 px-4 py-10 text-center text-sm font-semibold text-zinc-200 transition hover:bg-white/10">
            {typeof image === "string" ? "Image uploaded" : image?.name || "Upload product image"}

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
              <option value="" className="text-black">Select category</option>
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
          ></textarea>
        </div>

        <button
          onClick={handleSubmit}
          className="mt-5 rounded-full bg-[linear-gradient(135deg,#ff4d8d,#7c5cff)] px-6 py-3 text-sm font-semibold text-white"
        >
          Publish product
        </button>
      </section>
    </div>
  );
};

export default ProductList;
