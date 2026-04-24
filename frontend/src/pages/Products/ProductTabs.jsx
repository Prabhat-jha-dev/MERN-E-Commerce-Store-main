import { useState } from "react";
import { Link } from "react-router-dom";
import Ratings from "./Ratings";
import { useGetTopProductsQuery } from "../../redux/api/productApiSlice";
import SmallProduct from "./SmallProduct";
import Loader from "../../components/Loader";

const ProductTabs = ({
  loadingProductReview,
  userInfo,
  submitHandler,
  rating,
  setRating,
  comment,
  setComment,
  product,
}) => {
  const { data, isLoading } = useGetTopProductsQuery();

  const [activeTab, setActiveTab] = useState(1);

  if (isLoading) {
    return <Loader />;
  }

  const handleTabClick = (tabNumber) => {
    setActiveTab(tabNumber);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <section className="glass-panel h-fit rounded-2xl p-3">
        {[
          [1, "Write review"],
          [2, "All reviews"],
          [3, "Related products"],
        ].map(([tab, label]) => (
          <button
            key={tab}
            type="button"
            className={`mb-2 w-full rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
              activeTab === tab
                ? "bg-pink-500/20 text-pink-300"
                : "bg-white/5 text-zinc-300 hover:bg-white/10"
            }`}
            onClick={() => handleTabClick(tab)}
          >
            {label}
          </button>
        ))}
      </section>

      <section className="glass-panel rounded-2xl p-5">
        {activeTab === 1 && (
          <div>
            {userInfo ? (
              <form onSubmit={submitHandler} className="space-y-4">
                <div>
                  <label htmlFor="rating" className="mb-2 block text-sm font-semibold text-zinc-200">
                    Rating
                  </label>

                  <select
                    id="rating"
                    required
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white focus:border-pink-400 focus:outline-none"
                  >
                    <option value="" className="text-black">Select</option>
                    <option value="1" className="text-black">Inferior</option>
                    <option value="2" className="text-black">Decent</option>
                    <option value="3" className="text-black">Great</option>
                    <option value="4" className="text-black">Excellent</option>
                    <option value="5" className="text-black">Exceptional</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="comment" className="mb-2 block text-sm font-semibold text-zinc-200">
                    Comment
                  </label>

                  <textarea
                    id="comment"
                    rows="4"
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white focus:border-pink-400 focus:outline-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={loadingProductReview}
                  className="rounded-full bg-[linear-gradient(135deg,#ff4d8d,#7c5cff)] px-6 py-2.5 text-sm font-semibold text-white"
                >
                  {loadingProductReview ? "Submitting..." : "Submit review"}
                </button>
              </form>
            ) : (
              <p className="text-zinc-300">
                Please <Link to="/login" className="text-pink-300 hover:underline">sign in</Link> to write a review.
              </p>
            )}
          </div>
        )}

        {activeTab === 2 && (
          <>
            <div>{product.reviews.length === 0 && <p className="text-zinc-300">No reviews yet.</p>}</div>

            <div className="space-y-4">
              {product.reviews.map((review) => (
                <div
                  key={review._id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-center justify-between">
                    <strong className="text-zinc-100">{review.name}</strong>
                    <p className="text-xs text-zinc-400">
                      {review.createdAt.substring(0, 10)}
                    </p>
                  </div>

                  <p className="my-3 text-sm leading-6 text-zinc-300">{review.comment}</p>
                  <Ratings value={review.rating} />
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 3 && (
          <section className="flex flex-wrap gap-2">
            {!data ? (
              <Loader />
            ) : (
              data.map((item) => (
                <div key={item._id}>
                  <SmallProduct product={item} />
                </div>
              ))
            )}
          </section>
        )}
      </section>
    </div>
  );
};

export default ProductTabs;
