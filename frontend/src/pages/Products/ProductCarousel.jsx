import { useGetTopProductsQuery } from "../../redux/api/productApiSlice";
import Message from "../../components/Message";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import moment from "moment";
import { FaBox, FaClock, FaShoppingCart, FaStar, FaStore } from "react-icons/fa";
import { Link } from "react-router-dom";

const ProductCarousel = () => {
  const { data: products, isLoading, error } = useGetTopProductsQuery();

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  if (isLoading) {
    return null;
  }

  if (error) {
    return (
      <Message variant="danger">
        {error?.data?.message || error.error}
      </Message>
    );
  }

  return (
    <div className="hero-carousel overflow-hidden rounded-[1.5rem]">
      <Slider {...settings}>
        {products.map(
          ({
            image,
            _id,
            name,
            price,
            description,
            brand,
            createdAt,
            numReviews,
            rating,
            quantity,
            countInStock,
          }) => (
            <div key={_id}>
              <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5">
                <div className="grid gap-0 lg:grid-cols-[1fr_0.95fr]">
                  <div className="relative min-h-[22rem] lg:min-h-[28rem]">
                    <img
                      src={image}
                      alt={name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,10,0.12),rgba(5,6,10,0.88))]" />
                    <div className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                      {brand}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-black/55 p-4 backdrop-blur-md">
                      <p className="text-xs uppercase tracking-[0.22em] text-zinc-300">
                        Featured release
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-bold text-white">
                        {name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-zinc-300">
                        {description.substring(0, 130)}...
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-6 p-5 lg:p-6">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.22em] text-zinc-400">
                            Spotlight price
                          </p>
                          <p className="font-display text-4xl font-bold text-pink-400">
                            ${price}
                          </p>
                        </div>
                        <div className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                          In stock {countInStock}
                        </div>
                      </div>

                      <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {[
                          [FaStore, `Brand: ${brand}`],
                          [FaClock, `Added ${moment(createdAt).fromNow()}`],
                          [FaStar, `Ratings ${Math.round(rating)}`],
                          [FaShoppingCart, `${quantity} units`],
                          [FaBox, `${numReviews} reviews`],
                        ].map(([Icon, label]) => (
                          <div
                            key={label}
                            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200"
                          >
                            <Icon className="text-pink-400" />
                            <span>{label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      to={`/product/${_id}`}
                      className="inline-flex w-fit items-center gap-2 rounded-full bg-[linear-gradient(135deg,#ff4d8d,#7c5cff)] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-500/20 transition hover:translate-y-[-1px]"
                    >
                      View details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </Slider>
    </div>
  );
};

export default ProductCarousel;
