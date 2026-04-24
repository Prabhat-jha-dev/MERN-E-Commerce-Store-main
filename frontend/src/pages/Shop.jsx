import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useAllProductsQuery } from "../redux/api/productApiSlice";
import { useFetchCategoriesQuery } from "../redux/api/categoryApiSlice";
import Loader from "../components/Loader";
import ProductCard from "./Products/ProductCard";
import { Link } from "react-router-dom";

const Shop = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const categoriesQuery = useFetchCategoriesQuery();
  const allProductsQuery = useAllProductsQuery();

  const categories = categoriesQuery.data || [];
  const allProducts = (allProductsQuery.data?.products) || [];

  // Debug logging
  console.log("Shop Query Status:", {
    loading: allProductsQuery.isLoading,
    error: allProductsQuery.error,
    dataLength: allProducts?.length || 0,
    data: allProducts
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("popular");

  const uniqueBrands = useMemo(
    () =>
      Array.from(
        new Set(allProducts.map((product) => product.brand).filter(Boolean))
      ).sort((a, b) => a.localeCompare(b)),
    [allProducts]
  );

  const filteredProducts = useMemo(() => {
    const bySearch = allProducts.filter((product) => {
      if (!searchTerm.trim()) return true;
      const query = searchTerm.toLowerCase();
      return (
        product.name?.toLowerCase().includes(query) ||
        product.brand?.toLowerCase().includes(query) ||
        product.description?.toLowerCase().includes(query)
      );
    });

    const byCategory = bySearch.filter((product) => {
      if (selectedCategories.length === 0) return true;
      return selectedCategories.includes(product.category?._id || product.category);
    });

    const byBrand = byCategory.filter((product) => {
      if (selectedBrand === "all") return true;
      return product.brand === selectedBrand;
    });

    const byPrice = byBrand.filter((product) => {
      if (priceRange === "all") return true;
      if (priceRange === "0-50") return product.price <= 50;
      if (priceRange === "50-100") return product.price > 50 && product.price <= 100;
      if (priceRange === "100-200") return product.price > 100 && product.price <= 200;
      return product.price > 200;
    });

    const productsToSort = [...byPrice];
    if (sortBy === "popular") {
      productsToSort.sort(
        (a, b) => (b.rating || 0) - (a.rating || 0) || (b.numReviews || 0) - (a.numReviews || 0)
      );
    } else if (sortBy === "newest") {
      productsToSort.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === "price-low") {
      productsToSort.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === "price-high") {
      productsToSort.sort((a, b) => (b.price || 0) - (a.price || 0));
    }

    return productsToSort;
  }, [allProducts, priceRange, searchTerm, selectedBrand, selectedCategories, sortBy]);

  const handleCategoryCheck = (checked, id) => {
    if (checked) {
      setSelectedCategories((prev) => [...prev, id]);
      return;
    }
    setSelectedCategories((prev) => prev.filter((categoryId) => categoryId !== id));
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategories([]);
    setSelectedBrand("all");
    setPriceRange("all");
    setSortBy("popular");
  };

  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-[2rem] p-6 lg:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.24em] text-pink-300">
              ShopSphere marketplace
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold text-white lg:text-5xl">
              Discover trending products curated for everyday shopping.
            </h1>
            <p className="mt-3 text-sm leading-7 text-zinc-300">
              Explore popular picks, sort by value or freshness, and quickly narrow results with practical filters.
            </p>
          </div>

          {!userInfo && (
            <Link
              to="/login"
              className="w-fit rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Sign in
            </Link>
          )}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <aside className="glass-panel rounded-[1.75rem] p-5 lg:sticky lg:top-6 lg:h-fit">
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Filters
              </h2>
              <p className="mt-1 text-sm text-zinc-400">Refine by category, brand, budget, and sort order.</p>
            </div>

            <div>
              <h3 className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-400">
                Search
              </h3>
              <input
                type="text"
                placeholder="Search products or brands"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-500 focus:border-pink-400 focus:outline-none"
              />
            </div>

            <div>
              <h3 className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-400">
                Categories
              </h3>
              <div className="space-y-3">
                {categories?.map((c) => (
                  <label key={c._id} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white/90">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(c._id)}
                      onChange={(event) => handleCategoryCheck(event.target.checked, c._id)}
                      className="h-4 w-4 rounded border-white/20 bg-transparent text-pink-500 focus:ring-pink-500"
                    />
                    <span>{c.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-400">
                Brands
              </h3>
              <select
                value={selectedBrand}
                onChange={(event) => setSelectedBrand(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-pink-400 focus:outline-none"
              >
                <option value="all">All brands</option>
                {uniqueBrands?.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <h3 className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-400">
                Price
              </h3>
              <select
                value={priceRange}
                onChange={(event) => setPriceRange(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-pink-400 focus:outline-none"
              >
                <option value="all">All prices</option>
                <option value="0-50">Up to $50</option>
                <option value="50-100">$50 - $100</option>
                <option value="100-200">$100 - $200</option>
                <option value="200+">$200 and above</option>
              </select>
            </div>

            <div>
              <h3 className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-400">
                Sort by
              </h3>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-pink-400 focus:outline-none"
              >
                <option value="popular">Most popular</option>
                <option value="newest">Newest arrivals</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </div>

            <button
              className="w-full rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              onClick={resetFilters}
            >
              Reset filters
            </button>
          </div>
        </aside>

        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-white">
              {filteredProducts.length} products in view
            </h2>
            <p className="text-sm text-zinc-400">
              Popular picks, live filters, and instant updates.
            </p>
          </div>

          {allProductsQuery.isLoading ? (
            <Loader />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.length === 0 ? (
                <div className="glass-panel rounded-[1.75rem] p-8 text-center text-zinc-300">
                  No products match the current filters.
                </div>
              ) : (
                filteredProducts.map((p) => (
                  <ProductCard
                    p={p}
                    key={p._id}
                    requireLoginForDetails={!userInfo}
                  />
                ))
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Shop;
